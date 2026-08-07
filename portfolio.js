const form = document.getElementById("contact-form");

form.addEventListener("submit", function(event) {
    event.preventDefault();

    const email = document.getElementById("email").value.trim();
    const message = document.getElementById("message").value.trim();

    if (email === "" || message === "") {
        alert("Please fill in all fields.");
        return;
    }

    alert("Your message has been sent!");
});
const menuToggle = document.getElementById("menu-toggle");
const navLinks = document.querySelector(".rome");

menuToggle.addEventListener("click", function() {
    navLinks.classList.toggle("active");
});
const year = new Date().getFullYear();

document.getElementById("copyright").textContent =
    `© ${year} Eopanse. All rights reserved.`;
    const scrollTop = document.getElementById("scrollTop");

window.addEventListener("scroll", function() {
    if (window.scrollY > 300) {
        scrollTop.style.display = "block";
    } else {
        scrollTop.style.display = "none";
    }
});

scrollTop.addEventListener("click", function() {
    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });
});