// redirect login button
document.getElementById("loginBtn")?.addEventListener("click", () => {
  window.location.href = "login.html";
});

// fake login function
function login() {
  const username = document.getElementById("username").value;
  const password = document.getElementById("password").value;
  if (username && password) {
    localStorage.setItem("userLoggedIn", "true");
    window.location.href = "index.html";
  } else {
    alert("Please fill in both fields!");
  }
}

// open product (requires login)
function openProduct(productName) {
  const isLoggedIn = localStorage.getItem("userLoggedIn");
  if (!isLoggedIn) {
    alert("Please login to view this product!");
    window.location.href = "login.html";
  } else {
    alert(`Opening details for ${productName}...`);
    // Replace with: window.location.href = `${productName}.html`;
  }
}
