function showForm(formType) {
  const loginForm = document.getElementById("loginForm");
  const signupForm = document.getElementById("signupForm");
  const formTitle = document.getElementById("formTitle");
  const tabs = document.querySelectorAll(".tab");
  const error = document.getElementById("error");
  const success = document.getElementById("success");

  error.textContent = "";
  success.textContent = "";

  tabs.forEach(tab => tab.classList.remove("active"));

  if (formType === "login") {
    loginForm.style.display = "block";
    signupForm.style.display = "none";
    formTitle.textContent = "Login";
    tabs[0].classList.add("active");
  } else {
    loginForm.style.display = "none";
    signupForm.style.display = "block";
    formTitle.textContent = "Sign Up";
    tabs[1].classList.add("active");
  }
}

function login() {
  const username = document.getElementById("loginUsername").value.trim();
  const password = document.getElementById("loginPassword").value.trim();
  const error = document.getElementById("error");
  const success = document.getElementById("success");

  error.textContent = "";
  success.textContent = "";

  fetch("auth.php", {
    method: "POST",
    headers: {
      "Content-Type": "application/json"
    },
    body: JSON.stringify({
      action: "login",
      username,
      password
    })
  })
    .then(res => res.json())
    .then(data => {
      if (data.success) {
        window.location.href = "THE_SITE/task.html";
      } else {
        error.textContent = data.message || "Wrong login!";
      }
    })
    .catch(() => {
      error.textContent = "Server error!";
    });
}

function signup() {
  const username = document.getElementById("signupUsername").value.trim();
  const password = document.getElementById("signupPassword").value.trim();
  const confirmPassword = document.getElementById("signupConfirmPassword").value.trim();
  const error = document.getElementById("error");
  const success = document.getElementById("success");

  error.textContent = "";
  success.textContent = "";

  if (password !== confirmPassword) {
    error.textContent = "Passwords do not match!";
    return;
  }

  fetch("auth.php", {
    method: "POST",
    headers: {
      "Content-Type": "application/json"
    },
    body: JSON.stringify({
      action: "signup",
      username,
      password
    })
  })
    .then(res => res.json())
    .then(data => {
      if (data.success) {
        success.textContent = "Account created! You can now log in.";
        showForm("login");
        document.getElementById("loginUsername").value = username;
        document.getElementById("loginPassword").value = "";
        document.getElementById("signupUsername").value = "";
        document.getElementById("signupPassword").value = "";
        document.getElementById("signupConfirmPassword").value = "";
      } else {
        error.textContent = data.message || "Signup failed!";
      }
    })
    .catch(() => {
      error.textContent = "Server error!";
    });
}