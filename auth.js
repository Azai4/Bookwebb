// Authentication Utility
const Auth = {
  BRAND_EMAIL: "impulsar.ng@gmail.com",

  validatePassword: (password) => {
    // Requires at least one letter, one number, and one special character. Min 6 characters.
    const regex = /^(?=.*[A-Za-z])(?=.*\d)(?=.*[@$!%*#?&.])[A-Za-z\d@$!%*#?&.]{6,}$/;
    return regex.test(password);
  },

  signUp: (name, email, password) => {
    if (!Auth.validatePassword(password)) {
      return {
        success: false,
        message: "Password must be at least 6 characters and include letters, numbers, and symbols (@$!%*#?&.)."
      };
    }
    const users = JSON.parse(localStorage.getItem("users")) || [];
    if (users.find((u) => u.email === email)) {
      return { success: false, message: "User already exists" };
    }
    const newUser = { name, email, password, registeredAt: new Date().toISOString() };
    users.push(newUser);
    localStorage.setItem("users", JSON.stringify(users));
    localStorage.setItem("currentUser", JSON.stringify(newUser));

    // Simulate sending an email to the brand address
    console.log(`[SIMULATION] Notification sent to ${Auth.BRAND_EMAIL}: New user registered - ${name} (${email})`);
    alert(`[SIMULATION] Notification sent to ${Auth.BRAND_EMAIL}: New user registered! Registration details saved for future use.`);

    return { success: true };
  },

  login: (emailOrUsername, password) => {
    const users = JSON.parse(localStorage.getItem("users")) || [];
    const user = users.find((u) =>
      (u.email === emailOrUsername || u.name === emailOrUsername) && u.password === password
    );
    if (user) {
      localStorage.setItem("currentUser", JSON.stringify(user));
      return { success: true };
    }
    return { success: false, message: "Invalid email or password" };
  },

  forgotPassword: (email) => {
    const users = JSON.parse(localStorage.getItem("users")) || [];
    const user = users.find((u) => u.email === email);
    if (user) {
      // Simulate sending email by generating a 6-digit code
      const resetCode = Math.floor(100000 + Math.random() * 900000).toString();
      localStorage.setItem("resetCode", resetCode);
      localStorage.setItem("resetEmail", email);

      // Providing explicit feedback since real emails aren't possible here
      alert(`[SIMULATION] An email with the reset code ${resetCode} has been sent from ${Auth.BRAND_EMAIL} to ${email}.`);
      console.log(`[SIMULATION] Reset code for ${email}: ${resetCode}`);

      return { success: true, message: "A reset code has been sent to your email. Please check your inbox." };
    }
    return { success: false, message: "This email is not recognized by our system." };
  },

  verifyResetCode: (code) => {
    const storedCode = localStorage.getItem("resetCode");
    if (code === storedCode) {
      return { success: true };
    }
    return { success: false, message: "Invalid verification code. Please try again." };
  },

  resetPassword: (email, newPassword) => {
    if (!Auth.validatePassword(newPassword)) {
      return {
        success: false,
        message: "Password must be at least 6 characters and include letters, numbers, and symbols (@$!%*#?&.)."
      };
    }
    const users = JSON.parse(localStorage.getItem("users")) || [];
    const userIndex = users.findIndex((u) => u.email === email);
    if (userIndex !== -1) {
      users[userIndex].password = newPassword;
      localStorage.setItem("users", JSON.stringify(users));
      localStorage.removeItem("resetEmail");
      localStorage.removeItem("resetCode");
      return { success: true, message: "Password updated successfully!" };
    }
    return { success: false, message: "User not found." };
  },

  logout: () => {
    localStorage.removeItem("currentUser");
    window.location.href = "index.html";
  },

  getCurrentUser: () => {
    return JSON.parse(localStorage.getItem("currentUser"));
  },

  isLoggedIn: () => {
    return !!localStorage.getItem("currentUser");
  },

  // Persistence for user-provided data
  saveNewsletter: (email) => {
    const subscribers = JSON.parse(localStorage.getItem("subscribers")) || [];
    if (!subscribers.includes(email)) {
      subscribers.push(email);
      localStorage.setItem("subscribers", JSON.stringify(subscribers));
    }
    return { success: true, message: "Thanks for subscribing!" };
  },

  saveContactMessage: (name, email, message) => {
    const messages = JSON.parse(localStorage.getItem("contactMessages")) || [];
    messages.push({ name, email, message, date: new Date().toISOString() });
    localStorage.setItem("contactMessages", JSON.stringify(messages));
    return { success: true, message: "Your message has been saved. We'll get back to you soon!" };
  },

  saveBookRequest: (request) => {
    const requests = JSON.parse(localStorage.getItem("bookRequests")) || [];
    requests.push({ ...request, date: new Date().toISOString() });
    localStorage.setItem("bookRequests", JSON.stringify(requests));
    return { success: true, message: "Your request has been submitted! We'll email you when available." };
  }
};

// Handle nav bar based on login state
document.addEventListener("DOMContentLoaded", () => {
  const user = Auth.getCurrentUser();
  const navContainer = document.querySelector(".nav-links") || document.querySelector("nav ul");

  if (navContainer) {
    if (user) {
      // User is logged in
      const authLink = document.querySelector('a[href="login.html"]') || document.querySelector('a[href="Login.html"]');
      if (authLink) {
        authLink.textContent = "Logout";
        authLink.href = "#";
        authLink.addEventListener("click", (e) => {
          e.preventDefault();
          Auth.logout();
        });
      }

      // Add profile name if possible
      const greeting = document.createElement("li");
      greeting.innerHTML = `<span class="text-blue-600 font-semibold p-2">Hello, ${user.name.split(' ')[0]}</span>`;
      navContainer.prepend(greeting);
    }
  }
});
