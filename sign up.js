  const input = document.getElementById("password");
  const toggle = document.getElementById("togglePassword");
  toggle.addEventListener("click", () => {
    const isPassword = input.type === "password";
    input.type = isPassword ? "text" : "password";
    toggle.className = isPassword
      ? "ri-eye-fill toggle-password"
      : "ri-eye-off-fill toggle-password";
  });
// Tab switching logic
const adminTab = document.getElementById("adminTab");
const userTab = document.getElementById("userTab");
const adminForm = document.getElementById("adminForm");
const userForm = document.getElementById("userForm");

adminTab.addEventListener("click", () => {
  adminForm.style.display = "block";
  userForm.style.display = "none";
  adminTab.classList.add("active");
  userTab.classList.remove("active");
});

userTab.addEventListener("click", () => {
  adminForm.style.display = "none";
  userForm.style.display = "block";
  userTab.classList.add("active");
  adminTab.classList.remove("active");
});

// Password toggles
const adminInput = document.getElementById("adminPassword");
const adminToggle = document.getElementById("toggleAdminPassword");
adminToggle.addEventListener("click", () => {
  const isPassword = adminInput.type === "password";
  adminInput.type = isPassword ? "text" : "password";
  adminToggle.className = isPassword
    ? "ri-eye-fill toggle-password"
    : "ri-eye-off-fill toggle-password";
});

const userInput = document.getElementById("userPassword");
const userToggle = document.getElementById("toggleUserPassword");
userToggle.addEventListener("click", () => {
  const isPassword = userInput.type === "password";
  userInput.type = isPassword ? "text" : "password";
  userToggle.className = isPassword
    ? "ri-eye-fill toggle-password"
    : "ri-eye-off-fill toggle-password";
});