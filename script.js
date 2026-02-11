// Scroll reveal animation function
function revealOnScroll() {
  const reveals = document.querySelectorAll(".reveal");

  reveals.forEach((element) => {
    const windowHeight = window.innerHeight;
    const elementTop = element.getBoundingClientRect().top;
    const elementVisible = 100; // Trigger point

    if (elementTop < windowHeight - elementVisible) {
      element.classList.add("active");
    }
  });
}

// Wait for DOM to load
document.addEventListener("DOMContentLoaded", function () {
  // Dynamic copyright year
  const copyrightElement = document.getElementById("copyright");
  if (copyrightElement) {
    copyrightElement.innerHTML =
      "&copy; " +
      new Date().getFullYear() +
      " Daeshawn Henry - All Rights Reserved.";
  }

  // Initialize Vanta.js
  // VANTA COLOR ADJUSTMENTS - Change these hex values to customize cloud colors:
  if (typeof VANTA !== "undefined") {
    VANTA.FOG({
      el: "#vanta-bg",
      mouseControls: true,
      touchControls: true,
      gyroControls: false,
      minHeight: 200.0,
      minWidth: 200.0,
      // ===== ADJUST THESE COLORS =====
      highlightColor: 0xf9f6f3, // Bright spots (currently cyan) - try 0xff00ff for magenta, 0x00ffaa for green
      midtoneColor: 0xf9f6f3, // Main cloud color (currently purple-gray) - try 0x3a3a5e for lighter, 0x1a1a3e for darker
      lowlightColor: 0xf9f6f3, // Dark cloud areas (currently dark blue) - try 0x2a2a3e for lighter
      baseColor: 0xffff00, // Background (currently almost black) - try 0x1a1a1f for lighter background
      // ===== ADJUST THESE SETTINGS =====
      blurFactor: 0.6, // 0.0-1.0: lower = sharper clouds, higher = blurrier
      zoom: 1.1, // 0.5-2.0: lower = zoomed out, higher = zoomed in
      speed: 1.2, // 0.1-5.0: lower = slower movement, higher = faster
    });
  } else {
    console.error("Vanta.js not loaded");
    // Fallback background if Vanta fails
    document.getElementById("vanta-bg").style.background =
      "linear-gradient(135deg, #0a0a0f, #1a1a2e)";
  }

  // Add reveal class to sections (not header)
  document.querySelectorAll("section").forEach((section) => {
    section.classList.add("reveal");
  });

  // Initial check for reveals (small delay to ensure everything is loaded)
  setTimeout(() => {
    revealOnScroll();
  }, 100);

  // Listen for scroll events
  window.addEventListener("scroll", revealOnScroll);

  // Smooth scrolling for navigation links
  document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
    anchor.addEventListener("click", function (e) {
      const href = this.getAttribute("href");

      // Skip if it's just "#" or if it's the logo (index.html)
      if (href === "#" || href.includes("index.html")) {
        return;
      }

      e.preventDefault();
      const target = document.querySelector(href);

      if (target) {
        // Get the navigation height to offset scroll position
        const navHeight =
          document.querySelector("nav.sticky")?.offsetHeight || 0;
        const targetPosition =
          target.getBoundingClientRect().top + window.pageYOffset;
        const offsetPosition = targetPosition - navHeight - 20; // 20px extra padding

        window.scrollTo({
          top: offsetPosition,
          behavior: "smooth",
        });
      }
    });
  });

  // Handle Contact Form Submission
  const contactForm = document.getElementById("contactForm");
  if (contactForm) {
    contactForm.addEventListener("submit", function (e) {
      e.preventDefault();

      // Get form values
      const name = document.getElementById("name").value;
      const email = document.getElementById("email").value;
      const subject = document.getElementById("subject").value;
      const message = document.getElementById("message").value;

      // Create email body
      const emailBody = `From: ${name} (${email})\n\n${message}`;

      // Send email
      sendEmail(subject, emailBody);

      // Reset form after a short delay
      setTimeout(() => {
        contactForm.reset();
      }, 1000);
    });
  }
});

// Notification function
function showNotification(message, type = "info") {
  // Create notification element
  const notification = document.createElement("div");
  notification.className = `notification notification-${type}`;
  notification.innerHTML = `
    <i class="fas fa-${type === "success" ? "check-circle" : "info-circle"}"></i>
    <span>${message}</span>
  `;

  // Add to body
  document.body.appendChild(notification);

  // Trigger animation
  setTimeout(() => {
    notification.classList.add("show");
  }, 10);

  // Remove after 3 seconds
  setTimeout(() => {
    notification.classList.remove("show");
    setTimeout(() => {
      notification.remove();
    }, 300);
  }, 3000);
}

// Send email function
function sendEmail(subject = "", body = "") {
  const email = "deashawnhenry@hotmail.com";
  const mailtoLink = `mailto:${email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;

  try {
    window.location.href = mailtoLink;
    showNotification("Opening your email client...", "success");
  } catch (error) {
    // Fallback: show email address to copy
    showNotification(`Email: ${email} (Click to copy)`, "info");
    copyToClipboard(email);
  }
}

// Copy to clipboard function
function copyToClipboard(text) {
  if (navigator.clipboard && navigator.clipboard.writeText) {
    navigator.clipboard
      .writeText(text)
      .then(() => {
        console.log("Email copied to clipboard");
      })
      .catch((err) => {
        console.error("Failed to copy:", err);
      });
  }
}
