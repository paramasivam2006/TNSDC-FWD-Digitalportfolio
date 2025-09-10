document.getElementById("contactForm").addEventListener("submit", function (e) {
  e.preventDefault(); // Prevent form from submitting normally

  const name = document.getElementById("name").value.trim();
  const email = document.getElementById("email").value.trim();
  const message = document.getElementById("message").value.trim();

  if (!name || !email || !message) {
    document.getElementById("formResponse").textContent = "Please fill in all fields.";
    return;
  }

  document.getElementById("formResponse").textContent = `Thanks for reaching out, ${name}! I'll get back to you soon.`;

  // Optionally, reset the form
  document.getElementById("contactForm").reset();
});
