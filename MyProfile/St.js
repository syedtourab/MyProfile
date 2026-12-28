
/* =========================================
   ST PORTFOLIO - JAVASCRIPT
========================================= */

document.addEventListener("DOMContentLoaded", function () {

    // =====================================
    // MOBILE NAVIGATION
    // =====================================

    const menuToggle = document.getElementById("menuToggle");
    const navLinks = document.getElementById("navLinks");
    const navItems = document.querySelectorAll(".nav-links a");

    function closeMenu() {
        if (!menuToggle || !navLinks) return;

        navLinks.classList.remove("open");
        menuToggle.setAttribute("aria-expanded", "false");
        menuToggle.setAttribute("aria-label", "Open navigation menu");

        const icon = menuToggle.querySelector("i");

        if (icon) {
            icon.classList.remove("fa-xmark");
            icon.classList.add("fa-bars");
        }
    }

    if (menuToggle && navLinks) {
        menuToggle.addEventListener("click", function () {

            const isOpen = navLinks.classList.toggle("open");

            menuToggle.setAttribute("aria-expanded", String(isOpen));
            menuToggle.setAttribute(
                "aria-label",
                isOpen ? "Close navigation menu" : "Open navigation menu"
            );

            const icon = menuToggle.querySelector("i");

            if (icon) {
                icon.classList.toggle("fa-bars", !isOpen);
                icon.classList.toggle("fa-xmark", isOpen);
            }
        });
    }

    // Close menu after clicking a navigation link

    navItems.forEach(function (link) {
        link.addEventListener("click", function () {
            closeMenu();
        });
    });

    // Close menu when resizing to desktop

    window.addEventListener("resize", function () {
        if (window.innerWidth > 768) {
            closeMenu();
        }
    });


    // =====================================
    // AUTOMATIC COPYRIGHT YEAR
    // =====================================

    const currentYear = document.getElementById("currentYear");

    if (currentYear) {
        currentYear.textContent = new Date().getFullYear();
    }


    // =====================================
    // SCROLL REVEAL ANIMATION
    // =====================================

    const revealElements = document.querySelectorAll(".reveal");

    const prefersReducedMotion = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
    ).matches;

    if (prefersReducedMotion) {

        revealElements.forEach(function (element) {
            element.classList.add("show");
        });

    } else if ("IntersectionObserver" in window) {

        const revealObserver = new IntersectionObserver(
            function (entries, observer) {

                entries.forEach(function (entry) {

                    if (entry.isIntersecting) {

                        entry.target.classList.add("show");

                        // Stop observing after revealing the element
                        observer.unobserve(entry.target);
                    }

                });

            },
            {
                threshold: 0.12,
                rootMargin: "0px 0px -35px 0px"
            }
        );

        revealElements.forEach(function (element) {
            revealObserver.observe(element);
        });

    } else {

        // Fallback for browsers without IntersectionObserver

        revealElements.forEach(function (element) {
            element.classList.add("show");
        });

    }


    // =====================================
    // ACTIVE NAVIGATION ON SCROLL
    // =====================================

    const sections = document.querySelectorAll("main section[id]");
    const navigationLinks = document.querySelectorAll(
        '.nav-links a[href^="#"]'
    );

    function updateActiveNavigation() {

        let currentSection = "home";

        const scrollPosition = window.scrollY + 160;

        sections.forEach(function (section) {

            const sectionTop = section.offsetTop;
            const sectionHeight = section.offsetHeight;

            if (
                scrollPosition >= sectionTop &&
                scrollPosition < sectionTop + sectionHeight
            ) {
                currentSection = section.id;
            }

        });

        // Ensure the final section becomes active near the bottom of the page

        const pageBottom =
            window.innerHeight + window.scrollY >=
            document.documentElement.scrollHeight - 5;

        if (pageBottom && sections.length > 0) {
            currentSection = sections[sections.length - 1].id;
        }

        navigationLinks.forEach(function (link) {

            const targetSection = link.getAttribute("href");

            link.classList.toggle(
                "active",
                targetSection === "#" + currentSection
            );

        });
    }

    // Update navigation while scrolling

    let scrollScheduled = false;

    window.addEventListener("scroll", function () {

        if (!scrollScheduled) {

            window.requestAnimationFrame(function () {
                updateActiveNavigation();
                scrollScheduled = false;
            });

            scrollScheduled = true;
        }

    });

    // Update when page loads

    updateActiveNavigation();

    // Update after clicking navigation links

    navigationLinks.forEach(function (link) {
        link.addEventListener("click", function () {
            setTimeout(updateActiveNavigation, 100);
        });
    });

    // Update when browser restores page position

    window.addEventListener("load", updateActiveNavigation);

});