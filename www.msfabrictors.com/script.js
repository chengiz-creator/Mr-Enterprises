// Wait for the DOM to be fully loaded
document.addEventListener("DOMContentLoaded", () => {
  // Set current year in footer
  document.getElementById("current-year").textContent =
    new Date().getFullYear();

  // Preloader
  window.addEventListener("load", () => {
    const preloader = document.querySelector(".preloader");
    preloader.style.opacity = "0";
    setTimeout(() => {
      preloader.style.display = "none";
    }, 500);
  });

  // Mobile Menu Toggle
  const hamburger = document.querySelector(".hamburger");
  const navMenu = document.querySelector(".nav-menu");

  hamburger.addEventListener("click", () => {
    hamburger.classList.toggle("active");
    navMenu.classList.toggle("active");
  });

  // Close mobile menu when clicking on a nav link
  document.querySelectorAll(".nav-menu a").forEach((link) => {
    link.addEventListener("click", () => {
      hamburger.classList.remove("active");
      navMenu.classList.remove("active");
    });
  });

  // Header scroll effect
  const header = document.getElementById("header");
  window.addEventListener("scroll", () => {
    if (window.scrollY > 100) {
      header.classList.add("scrolled");
    } else {
      header.classList.remove("scrolled");
    }
  });

  // Back to top button
  const backToTopButton = document.querySelector(".back-to-top");
  window.addEventListener("scroll", () => {
    if (window.scrollY > 300) {
      backToTopButton.classList.add("active");
    } else {
      backToTopButton.classList.remove("active");
    }
  });

  backToTopButton.addEventListener("click", (e) => {
    e.preventDefault();
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  });

  // Project Filtering
  const filterButtons = document.querySelectorAll(".filter-btn");
  const projectCards = document.querySelectorAll(".project-card");

  filterButtons.forEach((button) => {
    button.addEventListener("click", () => {
      // Remove active class from all buttons
      filterButtons.forEach((btn) => btn.classList.remove("active"));
      // Add active class to clicked button
      button.classList.add("active");

      const filterValue = button.getAttribute("data-filter");

      projectCards.forEach((card) => {
        if (
          filterValue === "all" ||
          card.getAttribute("data-category") === filterValue
        ) {
          card.style.display = "block";
        } else {
          card.style.display = "none";
        }
      });
    });
  });

  // Testimonial Slider
  const testimonialSlides = document.querySelectorAll(".testimonial-slide");
  const dots = document.querySelectorAll(".testimonial-dots .dot");
  const prevBtn = document.querySelector(".prev-btn");
  const nextBtn = document.querySelector(".next-btn");
  let currentSlide = 0;

  function showSlide(n) {
    // Hide all slides with fade out
    testimonialSlides.forEach((slide) => {
      slide.classList.remove("active");
      slide.style.opacity = 0; // Fade out
    });
    dots.forEach((dot) => dot.classList.remove("active"));

    // Show the current slide with fade in
    testimonialSlides[n].classList.add("active");
    testimonialSlides[n].style.opacity = 1; // Fade in
    dots[n].classList.add("active");
  }

  function nextSlide() {
    currentSlide++;
    if (currentSlide >= testimonialSlides.length) {
      currentSlide = 0;
    }
    showSlide(currentSlide);
  }

  function prevSlide() {
    currentSlide--;
    if (currentSlide < 0) {
      currentSlide = testimonialSlides.length - 1;
    }
    showSlide(currentSlide);
  }

  // Event listeners for testimonial controls
  // if (prevBtn && nextBtn) {
  //   nextBtn.addEventListener("click", nextSlide);
  //   prevBtn.addEventListener("click", prevSlide);

  //   dots.forEach((dot, index) => {
  //     dot.addEventListener("click", () => {
  //       currentSlide = index;
  //       showSlide(currentSlide);
  //     });
  //   });

  //   // Auto slide for testimonials
  //   setInterval(nextSlide, 5000);
  // }

  // Form Submission
  const contactForm = document.getElementById("contactForm");
  if (contactForm) {
    contactForm.addEventListener("submit", (e) => {
      e.preventDefault();

      // Get form values
      const name = document.getElementById("name").value;
      const email = document.getElementById("email").value;
      const subject = document.getElementById("subject").value;
      const message = document.getElementById("message").value;

      // Here you would typically send the form data to a server
      // For now, we'll just log it and show an alert
      console.log("Form submitted:", { name, email, subject, message });

      // Show success message
      alert("Thank you for your message! We will get back to you soon.");

      // Reset form
      contactForm.reset();
    });
  }

  // Smooth scrolling for navigation links
  document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
    anchor.addEventListener("click", function (e) {
      e.preventDefault();

      const targetId = this.getAttribute("href");
      if (targetId === "#") return;

      const targetElement = document.querySelector(targetId);
      if (targetElement) {
        const headerHeight = document.getElementById("header").offsetHeight;
        const targetPosition =
          targetElement.getBoundingClientRect().top +
          window.pageYOffset -
          headerHeight;

        window.scrollTo({
          top: targetPosition,
          behavior: "smooth",
        });
      }
    });
  });

  // Active menu item based on scroll position
  const sections = document.querySelectorAll("section[id]");

  function highlightNavItem() {
    const scrollY = window.pageYOffset;
    const headerHeight = document.getElementById("header").offsetHeight;

    sections.forEach((section) => {
      const sectionHeight = section.offsetHeight;
      const sectionTop = section.offsetTop - headerHeight - 100;
      const sectionId = section.getAttribute("id");

      if (scrollY > sectionTop && scrollY <= sectionTop + sectionHeight) {
        document
          .querySelector(".nav-menu a[href*=" + sectionId + "]")
          ?.classList.add("active");
      } else {
        document
          .querySelector(".nav-menu a[href*=" + sectionId + "]")
          ?.classList.remove("active");
      }
    });
  }

  window.addEventListener("scroll", highlightNavItem);

  // Hero Slider functionality
  const slides = document.querySelectorAll(".hero-slider .slide");
  const heroDots = document.querySelectorAll(".slider-dots .dot");
  const heroPrevBtn = document.querySelector(".prev-slide");
  const heroNextBtn = document.querySelector(".next-slide");
  let heroCurrentSlide = 0;

  function showHeroSlide(index) {
    slides.forEach((slide) => slide.classList.remove("active"));
    heroDots.forEach((dot) => dot.classList.remove("active"));

    slides[index].classList.add("active");
    heroDots[index].classList.add("active");
  }

  function nextHeroSlide() {
    heroCurrentSlide = (heroCurrentSlide + 1) % slides.length;
    showHeroSlide(heroCurrentSlide);
  }

  function prevHeroSlide() {
    heroCurrentSlide = (heroCurrentSlide - 1 + slides.length) % slides.length;
    showHeroSlide(heroCurrentSlide);
  }

  // Event listeners for hero slider
  if (heroPrevBtn && heroNextBtn) {
    heroNextBtn.addEventListener("click", nextHeroSlide);
    heroPrevBtn.addEventListener("click", prevHeroSlide);

    heroDots.forEach((dot, index) => {
      dot.addEventListener("click", () => {
        heroCurrentSlide = index;
        showHeroSlide(heroCurrentSlide);
      });
    });

    // Auto slide every 5 seconds
    setInterval(nextHeroSlide, 5000);
  }

  // Reveal animations on scroll
  const revealElements = document.querySelectorAll(
    ".service-card, .about-card, .image-card, .about-content, .project-card, .partner-card"
  );

  const revealOnScroll = () => {
    revealElements.forEach((element) => {
      const elementTop = element.getBoundingClientRect().top;
      const windowHeight = window.innerHeight;

      if (elementTop < windowHeight - 100) {
        element.classList.add("revealed");
      }
    });
  };

  window.addEventListener("scroll", revealOnScroll);
  revealOnScroll(); // Initial check

  // Parallax scrolling effect
  window.addEventListener("scroll", () => {
    const parallaxElements = document.querySelectorAll("[data-speed]");
    parallaxElements.forEach((element) => {
      const speed = parseFloat(element.getAttribute("data-speed")) || 0;
      const yOffset = window.scrollY * speed;
      const maxOffset = 20; // Reduced for minimal movement to prevent overlap
      element.style.transform = `translateY(${Math.min(yOffset, maxOffset)}px)`;
    });
  });

  // Counter animation
  function animateCounter(element) {
    const target = Number.parseInt(element.getAttribute("data-count"));
    const duration = 2000; // 2 seconds
    const step = Math.ceil(target / (duration / 16)); // 60fps
    let current = 0;

    const timer = setInterval(() => {
      current += step;
      if (current >= target) {
        element.textContent = target;
        clearInterval(timer);
      } else {
        element.textContent = current;
      }
    }, 16);
  }

  // Animate counters when they come into view
  const counters = document.querySelectorAll(".counter-number, .stat-number");
  const counterObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          animateCounter(entry.target);
          counterObserver.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.5 }
  );

  counters.forEach((counter) => {
    counterObserver.observe(counter);
  });

  // Add floating animation to the back to top button
  backToTopButton.classList.add("floating");

  // Trusted Partners Carousel Functionality
  const partnersCarousel = document.querySelector(".partners-carousel");
  if (partnersCarousel) {
    const track = document.querySelector(".carousel-track");
    const slides = document.querySelectorAll(".partner-slide");
    const prevButton = document.querySelector(".prev-control");
    const nextButton = document.querySelector(".next-control");
    const indicatorsContainer = document.querySelector(".carousel-indicators");

    // Variables
    let slideWidth;
    let currentIndex = 0;
    let slidesPerView = 3; // Default for desktop
    let autoplayInterval;
    const autoplayDelay = 5000; // 5 seconds

    // Create indicators
    function createIndicators() {
      if (!indicatorsContainer) return;

      indicatorsContainer.innerHTML = "";
      const totalGroups = Math.ceil(slides.length / slidesPerView);

      for (let i = 0; i < totalGroups; i++) {
        const indicator = document.createElement("div");
        indicator.classList.add("indicator");
        if (i === 0) indicator.classList.add("active");

        indicator.addEventListener("click", () => {
          goToSlide(i);
        });

        indicatorsContainer.appendChild(indicator);
      }
    }

    // Set slide width based on viewport
    function setSlideWidth() {
      if (!track || !slides.length) return;

      const carouselWidth = track.parentElement.clientWidth;

      // Determine slides per view based on screen width
      if (window.innerWidth < 768) {
        slidesPerView = 1;
      } else if (window.innerWidth < 1200) {
        slidesPerView = 2;
      } else {
        slidesPerView = 3;
      }

      // Calculate slide width including margins
      slideWidth = carouselWidth / slidesPerView;

      // Set width for each slide
      slides.forEach((slide) => {
        slide.style.flex = `0 0 ${slideWidth - 30}px`;
      });

      // Update indicators
      createIndicators();

      // Reset position
      goToSlide(0);
    }

    // Go to specific slide with looping
    function goToSlide(index) {
      if (!track || !slides.length) return;

      const totalGroups = Math.ceil(slides.length / slidesPerView);
      currentIndex = ((index % totalGroups) + totalGroups) % totalGroups;

      // Calculate the translation distance
      const translateX = -currentIndex * (slideWidth * slidesPerView);

      // Apply the transform
      track.style.transform = `translateX(${translateX}px)`;

      // Update indicators
      updateIndicators();

      // Reset autoplay
      resetAutoplay();
    }

    // Update active indicator
    function updateIndicators() {
      if (!indicatorsContainer) return;

      const indicators = document.querySelectorAll(".indicator");
      indicators.forEach((indicator, index) => {
        if (index === currentIndex) {
          indicator.classList.add("active");
        } else {
          indicator.classList.remove("active");
        }
      });
    }

    // Next slide with looping
    function nextPartnerSlide() {
      const totalGroups = Math.ceil(slides.length / slidesPerView);
      goToSlide((currentIndex + 1) % totalGroups);
    }

    // Previous slide with looping
    function prevPartnerSlide() {
      const totalGroups = Math.ceil(slides.length / slidesPerView);
      goToSlide((currentIndex - 1 + totalGroups) % totalGroups);
    }

    // Start autoplay
    function startAutoplay() {
      autoplayInterval = setInterval(nextPartnerSlide, autoplayDelay);
    }

    // Reset autoplay
    function resetAutoplay() {
      clearInterval(autoplayInterval);
      startAutoplay();
    }

    // Event listeners
    if (prevButton && nextButton) {
      nextButton.addEventListener("click", nextPartnerSlide);
      prevButton.addEventListener("click", prevPartnerSlide);
    }

    // Pause autoplay on hover
    if (track) {
      track.addEventListener("mouseenter", () => {
        clearInterval(autoplayInterval);
      });

      track.addEventListener("mouseleave", () => {
        startAutoplay();
      });

      // Add touch swipe functionality for mobile
      let touchStartX = 0;
      let touchEndX = 0;

      track.addEventListener(
        "touchstart",
        (e) => {
          touchStartX = e.changedTouches[0].screenX;
        },
        { passive: true }
      );

      track.addEventListener(
        "touchend",
        (e) => {
          touchEndX = e.changedTouches[0].screenX;
          handleSwipe();
        },
        { passive: true }
      );

      function handleSwipe() {
        const swipeThreshold = 50;
        if (touchEndX < touchStartX - swipeThreshold) {
          // Swipe left - next slide
          nextPartnerSlide();
        } else if (touchEndX > touchStartX + swipeThreshold) {
          // Swipe right - previous slide
          prevPartnerSlide();
        }
      }
    }

    // Handle window resize
    window.addEventListener("resize", setSlideWidth);

    // Initialize
    setSlideWidth();
    startAutoplay();

    // Add animation class to slides
    slides.forEach((slide, index) => {
      slide.style.animationDelay = `${index * 0.1}s`;
      slide.classList.add("fade-in");
    });
  }
});
