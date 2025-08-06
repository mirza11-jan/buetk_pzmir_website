// Toggle three-dot dropdown
document.getElementById('menuBtn').addEventListener('click', function () {
  const menu = document.getElementById('dropdownMenu');
  menu.classList.toggle('hidden');
});

// Contact form submission
const contactForm = document.getElementById("contact-form");

if (contactForm) {
  contactForm.addEventListener("submit", async (e) => {
    e.preventDefault();

    const name = contactForm.elements["name"].value;
    const email = contactForm.elements["email"].value;
    const subject = contactForm.elements["subject"].value;
    const message = contactForm.elements["message"].value;

    try {
      const response = await fetch("http://localhost:5000/api/contact", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ name, email, subject, message }),
      });

      const result = await response.json();
      alert(result.message);
      contactForm.reset();
    } catch (err) {
      alert("Failed to send message.");
    }
  });
}
