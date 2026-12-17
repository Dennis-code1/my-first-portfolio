console.log("Aloysious Dennis Portfolio Loaded!");

// ==========================================
// 1. AUTOMATIC COPYRIGHT YEAR
// ==========================================

const currentYear = document.getElementById("currentYear");

if (currentYear) {
  currentYear.textContent = new Date().getFullYear();
}

// ==========================================
// 2. CONTACT FORM - EMAIL DELIVERY
// ==========================================

const contactForm = document.getElementById("contactForm");

if (contactForm) {
  contactForm.addEventListener("submit", async function (event) {
    event.preventDefault();

    const sendButton = document.getElementById("sendMessageBtn");
    const buttonText = document.getElementById("buttonText");
    const status = document.getElementById("contactStatus");

    if (!status) {
      console.error("Contact status element is missing.");
      return;
    }

    const formData = new FormData(contactForm);
    const senderName = formData.get("name");

    // Check required fields
    if (
      !senderName ||
      !formData.get("email") ||
      !formData.get("subject") ||
      !formData.get("message")
    ) {
      status.textContent = "Please complete all fields.";
      status.className = "contact-status error";
      return;
    }

    if (sendButton) {
      sendButton.disabled = true;
    }

    if (buttonText) {
      buttonText.textContent = "Sending...";
    }

    status.textContent = "";
    status.className = "contact-status";

    try {
      // Send message to your email address
      const response = await fetch(
        "https://formsubmit.co/ajax/aloysiousdennis90@gmail.com",
        {
          method: "POST",
          body: formData,
          headers: {
            Accept: "application/json",
          },
        },
      );

      const result = await response.json();

      if (
        !response.ok ||
        result.success === false ||
        result.success === "false"
      ) {
        throw new Error(result.message || "Email delivery failed.");
      }

      // Display success message
      status.textContent =
        "Thank you, " +
        senderName +
        "! Your message has been sent successfully. " +
        "I'll get back to you soon.";

      status.className = "contact-status success";

      // Clear form after successful submission
      contactForm.reset();
    } catch (error) {
      console.error("Contact Form Error:", error);

      status.textContent =
        "Sorry, your message could not be sent. " +
        "Please check your connection and try again.";

      status.className = "contact-status error";
    } finally {
      if (sendButton) {
        sendButton.disabled = false;
      }

      if (buttonText) {
        buttonText.textContent = "Send Message";
      }
    }
  });
}

// ==========================================
// CONTACT MESSAGE CHARACTER COUNTER
// ==========================================

const messageInput = document.getElementById("contactMessage");
const messageCounter = document.getElementById("messageCounter");

if (messageInput && messageCounter) {
  messageInput.addEventListener("input", function () {
    messageCounter.textContent = `${messageInput.value.length} / 3000`;
  });
}

// ==========================================
// 3. SCROLL REVEAL ANIMATIONS
// ==========================================

const revealElements = document.querySelectorAll(
  ".section-heading, .skill-card, .project-card, " +
    ".experience-card, .about-image, .about-description, " +
    ".contact-form, .contact-form-card, .contact-item",
);

revealElements.forEach(function (element) {
  element.classList.add("reveal");
});

if ("IntersectionObserver" in window) {
  const revealObserver = new IntersectionObserver(
    function (entries, observer) {
      entries.forEach(function (entry) {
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

  revealElements.forEach(function (element) {
    revealObserver.observe(element);
  });
} else {
  revealElements.forEach(function (element) {
    element.classList.add("active");
  });
}

// ==========================================
// 4. BACK TO TOP BUTTON
// ==========================================

const backToTop = document.getElementById("backToTop");

if (backToTop) {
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
}

// ==========================================
// 5. ACTIVE NAVIGATION LINK
// ==========================================

const sections = document.querySelectorAll("section[id]");

const navLinks = document.querySelectorAll(".navbar-nav .nav-link");

if ("IntersectionObserver" in window) {
  const navObserver = new IntersectionObserver(
    function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          navLinks.forEach(function (link) {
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

  sections.forEach(function (section) {
    navObserver.observe(section);
  });
}

// ==========================================
// 6. MOBILE NAVIGATION
// ==========================================

const navItems = document.querySelectorAll(".navbar-nav .nav-link");

const navbarMenu = document.getElementById("navbarNav");

navItems.forEach(function (link) {
  link.addEventListener("click", function () {
    if (
      window.innerWidth < 992 &&
      navbarMenu &&
      navbarMenu.classList.contains("show") &&
      typeof bootstrap !== "undefined"
    ) {
      bootstrap.Collapse.getOrCreateInstance(navbarMenu).hide();
    }
  });
});

// ==========================================
// END OF PORTFOLIO JAVASCRIPT
// ==========================================
