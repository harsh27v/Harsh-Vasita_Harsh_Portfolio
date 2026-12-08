(() => {
    // Variables
    const menuButton = document.querySelector(".menu-toggle");
    const navigation = document.querySelector(".main-navigation");
    const navigationLinks = document.querySelectorAll(".main-navigation a");
    const heroTitle = document.querySelector(".hero-title");
    const contactForm = document.querySelector(".contact-form");
    const formMessage = document.querySelector(".form-message");

    gsap.registerPlugin(ScrollTrigger);

    // Functions
    function toggleMenu() {
        navigation.classList.toggle("is-open");
        menuButton.classList.toggle("is-open");
        if (navigation.classList.contains("is-open")) {
            menuButton.setAttribute("aria-expanded", "true");
            menuButton.setAttribute("aria-label", "Close navigation");
        } else {
            menuButton.setAttribute("aria-expanded", "false");
            menuButton.setAttribute("aria-label", "Open navigation");
        }
    }

    function closeMenu() {
        navigation.classList.remove("is-open");
        menuButton.classList.remove("is-open");
        menuButton.setAttribute("aria-expanded", "false");
        menuButton.setAttribute("aria-label", "Open navigation");
    }

    // GSAP Animations
    // fix the hero title's starting color, size and position
    function animateHero() {
        gsap.set(heroTitle, {
            color: "#2e2e2e",
            scale: 1.13,
            y: 15,
            transformOrigin: "50% 50%"
        });

        // hide the rest content and move it little down
        gsap.set(".hero-role, .hero-intro, .contact-button, .scroll-explore", {
            autoAlpha: 0,
            y: 30
        });

        const tl = gsap.timeline();

        // change the color to white
        tl.to(heroTitle, {
            duration: 0.9,
            color: "#F4EEE8",
            ease: "power1.inOut"
        });

        // returns the content to it's fixed size, position
        tl.to(heroTitle, {
            duration: 0.9,
            scale: 1,
            y: 0,
            ease: "power2.out"
        });

        tl.to(".hero-role", {
            duration: 0.7,
            autoAlpha: 1,
            y: 0,
            ease: "power2.out"
        });

        tl.to(".hero-intro", {
            duration: 0.7,
            autoAlpha: 1,
            y: 0,
            ease: "power2.out"
        }, "-=0.3");

        tl.to(".contact-button", {
            duration: 0.7,
            autoAlpha: 1,
            y: 0,
            ease: "power2.out"
        }, "-=0.3");

        tl.to(".scroll-explore", {
            duration: 0.7,
            autoAlpha: 1,
            y: 0,
            ease: "power2.out"
        }, "-=0.3");
    }

    // Initialize Plyr video player
    function initializePlayer() {
        new Plyr("#player1", {
            controls: [
                "play-large",
                "restart",
                "rewind",
                "play",
                "fast-forward",
                "progress",
                "current-time",
                "duration",
                "mute",
                "volume",
                "captions",
                "settings",
                "pip",
                "fullscreen"
            ],

            settings: [
                "captions",
                "quality",
                "speed",
                "loop"
            ]

        });

    }

    // Handle welcome section animation
    function initializeWelcomeAnimation() {
        gsap.fromTo(".welcome-copy",
            {
                y: 60,
                opacity: 0
            },
            {
                y: 0,
                opacity: 1,
                duration: 1,
                ease: "power3.out",
                scrollTrigger: {
                    trigger: ".welcome-section",
                    start: "top 75%",
                    toggleActions: "play none none reverse"
                }
            }
        );
        gsap.fromTo(".video-container",
            {
                x: 60,
                opacity: 0
            },
            {
                x: 0,
                opacity: 1,
                duration: 1,
                ease: "power3.out",
                scrollTrigger: {
                    trigger: ".welcome-section",
                    start: "top 75%",
                    toggleActions: "play none none reverse"
                }
            }
        );
    }
    function initializeWorkAnimation() {
        gsap.fromTo(".work-title",
            {
                y: 50,
                opacity: 0
            },
            {
                y: 0,
                opacity: 1,
                duration: 0.8,
                ease: "power3.out",
                scrollTrigger: {
                    trigger: ".work-section",
                    start: "top 80%",
                    toggleActions: "play none none reverse"
                }
            }
        );
        gsap.fromTo(".work-card",
            {
                y: 70,
                opacity: 0
            },
            {
                y: 0,
                opacity: 1,
                duration: 0.8,
                stagger: 0.2,
                ease: "power3.out",
                scrollTrigger: {
                    trigger: ".work-grid",
                    start: "top 75%",
                    toggleActions: "play none none reverse"
                }
            }
        );
    }
    function animateContact() {
        gsap.fromTo(
            ".contact-heading, .contact-content",
            {
                y: 70,
                opacity: 0
            },
            {
                y: 0,
                opacity: 1,
                duration: 1,
                stagger: 0.2,
                ease: "power3.out",
                scrollTrigger: {
                    trigger: ".contact-section",
                    start: "top 85%",
                    toggleActions: "play none none reverse"
                }
            }
        );
    }
    function submitContactForm(event) {
        event.preventDefault();
        formMessage.textContent = "Thank you for your message!";
        contactForm.reset();
    }
    animateHero();
    initializePlayer();
    initializeWelcomeAnimation();
    initializeWorkAnimation();
    animateContact();
    
    // Event Listeners
    menuButton.addEventListener("click", toggleMenu);
    for (let i = 0; i < navigationLinks.length; i++) {
        navigationLinks[i].addEventListener("click", closeMenu);
    }
    contactForm.addEventListener("submit", submitContactForm);
})();