console.log("Aloysious Dennis Portfolio Loaded!");

// 1. AUTOMATIC COPYRIGHT YEAR

document.getElementById("currentYear").textContent = new Date().getFullYear();

// 2. CONTACT FORM

const contactForm = document.getElementById("contactForm");

contactForm.addEventListener("submit", function (event) {
  event.preventDefault();

  const name = document.getElementById("name").value;
  const formMessage = document.getElementById("formMessage");

  formMessage.textContent = `Thank you, ${name}! The form is working. Email delivery will be connected later.`;

  contactForm.reset();
});

// 3. SCROLL REVEAL ANIMATIONS

const revealElements = document.querySelectorAll(
  ".section-heading, .skill-card, .project-card, .experience-card, .about-image, .about-description, .contact-form, .contact-item",
);

revealElements.forEach((element) => {
  element.classList.add("reveal");
});

const revealObserver = new IntersectionObserver(
  (entries, observer) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("active");

        observer.unobserve(entry.target);
      }
    });
  },
  {
    threshold: 0.15,
  },
);

revealElements.forEach((element) => {
  revealObserver.observe(element);
});

// 4. BACK TO TOP BUTTON

const backToTop = document.getElementById("backToTop");

window.addEventListener("scroll", function () {
  if (window.scrollY > 400) {
    backToTop.classList.add("show");
  } else {
    backToTop.classList.remove("show");
  }
});

backToTop.addEventListener("click", function () {
  window.scrollTo({
    top: 0,
    behavior: "smooth",
  });
});

// 5. ACTIVE NAVIGATION LINK

const sections = document.querySelectorAll("section[id]");

const navLinks = document.querySelectorAll(".navbar-nav .nav-link");

const navObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        navLinks.forEach((link) => {
          link.classList.remove("active");

          if (link.getAttribute("href") === "#" + entry.target.id) {
            link.classList.add("active");
          }
        });
      }
    });
  },
  {
    threshold: 0.35,
  },
);

sections.forEach((section) => {
  navObserver.observe(section);
});

// 6. MOBILE NAVIGATION CLOSES AFTER CLICK

const navItems = document.querySelectorAll(".navbar-nav .nav-link");

const navbarMenu = document.getElementById("navbarNav");

navItems.forEach((link) => {
  link.addEventListener("click", function () {
    if (window.innerWidth < 992 && navbarMenu.classList.contains("show")) {
      bootstrap.Collapse.getOrCreateInstance(navbarMenu).hide();
    }
  });
});

// ================= CONTACT FORM EMAIL =================

const contactForm = document.getElementById("contactForm");

if (contactForm) {
  contactForm.addEventListener("submit", async function (event) {
    event.preventDefault();

    const sendButton = document.getElementById("sendMessageBtn");
    const buttonText = document.getElementById("buttonText");
    const status = document.getElementById("contactStatus");

    sendButton.disabled = true;
    buttonText.textContent = "Sending...";

    status.textContent = "";
    status.className = "contact-status";

    try {
      const response = await fetch(
        "https://formsubmit.co/ajax/aloysiousdennis90@gmail.com",
        {
          method: "POST",
          body: new FormData(contactForm),
          headers: {
            Accept: "application/json",
          },
        },
      );

      const result = await response.json();

      if (!response.ok || result.success === "false") {
        throw new Error("Email delivery failed.");
      }

      status.textContent =
        "Thank you, " +
        contactForm.elements["name"].value +
        "! Your message has been sent successfully. I'll get back to you soon.";

      status.classList.add("success");

      contactForm.reset();
    } catch (error) {
      status.textContent =
        "Sorry, your message could not be sent. Please try again.";

      status.classList.add("error");

      console.error("Contact form error:", error);
    } finally {
      sendButton.disabled = false;
      buttonText.textContent = "Send Message";
    }
  });
}

// ================= END CONTACT FORM EMAIL =================
