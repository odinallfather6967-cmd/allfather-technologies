/* =========================================================
   ALLFATHER TECHNOLOGIES
   MASTER JAVASCRIPT
========================================================= */

document.addEventListener("DOMContentLoaded", () => {

    /* =====================================================
       MOBILE NAVIGATION
    ===================================================== */

    const menuToggle = document.querySelector(".menu-toggle");
    const navMenu = document.querySelector(".nav-menu");
    const navLinks = document.querySelectorAll(".nav-link");

    if (menuToggle && navMenu) {

        menuToggle.addEventListener("click", () => {
            navMenu.classList.toggle("open");

            const isOpen = navMenu.classList.contains("open");

            menuToggle.setAttribute(
                "aria-expanded",
                isOpen ? "true" : "false"
            );
        });

        navLinks.forEach((link) => {
            link.addEventListener("click", () => {
                navMenu.classList.remove("open");

                menuToggle.setAttribute(
                    "aria-expanded",
                    "false"
                );
            });
        });
    }


    /* =====================================================
       FAQ ACCORDION
    ===================================================== */

    const faqItems = document.querySelectorAll(".faq-item");

    faqItems.forEach((item) => {

        const question = item.querySelector(".faq-question");
        const answer = item.querySelector(".faq-answer");

        if (!question || !answer) return;

        question.setAttribute("aria-expanded", "false");

        question.addEventListener("click", () => {

            const isOpen = item.classList.contains("active");

            /*
             * Close every other FAQ item.
             */
            faqItems.forEach((otherItem) => {

                if (otherItem !== item) {

                    otherItem.classList.remove("active");

                    const otherQuestion =
                        otherItem.querySelector(".faq-question");

                    if (otherQuestion) {
                        otherQuestion.setAttribute(
                            "aria-expanded",
                            "false"
                        );
                    }
                }
            });

            /*
             * Toggle the selected FAQ.
             */
            if (isOpen) {

                item.classList.remove("active");

                question.setAttribute(
                    "aria-expanded",
                    "false"
                );

            } else {

                item.classList.add("active");

                question.setAttribute(
                    "aria-expanded",
                    "true"
                );
            }
        });
    });


    /* =====================================================
       SMOOTH SCROLL
    ===================================================== */

    document.querySelectorAll('a[href^="#"]').forEach((link) => {

        link.addEventListener("click", (event) => {

            const targetId =
                link.getAttribute("href");

            if (
                !targetId ||
                targetId === "#"
            ) {
                return;
            }

            const target =
                document.querySelector(targetId);

            if (!target) return;

            event.preventDefault();

            const header =
                document.querySelector(".site-header");

            const headerHeight =
                header
                    ? header.offsetHeight
                    : 0;

            const targetPosition =
                target.getBoundingClientRect().top +
                window.scrollY -
                headerHeight -
                15;

            window.scrollTo({
                top: targetPosition,
                behavior: "smooth"
            });
        });
    });


    /* =====================================================
       SCROLL REVEAL
    ===================================================== */

    const revealElements =
        document.querySelectorAll(".reveal");

    if ("IntersectionObserver" in window) {

        const revealObserver =
            new IntersectionObserver(
                (entries, observer) => {

                    entries.forEach((entry) => {

                        if (!entry.isIntersecting) {
                            return;
                        }

                        entry.target.classList.add("visible");

                        observer.unobserve(
                            entry.target
                        );
                    });

                },
                {
                    threshold: 0.12
                }
            );

        revealElements.forEach((element) => {
            revealObserver.observe(element);
        });

    } else {

        revealElements.forEach((element) => {
            element.classList.add("visible");
        });
    }


    /* =====================================================
       ACTIVE NAVIGATION
    ===================================================== */

    const sections =
        document.querySelectorAll("section[id]");

    const navigationLinks =
        document.querySelectorAll(
            '.nav-link[href^="#"]'
        );

    if (
        sections.length &&
        navigationLinks.length &&
        "IntersectionObserver" in window
    ) {

        const sectionObserver =
            new IntersectionObserver(
                (entries) => {

                    entries.forEach((entry) => {

                        if (!entry.isIntersecting) {
                            return;
                        }

                        const currentId =
                            entry.target.getAttribute("id");

                        navigationLinks.forEach((link) => {

                            link.classList.remove("active");

                            if (
                                link.getAttribute("href") ===
                                `#${currentId}`
                            ) {
                                link.classList.add("active");
                            }
                        });
                    });

                },
                {
                    rootMargin:
                        "-30% 0px -60% 0px"
                }
            );

        sections.forEach((section) => {
            sectionObserver.observe(section);
        });
    }


    /* =====================================================
       CONTACT FORM / FORMSPREE
    ===================================================== */

    const contactForm =
        document.querySelector("#contact-form");

    const formStatus =
        document.querySelector("#form-status");

    if (contactForm) {

        contactForm.addEventListener(
            "submit",
            async (event) => {

                event.preventDefault();

                const submitButton =
                    contactForm.querySelector(
                        'button[type="submit"]'
                    );

                const originalText =
                    submitButton
                        ? submitButton.innerHTML
                        : "";

                if (submitButton) {
                    submitButton.disabled = true;
                    submitButton.innerHTML =
                        "Sending...";
                }

                if (formStatus) {
                    formStatus.textContent =
                        "Sending your message...";
                }

                try {

                    const response =
                        await fetch(
                            contactForm.action,
                            {
                                method: "POST",
                                body: new FormData(
                                    contactForm
                                ),
                                headers: {
                                    Accept:
                                        "application/json"
                                }
                            }
                        );

                    if (response.ok) {

                        contactForm.reset();

                        if (formStatus) {
                            formStatus.textContent =
                                "Message sent successfully. We'll get back to you soon.";
                        }

                    } else {

                        if (formStatus) {
                            formStatus.textContent =
                                "Something went wrong. Please try again.";
                        }
                    }

                } catch (error) {

                    console.error(
                        "Form submission error:",
                        error
                    );

                    if (formStatus) {
                        formStatus.textContent =
                            "Unable to send message. Please try WhatsApp or email instead.";
                    }

                } finally {

                    if (submitButton) {
                        submitButton.disabled = false;
                        submitButton.innerHTML =
                            originalText;
                    }
                }
            }
        );
    }


    /* =====================================================
       HEADER SCROLL EFFECT
    ===================================================== */

    const header =
        document.querySelector(".site-header");

    if (header) {

        const updateHeader =
            () => {

                if (window.scrollY > 30) {

                    header.style.background =
                        "rgba(3, 7, 18, 0.94)";

                } else {

                    header.style.background =
                        "rgba(3, 7, 18, 0.78)";
                }
            };

        window.addEventListener(
            "scroll",
            updateHeader,
            {
                passive: true
            }
        );

        updateHeader();
    }


    /* =====================================================
       TECH BACKGROUND CANVAS
    ===================================================== */

    const canvas =
        document.querySelector("#tech-canvas");

    if (canvas) {

        const ctx =
            canvas.getContext("2d");

        let width;
        let height;

        const particles = [];

        const particleCount =
            window.innerWidth < 700
                ? 35
                : 70;

        const resizeCanvas = () => {

            width =
                canvas.width =
                window.innerWidth *
                window.devicePixelRatio;

            height =
                canvas.height =
                window.innerHeight *
                window.devicePixelRatio;

            canvas.style.width =
                `${window.innerWidth}px`;

            canvas.style.height =
                `${window.innerHeight}px`;

            ctx.scale(
                window.devicePixelRatio,
                window.devicePixelRatio
            );

            width = window.innerWidth;
            height = window.innerHeight;
        };

        resizeCanvas();

        window.addEventListener(
            "resize",
            () => {
                window.location.reload();
            },
            {
                passive: true
            }
        );

        for (
            let i = 0;
            i < particleCount;
            i++
        ) {

            particles.push({
                x: Math.random() * width,
                y: Math.random() * height,
                size:
                    Math.random() * 1.5 + 0.4,
                speedX:
                    (Math.random() - 0.5) * 0.25,
                speedY:
                    (Math.random() - 0.5) * 0.25,
                opacity:
                    Math.random() * 0.45 + 0.1
            });
        }

        const animateCanvas = () => {

            ctx.clearRect(
                0,
                0,
                width,
                height
            );

            particles.forEach((particle) => {

                particle.x +=
                    particle.speedX;

                particle.y +=
                    particle.speedY;

                if (
                    particle.x < 0 ||
                    particle.x > width
                ) {
                    particle.speedX *= -1;
                }

                if (
                    particle.y < 0 ||
                    particle.y > height
                ) {
                    particle.speedY *= -1;
                }

                ctx.beginPath();

                ctx.arc(
                    particle.x,
                    particle.y,
                    particle.size,
                    0,
                    Math.PI * 2
                );

                ctx.fillStyle =
                    `rgba(56, 189, 248, ${particle.opacity})`;

                ctx.fill();
            });

            requestAnimationFrame(
                animateCanvas
            );
        };

        animateCanvas();
    }


    /* =====================================================
       CURRENT YEAR
    ===================================================== */

    const yearElements =
        document.querySelectorAll(
            "[data-current-year]"
        );

    yearElements.forEach((element) => {

        element.textContent =
            new Date().getFullYear();
    });


    /* =====================================================
       INITIAL FAQ STATE
    ===================================================== */

    /*
     * Keep all FAQ answers closed when the page loads.
     * The user opens them by clicking a question.
     */

    faqItems.forEach((item) => {

        item.classList.remove("active");

        const question =
            item.querySelector(
                ".faq-question"
            );

        if (question) {

            question.setAttribute(
                "aria-expanded",
                "false"
            );
        }
    });

});