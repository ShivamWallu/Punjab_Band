/* =========================================================
   PUNJAB BAND — Main JavaScript (Vanilla JS)
   Modular, reusable & lightweight
   ========================================================= */

(function () {
    "use strict";

    /* ---------- Helpers ---------- */
    const $ = (sel, ctx = document) => ctx.querySelector(sel);
    const $$ = (sel, ctx = document) => [...ctx.querySelectorAll(sel)];

    /* =====================================================
       1. LOADING SCREEN
       ===================================================== */
    window.addEventListener("load", () => {
        const loader = $("#loader");
        setTimeout(() => loader.classList.add("hidden"), 800);
    });

    /* =====================================================
       2. STICKY HEADER + SCROLL PROGRESS + BACK TO TOP
       ===================================================== */
    const header = $("#header");
    const scrollProgress = $("#scrollProgress");
    const backToTop = $("#backToTop");

    const onScroll = () => {
        const y = window.scrollY;
        header.classList.toggle("scrolled", y > 60);

        const h = document.documentElement.scrollHeight - window.innerHeight;
        scrollProgress.style.width = (y / h) * 100 + "%";

        backToTop.classList.toggle("show", y > 500);
        updateActiveLink();
    };
    window.addEventListener("scroll", onScroll, { passive: true });

    backToTop.addEventListener("click", () =>
        window.scrollTo({ top: 0, behavior: "smooth" })
    );

    /* =====================================================
       3. MOBILE NAVIGATION
       ===================================================== */
    const navToggle = $("#navToggle");
    const navMenu = $("#navMenu");

    navToggle.addEventListener("click", () => {
        navToggle.classList.toggle("active");
        navMenu.classList.toggle("open");
    });

    $$(".nav-link").forEach((link) =>
        link.addEventListener("click", () => {
            navToggle.classList.remove("active");
            navMenu.classList.remove("open");
        })
    );

    /* Active link highlighting on scroll */
    const sections = $$("section[id]");
    function updateActiveLink() {
        const pos = window.scrollY + 120;
        sections.forEach((sec) => {
            const link = $(`.nav-link[href="#${sec.id}"]`);
            if (!link) return;
            if (pos >= sec.offsetTop && pos < sec.offsetTop + sec.offsetHeight) {
                $$(".nav-link").forEach((l) => l.classList.remove("active"));
                link.classList.add("active");
            }
        });
    }

    /* =====================================================
       4. HERO SLIDER (auto + Ken Burns + dots)
       ===================================================== */
    const slides = $$(".hero-slide");
    const dotsWrap = $("#heroDots");
    let current = 0;
    let heroTimer;

    // build dots
    slides.forEach((_, i) => {
        const b = document.createElement("button");
        b.setAttribute("aria-label", "Slide " + (i + 1));
        if (i === 0) b.classList.add("active");
        b.addEventListener("click", () => goToSlide(i));
        dotsWrap.appendChild(b);
    });
    const dots = $$("#heroDots button");

    function goToSlide(i) {
        slides[current].classList.remove("active");
        dots[current].classList.remove("active");
        current = (i + slides.length) % slides.length;
        slides[current].classList.add("active");
        dots[current].classList.add("active");
        resetHeroTimer();
    }
    function nextSlide() { goToSlide(current + 1); }
    function startHeroTimer() { heroTimer = setInterval(nextSlide, 4000); }
    function resetHeroTimer() { clearInterval(heroTimer); startHeroTimer(); }
    if (slides.length) startHeroTimer();

    /* =====================================================
       5. SERVICES (data-driven for easy maintenance)
       ===================================================== */
    const servicesData = [
        { icon: "🎺", name: "Brass Band" },
        { icon: "🎵", name: "Wedding Band" },
        { icon: "🐎", name: "Ghodi" },
        { icon: "🪔", name: "Jaggo" },
        { icon: "🎊", name: "Reception" },
        { icon: "👑", name: "Decorative Rath" },
        { icon: "🚗", name: "Vintage Car" },
        { icon: "💎", name: "Crystal Chhattar" },
        { icon: "🥁", name: "Punjabi Dhol" },
        { icon: "🎶", name: "Jaggo Dhol" },
        { icon: "💃", name: "Malwai Giddha" },
        { icon: "🛕", name: "Victoria Rath" },
        { icon: "🤵", name: "Well Dressed Performers" },
        { icon: "⚡", name: "Power Generator" },
        { icon: "🍽️", name: "Catering" },
    ];
    const servicesGrid = $("#servicesGrid");
    if (servicesGrid) {
        servicesGrid.innerHTML = servicesData
            .map(
                (s) => `
      <div class="service-card" data-animate="fade-up">
        <div class="service-icon">${s.icon}</div>
        <h3>${s.name}</h3>
      </div>`
            )
            .join("");
    }

    /* Booking service chips (reuse service names) */
    const serviceChips = $("#serviceChips");
    if (serviceChips) {
        serviceChips.innerHTML = servicesData
            .map((s) => `<span class="chip" data-service="${s.name}">${s.name}</span>`)
            .join("");
        serviceChips.addEventListener("click", (e) => {
            const chip = e.target.closest(".chip");
            if (chip) chip.classList.toggle("selected");
        });
    }

    /* =====================================================
   6. GALLERY (data-driven + filters + masonry)
   ===================================================== */
    const galleryData = [
        { src: "/images/hero/about-image.jpg", cat: "wedding" },
        { src: "/images/hero/about-image2.jpg", cat: "wedding" },

        { src: "/images/hero/brass-band-bg.jpg", cat: "band" },
        { src: "/images/hero/performers-bg.jpg", cat: "band" },

        { src: "/images/hero/dhol-foji-bg.jpg", cat: "dhol" },
        { src: "/images/hero/ghodi-bg.jpg", cat: "dhol" },

        { src: "/images/hero/jaago-dhol-bg.jpg", cat: "jaggo" },
        { src: "/images/hero/jaago-dhol-bg2.jpg", cat: "jaggo" },

        { src: "/images/hero/giddha-bg.jpg", cat: "reception" },
        { src: "/images/hero/victoria-rath-bg.webp", cat: "reception" },

        { src: "/images/hero/vintage-car-bg.jpg", cat: "cars" },
        { src: "/images/hero/vintage-car-bg1.jpg", cat: "cars" },

        { src: "/images/hero/rath-bg.jpg", cat: "cars" },
        { src: "/images/hero/power-generators-bg.jpg", cat: "band" },

        { src: "/images/hero/hero1.jpg", cat: "wedding" },
        { src: "/images/hero/hero2.jpg", cat: "wedding" },
        { src: "/images/hero/hero3.jpg", cat: "band" },
        { src: "/images/hero/hero4.jpg", cat: "dhol" },
        { src: "/images/hero/hero5.jpg", cat: "jaggo" },

        { src: "/images/hero/crystal-chattar-bg.webp", cat: "reception" }
    ];

    const galleryGrid = $("#galleryGrid");
    function renderGallery(filter = "all") {
        const items = galleryData.filter((g) => filter === "all" || g.cat === filter);
        galleryGrid.innerHTML = items
            .map(
                (g) => `
      <figure class="gallery-item" data-cat="${g.cat}">
        <img src="${g.src}" alt="Punjab Band ${g.cat} gallery" loading="lazy">
      </figure>`
            )
            .join("");
    }
    if (galleryGrid) {
        renderGallery();

        $("#galleryFilters").addEventListener("click", (e) => {
            const btn = e.target.closest(".filter-btn");
            if (!btn) return;
            $$(".filter-btn").forEach((b) => b.classList.remove("active"));
            btn.classList.add("active");
            renderGallery(btn.dataset.filter);
        });

        /* Lightbox */
        const lightbox = $("#lightbox");
        const lightboxImg = $("#lightboxImg");
        let lbIndex = 0;
        let lbList = [];

        galleryGrid.addEventListener("click", (e) => {
            const item = e.target.closest(".gallery-item");
            if (!item) return;
            lbList = $$(".gallery-item img", galleryGrid);
            lbIndex = lbList.indexOf(item.querySelector("img"));
            openLightbox();
        });

        function openLightbox() {
            lightboxImg.src = lbList[lbIndex].src;
            lightbox.classList.add("show");
        }
        function lbNav(dir) {
            lbIndex = (lbIndex + dir + lbList.length) % lbList.length;
            lightboxImg.src = lbList[lbIndex].src;
        }
        $("#lightboxClose").addEventListener("click", () => lightbox.classList.remove("show"));
        $("#lbPrev").addEventListener("click", () => lbNav(-1));
        $("#lbNext").addEventListener("click", () => lbNav(1));
        lightbox.addEventListener("click", (e) => {
            if (e.target === lightbox) lightbox.classList.remove("show");
        });
        document.addEventListener("keydown", (e) => {
            if (!lightbox.classList.contains("show")) return;
            if (e.key === "Escape") lightbox.classList.remove("show");
            if (e.key === "ArrowLeft") lbNav(-1);
            if (e.key === "ArrowRight") lbNav(1);
        });
    }

    /* =====================================================
       7. VIDEO MODAL
       ===================================================== */
    const videoModal = $("#videoModal");
    const videoFrame = $("#videoFrame");
    $$(".video-card").forEach((card) => {
        card.addEventListener("click", () => {
            videoFrame.src = card.dataset.video + "?autoplay=1";
            videoModal.classList.add("show");
        });
    });
    function closeVideo() {
        videoModal.classList.remove("show");
        videoFrame.src = "";
    }
    $("#videoClose").addEventListener("click", closeVideo);
    videoModal.addEventListener("click", (e) => {
        if (e.target === videoModal) closeVideo();
    });

    /* =====================================================
       8. TESTIMONIALS SLIDER (data-driven + auto)
       ===================================================== */
    const testimonials = [
        { name: "Rajdeep Singh", loc: "Chandigarh", text: "Punjab Band made our wedding absolutely royal! The brass band and dhol performance left everyone speechless. Highly professional team." },
        { name: "Simran Kaur", loc: "Mohali", text: "Best decision for our baraat! The ghodi, vintage car and decorative rath were stunning. Truly the No.1 band in the region." },
        { name: "Harpreet Brar", loc: "Ludhiana", text: "41 years of experience truly shows. Punctual, well-dressed performers and amazing energy. Worth every rupee!" },
        { name: "Manjeet Sandhu", loc: "Patiala", text: "From Jaggo to reception, everything was perfectly managed. Our families are still talking about the celebration. Thank you Punjab Band!" },
        { name: "Gurleen Dhillon", loc: "Amritsar", text: "Elegant, traditional and royal. The Malwai Giddha and crystal chhattar added such a premium touch. Highly recommended!" },
    ];
    const track = $("#testimonialTrack");
    const tDots = $("#tDots");
    let tIndex = 0;
    let tTimer;

    if (track) {
        track.innerHTML = testimonials
            .map(
                (t) => `
      <div class="testimonial-card">
        <div class="t-inner">
          <div class="t-stars">★★★★★</div>
          <p class="t-text">"${t.text}"</p>
          <div class="t-avatar">${t.name.charAt(0)}</div>
          <h4 class="t-name">${t.name}</h4>
          <p class="t-loc">${t.loc}</p>
        </div>
      </div>`
            )
            .join("");

        tDots.innerHTML = testimonials
            .map((_, i) => `<button aria-label="Testimonial ${i + 1}" ${i === 0 ? 'class="active"' : ""}></button>`)
            .join("");
        const tDotBtns = $$("#tDots button");

        function goTestimonial(i) {
            tIndex = (i + testimonials.length) % testimonials.length;
            track.style.transform = `translateX(-${tIndex * 100}%)`;
            tDotBtns.forEach((d, k) => d.classList.toggle("active", k === tIndex));
            resetTTimer();
        }
        $("#tNext").addEventListener("click", () => goTestimonial(tIndex + 1));
        $("#tPrev").addEventListener("click", () => goTestimonial(tIndex - 1));
        tDotBtns.forEach((d, i) => d.addEventListener("click", () => goTestimonial(i)));

        function startTTimer() { tTimer = setInterval(() => goTestimonial(tIndex + 1), 5000); }
        function resetTTimer() { clearInterval(tTimer); startTTimer(); }
        startTTimer();
    }

    /* =====================================================
       9. FAQ ACCORDION
       ===================================================== */
    $$(".faq-item").forEach((item) => {
        const q = $(".faq-q", item);
        const a = $(".faq-a", item);
        q.addEventListener("click", () => {
            const open = item.classList.contains("open");
            $$(".faq-item").forEach((it) => {
                it.classList.remove("open");
                $(".faq-a", it).style.maxHeight = null;
            });
            if (!open) {
                item.classList.add("open");
                a.style.maxHeight = a.scrollHeight + "px";
            }
        });
    });

    /* =====================================================
       10. BOOKING FORM + SUCCESS MODAL
       ===================================================== */
    const bookingForm = $("#bookingForm");
    const successModal = $("#successModal");
    if (bookingForm) {
        bookingForm.addEventListener("submit", (e) => {
            e.preventDefault();
            if (!bookingForm.checkValidity()) {
                bookingForm.reportValidity();
                return;
            }
            // Here you can connect to backend / email service / Formspree etc.
            successModal.classList.add("show");
            bookingForm.reset();
            $$(".chip.selected").forEach((c) => c.classList.remove("selected"));
        });
        $("#successClose").addEventListener("click", () => successModal.classList.remove("show"));
        successModal.addEventListener("click", (e) => {
            if (e.target === successModal) successModal.classList.remove("show");
        });
    }

    /* =====================================================
       11. COUNTER ANIMATION
       ===================================================== */
    function animateCounter(el) {
        const target = +el.dataset.target;
        const dur = 2000;
        const start = performance.now();
        function step(now) {
            const p = Math.min((now - start) / dur, 1);
            const eased = 1 - Math.pow(1 - p, 3); // easeOutCubic
            el.textContent = Math.floor(eased * target).toLocaleString();
            if (p < 1) requestAnimationFrame(step);
            else el.textContent = target.toLocaleString();
        }
        requestAnimationFrame(step);
    }

    /* =====================================================
       12. INTERSECTION OBSERVER (animations + counters + owner imgs)
       ===================================================== */
    const io = new IntersectionObserver(
        (entries, obs) => {
            entries.forEach((entry) => {
                if (entry.isIntersecting) {
                    entry.target.classList.add("visible");
                    // counters
                    if (entry.target.classList.contains("counter")) {
                        animateCounter(entry.target);
                        obs.unobserve(entry.target);
                    }
                }
            });
        },
        { threshold: 0.15 }
    );

    function observeAll() {
        $$("[data-animate]").forEach((el) => io.observe(el));
        $$(".counter").forEach((el) => io.observe(el));
    }
    observeAll();
    // Re-observe dynamically injected service cards
    setTimeout(observeAll, 100);

    /* =====================================================
       13. OWNER IMAGE FALLBACK
       If a real image exists at data-img, load it; else keep icon.
       ===================================================== */
    $$(".owner-img.placeholder").forEach((box) => {
        const src = box.dataset.img;
        if (!src) return;
        const img = new Image();
        img.alt = "Owner Photo";
        img.loading = "lazy";
        img.onload = () => {
            box.innerHTML = "";
            box.appendChild(img);
            box.classList.remove("placeholder");
        };
        img.onerror = () => { }; // keep placeholder icon
        img.src = src;
    });

    /* =====================================================
       14. BUTTON RIPPLE EFFECT
       ===================================================== */
    $$(".ripple").forEach((btn) => {
        btn.addEventListener("click", function (e) {
            const circle = document.createElement("span");
            circle.className = "ripple-wave";
            const rect = this.getBoundingClientRect();
            const size = Math.max(rect.width, rect.height);
            circle.style.width = circle.style.height = size + "px";
            circle.style.left = e.clientX - rect.left - size / 2 + "px";
            circle.style.top = e.clientY - rect.top - size / 2 + "px";
            this.appendChild(circle);
            setTimeout(() => circle.remove(), 600);
        });
    });

    /* =====================================================
       15. FOOTER YEAR
       ===================================================== */
    $("#year").textContent = new Date().getFullYear();

    /* =====================================================
       16. HERO PARALLAX (subtle)
       ===================================================== */
    const heroContent = $(".hero-content");
    window.addEventListener("scroll", () => {
        const y = window.scrollY;
        if (y < window.innerHeight && heroContent) {
            heroContent.style.transform = `translateY(${y * 0.25}px)`;
            heroContent.style.opacity = 1 - y / (window.innerHeight * 0.9);
        }
    }, { passive: true });

})();