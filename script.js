document.addEventListener("DOMContentLoaded", function () {

    // ELEMENTS

    const header = document.getElementById("header");

    const menuToggle = document.getElementById("menuToggle");

    const navLinksContainer = document.getElementById("navLinks");

    const navLinks = document.querySelectorAll(".nav-link");

    const sections = document.querySelectorAll("main section[id]");

    const contactForm = document.getElementById("contactForm");

    const formStatus = document.getElementById("formStatus");

    const reduceMotion = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
    );


    // MOBILE MENU

    function closeMenu() {

        navLinksContainer.classList.remove("open");

        menuToggle.setAttribute("aria-expanded", "false");

        menuToggle.setAttribute(
            "aria-label",
            "Open navigation menu"
        );

        menuToggle.textContent = "☰";

    }

    menuToggle.addEventListener("click", function () {

        const isOpen = navLinksContainer.classList.toggle("open");

        menuToggle.setAttribute(
            "aria-expanded",
            String(isOpen)
        );

        menuToggle.setAttribute(
            "aria-label",
            isOpen ? "Close navigation menu" : "Open navigation menu"
        );

        menuToggle.textContent = isOpen ? "✕" : "☰";

    });


    // ACTIVE NAVIGATION

    function updateActiveLink() {

        let currentSection = "home";

        const scrollPosition = window.scrollY + 180;

        sections.forEach(function (section) {

            if (scrollPosition >= section.offsetTop) {

                currentSection = section.id;

            }

        });

        navLinks.forEach(function (link) {

            link.classList.toggle(
                "active",
                link.getAttribute("href") === "#" + currentSection
            );

        });

    }


    // HEADER SHADOW

    function updateHeader() {

        if (window.scrollY > 30) {

            header.classList.add("scrolled");

        } else {

            header.classList.remove("scrolled");

        }

    }


    // SMOOTH SCROLL

    document.querySelectorAll('a[href^="#"]').forEach(function (link) {

        link.addEventListener("click", function (event) {

            const targetId = link.getAttribute("href");

            if (!targetId || targetId === "#") {
                return;
            }

            const target = document.querySelector(targetId);

            if (!target) {
                return;
            }

            event.preventDefault();

            closeMenu();

            target.scrollIntoView({

                behavior: reduceMotion.matches ? "auto" : "smooth",

                block: "start"

            });

            history.replaceState(null, "", targetId);

            navLinks.forEach(function (navLink) {

                navLink.classList.toggle(
                    "active",
                    navLink.getAttribute("href") === targetId
                );

            });

        });

    });


    // PROGRESS BAR ANIMATION

    const progressBars = document.querySelectorAll(".progress div");

    if ("IntersectionObserver" in window) {

        const observer = new IntersectionObserver(

            function (entries, observerInstance) {

                entries.forEach(function (entry) {

                    if (!entry.isIntersecting) {
                        return;
                    }

                    const bar = entry.target;

                    const targetWidth = bar.style.width;

                    if (!reduceMotion.matches) {

                        bar.style.width = "0%";

                        requestAnimationFrame(function () {

                            requestAnimationFrame(function () {

                                bar.style.width = targetWidth;

                            });

                        });

                    }

                    observerInstance.unobserve(bar);

                });

            },

            {
                threshold: 0.2
            }

        );

        progressBars.forEach(function (bar) {

            observer.observe(bar);

        });

    }


    // CONTACT FORM

    contactForm.addEventListener("submit", function (event) {

        event.preventDefault();

        if (!contactForm.reportValidity()) {
            return;
        }

        const name = document.getElementById("name").value.trim();

        const email = document.getElementById("email").value.trim();

        const subject = document.getElementById("subject").value.trim();

        const message = document.getElementById("message").value.trim();

        if (!name || !email || !subject || !message) {

            formStatus.textContent = "Please complete all fields.";

            return;

        }

        const recipient = "tejumandala329@gmail.com";

        const emailSubject = encodeURIComponent(
            "Portfolio Contact: " + subject
        );

        const emailBody = encodeURIComponent(
            "Name: " + name + "\n" +
            "Email: " + email + "\n\n" +
            "Message:\n" + message
        );

        const mailtoLink =
            "mailto:" + recipient +
            "?subject=" + emailSubject +
            "&body=" + emailBody;

        formStatus.textContent =
            "Your email application should open. Please press Send there to deliver your message.";

        window.location.href = mailtoLink;

    });


    // CLOSE MENU ON OUTSIDE CLICK

    document.addEventListener("click", function (event) {

        if (
            !navLinksContainer.contains(event.target) &&
            !menuToggle.contains(event.target)
        ) {

            closeMenu();

        }

    });


    // ESCAPE KEY

    document.addEventListener("keydown", function (event) {

        if (event.key === "Escape") {

            closeMenu();

        }

    });


    // RESIZE

    window.addEventListener("resize", function () {

        if (window.innerWidth > 900) {

            closeMenu();

        }

    });


    // SCROLL EVENT

    window.addEventListener("scroll", function () {

        updateActiveLink();

        updateHeader();

    }, { passive: true });


    // INITIAL STATE

    updateActiveLink();

    updateHeader();

});