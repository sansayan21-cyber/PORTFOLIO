// ===== PORTFOLIO JAVASCRIPT =====

// Page load console message
console.log("Portfolio website loaded successfully 🚀");


const resumeBtn = document.querySelector(".btn");

if (resumeBtn) {
    resumeBtn.addEventListener("click", function () {
        alert("Resume downloading... 📄");
    });
}

// Smooth scroll only navbar links 
document.querySelectorAll("#navbar a").forEach(link => {
    link.addEventListener("click", function (e) {
        const target = this.getAttribute("href");

        // # irundha only scroll pannum
        if (target.startsWith("#")) {
            e.preventDefault();
            document.querySelector(target).scrollIntoView({
                behavior: "smooth"
            });
        }
    });
});

// ===== DARK MODE FUNCTION =====

const darkBtn = document.getElementById("darkModeBtn");

// Button click 
darkBtn.addEventListener("click", function () {

    // body dark-mode class add/remove
    document.body.classList.toggle("dark-mode");

    // Button text change
    if (document.body.classList.contains("dark-mode")) {
        darkBtn.textContent = "☀️ Light Mode";
    } else {
        darkBtn.textContent = "🌙 Dark Mode";
    }
});

// ===== PROJECT FILTER =====
const filterButtons = document.querySelectorAll(".filter-btn");
const projects = document.querySelectorAll(".project-card");

filterButtons.forEach(btn => {
    btn.addEventListener("click", () => {
        const category = btn.getAttribute("data-category");

        projects.forEach(project => {
            if (category === "all" || project.getAttribute("data-category") === category) {
                project.style.display = "block";
            } else {
                project.style.display = "none";
            }
        });
    });
});
// ===== FADE-IN SCROLL ANIMATION =====
const faders = document.querySelectorAll(".fade-in");

const appearOptions = {
    threshold: 0.2,
    rootMargin: "0px 0px -50px 0px"
};

const appearOnScroll = new IntersectionObserver(function(entries, observer){
    entries.forEach(entry => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add("show");
        observer.unobserve(entry.target);
    });
}, appearOptions);

// Apply observer to all fade-in elements
faders.forEach(fader => {
    appearOnScroll.observe(fader);
});
// ===== CONTACT FORM VALIDATION =====
const contactForm = document.getElementById("contactForm");
const formMessage = document.getElementById("formMessage");

contactForm.addEventListener("submit", function(e) {
    e.preventDefault(); // page reload prevent

    // Get form values
    const name = document.getElementById("name").value.trim();
    const email = document.getElementById("email").value.trim();
    const message = document.getElementById("message").value.trim();

    // Simple validation
    if(name === "" || email === "" || message === "") {
        formMessage.style.color = "red";
        formMessage.textContent = "Please fill all fields!";
        return;
    }

    // Email format simple check
    const emailPattern = /^[^ ]+@[^ ]+\.[a-z]{2,3}$/;
    if(!email.match(emailPattern)){
        formMessage.style.color = "red";
        formMessage.textContent = "Please enter a valid email!";
        return;
    }

    // Success message
    formMessage.style.color = "green";
    formMessage.textContent = "Message sent successfully! ✔️";

    // Clear form
    contactForm.reset();
});
