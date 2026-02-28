document.addEventListener("DOMContentLoaded", () => {
    // 1. Initial Boot Sequence
    const bootSection = document.getElementById("boot");
    const bootText = document.querySelector(".boot-text");
    const heroContent = document.querySelector(".hero-content");

    // Simulate boot time
    setTimeout(() => {
        bootText.classList.add("hidden");
        setTimeout(() => {
            heroContent.classList.remove("hidden");
            heroContent.classList.add("fade-in");
        }, 300);
    }, 4500);

    // 2. Typewriter Effect for Tagline
    const tagline = document.querySelector(".tagline");
    // (Tagline typing effect is handled via CSS in this simplified version)

    // 3. Dynamic Log Generation (for the Tech Stack section panel)
    const logContent = document.querySelector(".log-content");
    const logMessages = [
        "sys_core: loading dependencies...",
        "sys_net: connection established.",
        "api_gateway: routing initialized.",
        "db_conn: OK",
        "auth_module: verified.",
        "metrics_agent: active."
    ];

    if (logContent) {
        let msgIndex = 0;
        setInterval(() => {
            const p = document.createElement("p");
            p.textContent = `> ${logMessages[msgIndex]}`;
            p.classList.add('log-line');
            p.style.opacity = '1';
            logContent.appendChild(p);

            // Keep only the last 10 lines to prevent overflow and create scrolling effect
            if (logContent.children.length > 10) {
                logContent.removeChild(logContent.firstChild);
            }

            msgIndex = (msgIndex + 1) % logMessages.length;
        }, 800);
    }

    // 4. Theme Toggle Logic
    const themeDots = document.querySelectorAll('.terminal-theme-dot');

    themeDots.forEach(dot => {
        dot.addEventListener('click', function () {
            // Update active state
            themeDots.forEach(d => d.classList.remove('is-active'));
            this.classList.add('is-active');

            // Apply theme
            const theme = this.getAttribute('data-tone');
            if (theme === 'white') {
                document.body.setAttribute('data-theme', 'white');
            } else {
                document.body.removeAttribute('data-theme');
            }
        });
    });

    // 5. Reveal effects on scroll
    const sections = document.querySelectorAll("section");
    const observerOptions = {
        root: null,
        rootMargin: "0px",
        threshold: 0.5 // trigger when section is halfway visible
    };

    const sectionObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting && entry.target.id !== "boot") {
                const textElements = entry.target.querySelectorAll("h2, h3, p, .project-card, .stack-item, .panel, li");
                textElements.forEach((el, index) => {
                    if (!el.style.animation) { // Only animate once
                        el.style.opacity = '0'; // Start hidden
                        el.style.animation = `fadeIn 0.8s ease forwards ${0.5 + (index * 0.15)}s`;
                    }
                });
            }
        });
    }, observerOptions);

    sections.forEach(sec => {
        if (sec.id !== "boot") {
            sectionObserver.observe(sec);
        }
    });

    // 6. Image Modal Logic
    const imageModal = document.getElementById("imageModal");
    const modalImage = document.getElementById("modalImage");
    const modalClose = document.querySelector(".modal-close");
    const imgWrappers = document.querySelectorAll(".img-wrapper");

    imgWrappers.forEach(wrapper => {
        wrapper.addEventListener("click", () => {
            const img = wrapper.querySelector("img");
            modalImage.src = img.src;
            imageModal.classList.remove("hidden");
        });
    });

    modalClose.addEventListener("click", () => {
        imageModal.classList.add("hidden");
    });

    imageModal.addEventListener("click", (e) => {
        if (e.target === imageModal) {
            imageModal.classList.add("hidden");
        }
    });

});
