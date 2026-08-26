/* =========================================================
   ALLFATHER TECHNOLOGIES
   MAIN JAVASCRIPT
========================================================= */

document.addEventListener("DOMContentLoaded", () => {

    /* =====================================================
       ELEMENTS
    ===================================================== */

    const menuToggle = document.getElementById("menu-toggle");
    const navMenu = document.getElementById("nav-menu");
    const navLinks = document.querySelectorAll(".nav-link");

    const revealElements = document.querySelectorAll(".reveal");

    const canvas = document.getElementById("tech-canvas");
    const contactForm = document.getElementById("contact-form");
    const formStatus = document.getElementById("form-status");

    const magneticButtons =
        document.querySelectorAll(".magnetic-button");


    /* =====================================================
       MOBILE NAVIGATION
    ===================================================== */

    if (menuToggle && navMenu) {

        menuToggle.addEventListener("click", () => {

            const isOpen =
                navMenu.classList.toggle("active");

            menuToggle.classList.toggle("active", isOpen);

            menuToggle.setAttribute(
                "aria-expanded",
                isOpen ? "true" : "false"
            );

            document.body.classList.toggle(
                "menu-open",
                isOpen
            );

        });


        navLinks.forEach(link => {

            link.addEventListener("click", () => {

                navMenu.classList.remove("active");

                menuToggle.classList.remove("active");

                menuToggle.setAttribute(
                    "aria-expanded",
                    "false"
                );

                document.body.classList.remove(
                    "menu-open"
                );

            });

        });

    }


    /* =====================================================
       ACTIVE NAVIGATION
    ===================================================== */

    const sections = document.querySelectorAll("section[id]");

    const updateActiveNavigation = () => {

        let currentSection = "";

        const scrollPosition =
            window.scrollY + 180;

        sections.forEach(section => {

            const sectionTop =
                section.offsetTop;

            const sectionHeight =
                section.offsetHeight;

            if (
                scrollPosition >= sectionTop &&
                scrollPosition < sectionTop + sectionHeight
            ) {

                currentSection =
                    section.getAttribute("id");

            }

        });


        navLinks.forEach(link => {

            link.classList.remove("active");

            const target =
                link.getAttribute("href");

            if (
                target === `#${currentSection}`
            ) {

                link.classList.add("active");

            }

        });

    };


    window.addEventListener(
        "scroll",
        updateActiveNavigation,
        { passive: true }
    );

    updateActiveNavigation();


    /* =====================================================
       SCROLL REVEAL
    ===================================================== */

    if ("IntersectionObserver" in window) {

        const revealObserver =
            new IntersectionObserver(
                (entries, observer) => {

                    entries.forEach(entry => {

                        if (entry.isIntersecting) {

                            entry.target.classList.add(
                                "visible"
                            );

                            observer.unobserve(
                                entry.target
                            );

                        }

                    });

                },
                {
                    threshold: 0.12,
                    rootMargin: "0px 0px -50px 0px"
                }
            );


        revealElements.forEach(element => {

            revealObserver.observe(element);

        });

    } else {

        revealElements.forEach(element => {

            element.classList.add("visible");

        });

    }


    /* =====================================================
       MAGNETIC TECHNOLOGY BUTTONS
    ===================================================== */

    magneticButtons.forEach(button => {

        button.addEventListener(
            "mousemove",
            event => {

                if (
                    window.matchMedia(
                        "(hover: none)"
                    ).matches
                ) {
                    return;
                }

                const rect =
                    button.getBoundingClientRect();

                const x =
                    event.clientX -
                    rect.left -
                    rect.width / 2;

                const y =
                    event.clientY -
                    rect.top -
                    rect.height / 2;


                const strength = 0.18;


                button.style.transform =
                    `translate(${x * strength}px, ${y * strength}px)`;

            }
        );


        button.addEventListener(
            "mouseleave",
            () => {

                button.style.transform =
                    "translate(0, 0)";

            }
        );

    });


    /* =====================================================
       SMOOTH SCROLL
    ===================================================== */

    document
        .querySelectorAll('a[href^="#"]')
        .forEach(anchor => {

            anchor.addEventListener(
                "click",
                event => {

                    const targetId =
                        anchor.getAttribute("href");

                    if (
                        !targetId ||
                        targetId === "#"
                    ) {
                        return;
                    }


                    const target =
                        document.querySelector(
                            targetId
                        );


                    if (!target) {
                        return;
                    }


                    event.preventDefault();


                    const header =
                        document.querySelector(
                            ".site-header"
                        );


                    const headerHeight =
                        header
                            ? header.offsetHeight
                            : 0;


                    const targetPosition =
                        target.getBoundingClientRect().top +
                        window.scrollY -
                        headerHeight -
                        20;


                    window.scrollTo({
                        top: targetPosition,
                        behavior: "smooth"
                    });

                }
            );

        });


    /* =====================================================
       TECHNOLOGY CANVAS
    ===================================================== */

    if (canvas) {

        const context =
            canvas.getContext("2d");

        let particles = [];

        let animationFrame;


        const resizeCanvas = () => {

            const pixelRatio =
                Math.min(
                    window.devicePixelRatio || 1,
                    2
                );


            canvas.width =
                window.innerWidth * pixelRatio;

            canvas.height =
                window.innerHeight * pixelRatio;

            canvas.style.width =
                `${window.innerWidth}px`;

            canvas.style.height =
                `${window.innerHeight}px`;


            context.setTransform(
                pixelRatio,
                0,
                0,
                pixelRatio,
                0,
                0
            );


            createParticles();

        };


        const createParticles = () => {

            particles = [];

            const area =
                window.innerWidth *
                window.innerHeight;


            const particleCount =
                Math.min(
                    85,
                    Math.max(
                        30,
                        Math.floor(area / 18000)
                    )
                );


            for (
                let i = 0;
                i < particleCount;
                i++
            ) {

                particles.push({

                    x:
                        Math.random() *
                        window.innerWidth,

                    y:
                        Math.random() *
                        window.innerHeight,

                    size:
                        Math.random() * 1.8 + 0.5,

                    speedX:
                        (Math.random() - 0.5) *
                        0.18,

                    speedY:
                        (Math.random() - 0.5) *
                        0.18,

                    opacity:
                        Math.random() *
                        0.45 +
                        0.15

                });

            }

        };


        const drawParticles = () => {

            context.clearRect(
                0,
                0,
                window.innerWidth,
                window.innerHeight
            );


            particles.forEach(
                particle => {

                    particle.x +=
                        particle.speedX;

                    particle.y +=
                        particle.speedY;


                    if (
                        particle.x < -20
                    ) {
                        particle.x =
                            window.innerWidth + 20;
                    }

                    if (
                        particle.x >
                        window.innerWidth + 20
                    ) {
                        particle.x = -20;
                    }


                    if (
                        particle.y < -20
                    ) {
                        particle.y =
                            window.innerHeight + 20;
                    }

                    if (
                        particle.y >
                        window.innerHeight + 20
                    ) {
                        particle.y = -20;
                    }


                    context.beginPath();

                    context.arc(
                        particle.x,
                        particle.y,
                        particle.size,
                        0,
                        Math.PI * 2
                    );


                    context.fillStyle =
                        `rgba(80, 170, 255, ${particle.opacity})`;

                    context.fill();

                }
            );


            /* CONNECT NEARBY PARTICLES */

            for (
                let i = 0;
                i < particles.length;
                i++
            ) {

                for (
                    let j = i + 1;
                    j < particles.length;
                    j++
                ) {

                    const first =
                        particles[i];

                    const second =
                        particles[j];


                    const dx =
                        first.x -
                        second.x;

                    const dy =
                        first.y -
                        second.y;


                    const distance =
                        Math.sqrt(
                            dx * dx +
                            dy * dy
                        );


                    if (distance < 125) {

                        const opacity =
                            (1 - distance / 125) *
                            0.12;


                        context.beginPath();

                        context.moveTo(
                            first.x,
                            first.y
                        );

                        context.lineTo(
                            second.x,
                            second.y
                        );


                        context.strokeStyle =
                            `rgba(70, 150, 255, ${opacity})`;

                        context.lineWidth = 0.6;

                        context.stroke();

                    }

                }

            }


            animationFrame =
                requestAnimationFrame(
                    drawParticles
                );

        };


        resizeCanvas();

        drawParticles();


        window.addEventListener(
            "resize",
            resizeCanvas
        );


        document.addEventListener(
            "visibilitychange",
            () => {

                if (
                    document.hidden
                ) {

                    cancelAnimationFrame(
                        animationFrame
                    );

                } else {

                    drawParticles();

                }

            }
        );

    }


    /* =====================================================
       CONTACT FORM — FORMSPREE
    ===================================================== */

    if (contactForm) {

        contactForm.addEventListener(
            "submit",
            async event => {

                event.preventDefault();


                if (formStatus) {

                    formStatus.textContent =
                        "Sending your inquiry...";

                    formStatus.className =
                        "sending";

                }


                const submitButton =
                    contactForm.querySelector(
                        'button[type="submit"]'
                    );


                const originalButtonText =
                    submitButton
                        ? submitButton.innerHTML
                        : "";


                if (submitButton) {

                    submitButton.disabled =
                        true;

                    submitButton.innerHTML =
                        `
                        Sending...
                        <i class="fa-solid fa-spinner fa-spin"></i>
                        `;

                }


                try {

                    const response =
                        await fetch(
                            "https://formspree.io/f/xyegezaa",
                            {
                                method: "POST",
                                body:
                                    new FormData(
                                        contactForm
                                    ),
                                headers: {
                                    Accept:
                                        "application/json"
                                }
                            }
                        );


                    if (
                        response.ok
                    ) {

                        if (formStatus) {

                            formStatus.textContent =
                                "✓ Message sent successfully. We'll get back to you soon.";

                            formStatus.className =
                                "success";

                        }


                        contactForm.reset();


                    } else {

                        throw new Error(
                            "Form submission failed."
                        );

                    }


                } catch (error) {

                    console.error(
                        "Form submission error:",
                        error
                    );


                    if (formStatus) {

                        formStatus.textContent =
                            "Something went wrong. Please try again or contact us directly.";

                        formStatus.className =
                            "error";

                    }

                } finally {

                    if (submitButton) {

                        submitButton.disabled =
                            false;

                        submitButton.innerHTML =
                            originalButtonText;

                    }

                }

            }
        );

    }


    /* =====================================================
       CARD TILT EFFECT
    ===================================================== */

    const interactiveCards =
        document.querySelectorAll(
            ".service-card, .about-card, .project-card"
        );


    interactiveCards.forEach(card => {

        card.addEventListener(
            "mousemove",
            event => {

                if (
                    window.matchMedia(
                        "(hover: none)"
                    ).matches
                ) {
                    return;
                }


                const rect =
                    card.getBoundingClientRect();


                const x =
                    event.clientX -
                    rect.left;


                const y =
                    event.clientY -
                    rect.top;


                const rotateX =
                    ((y - rect.height / 2) /
                        rect.height) *
                    -3;


                const rotateY =
                    ((x - rect.width / 2) /
                        rect.width) *
                    3;


                card.style.transform =
                    `perspective(900px)
                     rotateX(${rotateX}deg)
                     rotateY(${rotateY}deg)
                     translateY(-4px)`;

            }
        );


        card.addEventListener(
            "mouseleave",
            () => {

                card.style.transform =
                    "";

            }
        );

    });


    /* =====================================================
       KEYBOARD ACCESSIBILITY
    ===================================================== */

    document.addEventListener(
        "keydown",
        event => {

            if (
                event.key === "Escape" &&
                navMenu &&
                menuToggle
            ) {

                navMenu.classList.remove(
                    "active"
                );

                menuToggle.classList.remove(
                    "active"
                );

                menuToggle.setAttribute(
                    "aria-expanded",
                    "false"
                );

                document.body.classList.remove(
                    "menu-open"
                );

            }

        }
    );


    /* =====================================================
       PAGE LOADED
    ===================================================== */

    document.body.classList.add(
        "page-loaded"
    );

});