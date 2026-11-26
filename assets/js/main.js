document.addEventListener('DOMContentLoaded', () => {
    const header = document.getElementById('main-header');
    const menuBtn = document.getElementById('menu-btn');
    const closeBtn = document.getElementById('close-btn');
    const navMenu = document.getElementById('nav-menu');

    // Header scroll effect
    if (header) {
        window.addEventListener('scroll', () => {
            if (window.scrollY > 50) {
                header.style.padding = '10px 0';
                header.style.background = 'rgba(63, 42, 112, 0.9)';
            } else {
                header.style.padding = '20px 0';
                header.style.background = 'rgba(255, 255, 255, 0.1)';
            }
        });
    }

    // Menu Toggle
    if (menuBtn && navMenu) {
        menuBtn.addEventListener('click', () => {
            navMenu.classList.add('active');
        });
    }

    if (closeBtn && navMenu) {
        closeBtn.addEventListener('click', () => {
            navMenu.classList.remove('active');
        });
    }

    // Dropdown Toggle
    const dropdowns = document.querySelectorAll('.dropdown');
    dropdowns.forEach(dropdown => {
        const toggle = dropdown.querySelector('.dropdown-toggle');
        if (!toggle) return;
        toggle.addEventListener('click', (e) => {
            e.preventDefault();
            dropdown.classList.toggle('active');
        });
    });

    // Hero Slider
    const slides = document.querySelectorAll('.hero-slide');
    let currentSlide = 0;

    const dots = document.querySelectorAll('.hero-dots button');

    const showSlide = (index) => {
        if (!slides.length) return;
        slides[currentSlide].classList.remove('active');
        if (dots[currentSlide]) dots[currentSlide].classList.remove('active');
        currentSlide = index;
        slides[currentSlide].classList.add('active');
        if (dots[currentSlide]) dots[currentSlide].classList.add('active');
    };

    if (slides.length > 0) {
        let slideTimer;
        const stopSlides = () => clearInterval(slideTimer);
        const startSlides = () => {
            stopSlides();
            slideTimer = setInterval(() => {
                showSlide((currentSlide + 1) % slides.length);
            }, 5000);
        };

        dots.forEach((dot, index) => {
            dot.addEventListener('click', () => {
                showSlide(index);
                startSlides();
            });
        });

        const hero = document.querySelector('.hero');
        if (hero) {
            hero.addEventListener('mouseenter', stopSlides);
            hero.addEventListener('mouseleave', startSlides);
        }

        startSlides();
    }

    // Scroll reveal logic
    const observerOptions = {
        threshold: 0.1
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('animate-fade-in');
            }
        });
    }, observerOptions);

    document.querySelectorAll('.reveal').forEach(el => observer.observe(el));

    // Counter Animation
    const counters = document.querySelectorAll('.stat-number');
    const animateCounters = () => {
        counters.forEach(counter => {
            const target = +counter.getAttribute('data-target');
            const speed = 100; // lower is slower
            const increment = target / speed;
            
            let current = 0;
            const updateCount = () => {
                current += increment;
                if (current < target) {
                    counter.innerText = Math.ceil(current);
                    setTimeout(updateCount, 20);
                } else {
                    counter.innerText = target;
                }
            };
            updateCount();
        });
    };

    // Update observer to trigger counters
    const counterObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting && !entry.target.classList.contains('counted')) {
                entry.target.classList.add('counted');
                animateCounters();
            }

        });
    }, { threshold: 0.5 });

    const statsSection = document.querySelector('.stats');
    if (statsSection) counterObserver.observe(statsSection);


    // Contact Form handling
    const contactForm = document.getElementById('contact-form');
    if (contactForm) {
        contactForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const submitBtn = contactForm.querySelector('button[type="submit"]');
            const originalText = submitBtn.innerText;
            
            const name = contactForm.name.value.trim();
            const email = contactForm.email.value.trim();
            const subject = contactForm.subject.value.trim();
            const message = contactForm.message.value.trim();
            const body = `Name: ${name}\nEmail: ${email}\n\n${message}`;

            submitBtn.innerText = 'Opening email...';
            window.location.href = `mailto:info@andbeyondmena.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;

            setTimeout(() => {
                submitBtn.innerText = originalText;
                submitBtn.disabled = false;
            }, 1500);
        });
    }

    const DICT = {
        "HOME": "الرئيسية",
        "ABOUT US": "من نحن",
        "SERVICES": "خدماتنا",
        "PRODUCTION": "الإنتاج",
        "CONTENT CREATION": "صناعة المحتوى",
        "GRAPHICS & ANIMATION": "الغرافيك والتحريك",
        "ARTIST & EVENT MANAGEMENT": "إدارة الفنانين والفعاليات",
        "DIGITAL DISTRIBUTION": "التوزيع الرقمي",
        "DIGITAL MEDIA MANAGEMENT": "إدارة الإعلام الرقمي",
        "ORIGINAL FORMATS": "صيغ أصلية",
        "BE THE AGENCY": "كن الوكالة",
        "BEYOND MUSIC": "بيوند ميوزك",
        "CONTACT US": "تواصل معنا",
        "CLOSE": "إغلاق",
        "MENU": "القائمة",
        "Home": "الرئيسية",
        "About Us": "من نحن",
        "Services": "الخدمات",
        "Be The Agency": "كن الوكالة",
        "Beyond Music": "بيوند ميوزك",
        "Contact Us": "تواصل معنا",
        "Quick Links": "روابط سريعة",
        "Offices": "المكاتب",
        "Follow Us": "تابعونا",
        "Establishing digital horizons since 2018. A positive hub for talents and brands.": "نبني آفاقاً رقمية منذ 2018. مساحة داعمة للمواهب والعلامات.",
        "Beirut, Lebanon": "بيروت، لبنان",
        "Riyadh, KSA": "الرياض، السعودية",
        "Showcases": "أعمال مختارة",
        "Selected work": "أعمال مختارة",
        "What We Do": "ماذا نفعل",
        "How we build brands": "كيف نبني العلامات",
        "Success Partners": "شركاء النجاح",
        "The people we build with": "من نبني معهم",
        "Production": "الإنتاج",
        "Content Creation": "صناعة المحتوى",
        "Graphics & Animation": "الغرافيك والتحريك",
        "Digital Distribution": "التوزيع الرقمي",
        "Digital Media Management": "إدارة الإعلام الرقمي",
        "Artist & Event Management": "إدارة الفنانين والفعاليات",
        "Original Formats": "صيغ أصلية",
        "Digital Distribution, Production": "التوزيع الرقمي، الإنتاج",
        "Event Management": "إدارة الفعاليات",
        "Know More": "اعرف المزيد",
        "We don't believe in the box.": "نحن لا نؤمن بالقالب.",
        "years": "سنوات",
        "clients": "عملاء",
        "projects": "مشاريع",
        "OUR GOALS": "أهدافنا",
        "Our Services": "خدماتنا",
        "Get In Touch": "تواصل معنا",
        "Our Offices": "مكاتبنا",
        "Beirut Office": "مكتب بيروت",
        "Riyadh Office": "مكتب الرياض",
        "Full Name": "الاسم الكامل",
        "Email Address": "البريد الإلكتروني",
        "Subject": "الموضوع",
        "Message": "الرسالة",
        "Send Message": "أرسل الرسالة",
        "John Doe": "الاسم",
        "john@example.com": "name@example.com",
        "Project Inquiry": "استفسار عن مشروع",
        "How can we help you?": "كيف يمكننا مساعدتك؟",
        "Watch on YouTube": "شاهد على يوتيوب",
        "All": "الكل",
        "Close": "إغلاق",
        "Beyond the Ordinary": "أبعد من المألوف",
        "The Power of Collaboration": "قوة التعاون",
        "Our Production Expertise": "خبرتنا في الإنتاج",
        "Beyond the Box": "خارج القالب",
        "Trusted By": "يثقون بنا",
        "© 2027 AndBeyond MENA. All rights reserved.": "© 2027 أند بيوند مينا. جميع الحقوق محفوظة.",
        "hero.title": "إنتاج<br><span class=\"gold-text\">محتوى</span> إبداعي",
        "horizons.text": "تفتح أند بيوند آفاقاً جديدة عبر الحلول الرقمية، والتصميم الغرافيكي والحركي، وبناء العلامات وتفعيلها وتطويرها، ومدّ الجسور وإيجاد مساحات مشتركة تسهّل العمل الإبداعي وصناعة المحتوى بمختلف أشكاله، لإطلاق الحملات وتنظيم منافذ الترويج.",
        "goals.text": "<strong>«أنت تلهم... نحن نبتكر»</strong> هو إيماننا وشعارنا، لذلك نتعامل مع كل عميل بالأصول الأنسب لعمله، بما يوافق أهدافه ويزيد الفائدة والوصول."
    };

    let currentLang = localStorage.getItem("andbeyond-lang") || "en";
    const originalTextNodes = new WeakMap();

    const t = (english) => (currentLang === "ar" && DICT[english] ? DICT[english] : english);

    const applyLang = (lang) => {
        currentLang = lang;
        localStorage.setItem("andbeyond-lang", lang);
        document.documentElement.lang = lang === "ar" ? "ar" : "en";
        document.documentElement.dir = lang === "ar" ? "rtl" : "ltr";

        const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
        const nodes = [];
        let node;
        while ((node = walker.nextNode())) nodes.push(node);
        nodes.forEach((textNode) => {
            if (!originalTextNodes.has(textNode)) originalTextNodes.set(textNode, textNode.nodeValue);
            const original = originalTextNodes.get(textNode);
            const trimmed = original.trim();
            if (!trimmed || !Object.prototype.hasOwnProperty.call(DICT, trimmed)) {
                textNode.nodeValue = original;
                return;
            }
            textNode.nodeValue = lang === "ar" ? original.replace(trimmed, DICT[trimmed]) : original;
        });

        document.querySelectorAll("[data-i18n-html]").forEach((el) => {
            if (!el.dataset.enHtml) el.dataset.enHtml = el.innerHTML;
            const key = el.dataset.i18nHtml;
            el.innerHTML = lang === "ar" && DICT[key] ? DICT[key] : el.dataset.enHtml;
        });

        document.querySelectorAll("[placeholder]").forEach((el) => {
            if (!el.dataset.enPlaceholder) el.dataset.enPlaceholder = el.placeholder;
            const key = el.dataset.enPlaceholder;
            el.placeholder = lang === "ar" && DICT[key] ? DICT[key] : key;
        });

        document.querySelectorAll(".lang-toggle").forEach((button) => {
            button.textContent = lang === "ar" ? "EN" : "عربي";
        });

        document.querySelectorAll(".showcase-filters button").forEach((button) => {
            button.textContent = t(button.dataset.filter === "all" ? "All" : button.dataset.filter);
        });
    };

    document.querySelectorAll(".lang-toggle").forEach((button) => {
        button.addEventListener("click", () => {
            applyLang(currentLang === "ar" ? "en" : "ar");
        });
    });

    const showcaseGrid = document.querySelector(".showcase-grid");
    if (showcaseGrid) {
        const filters = ["All", "Production", "Content Creation", "Digital Distribution", "Digital Media Management", "Event Management"];
        const bar = document.createElement("div");
        bar.className = "showcase-filters";
        filters.forEach((label, index) => {
            const button = document.createElement("button");
            button.type = "button";
            button.dataset.filter = index === 0 ? "all" : label;
            button.textContent = label;
            if (index === 0) button.classList.add("active");
            button.addEventListener("click", () => {
                bar.querySelectorAll("button").forEach((item) => item.classList.remove("active"));
                button.classList.add("active");
                const selected = button.dataset.filter;
                showcaseGrid.querySelectorAll(".showcase-item").forEach((item) => {
                    const english = item.dataset.tags || "";
                    const show = selected === "all" || english.toLowerCase().includes(selected.toLowerCase());
                    item.classList.toggle("is-hidden", !show);
                });
            });
            bar.appendChild(button);
        });
        showcaseGrid.before(bar);
        showcaseGrid.querySelectorAll(".showcase-item").forEach((item) => {
            const tag = item.querySelector(".showcase-tag");
            item.dataset.tags = tag ? tag.textContent.trim() : "";
        });

        const panel = document.createElement("div");
        panel.className = "project-panel";
        panel.hidden = true;
        panel.innerHTML = `
            <div class="project-panel-backdrop"></div>
            <div class="project-panel-card">
                <button type="button" class="project-panel-close">Close</button>
                <img alt="">
                <p></p>
                <h3></h3>
                <a class="btn btn-gold" target="_blank" rel="noopener noreferrer"></a>
            </div>
        `;
        document.body.appendChild(panel);
        const closePanel = () => { panel.hidden = true; };
        panel.querySelector(".project-panel-backdrop").addEventListener("click", closePanel);
        panel.querySelector(".project-panel-close").addEventListener("click", closePanel);
        document.addEventListener("keydown", (event) => {
            if (event.key === "Escape") closePanel();
        });

        showcaseGrid.querySelectorAll(".showcase-item").forEach((item) => {
            const media = item.querySelector(".showcase-media");
            if (!media) return;
            media.addEventListener("click", (event) => {
                if (event.target.closest(".watch-link")) return;
                const image = item.querySelector("img");
                const tag = item.querySelector(".showcase-tag");
                const title = item.querySelector("h3");
                const watch = item.querySelector(".watch-link");
                const tagNode = tag && tag.firstChild;
                const titleNode = title && title.firstChild;
                const englishTag = (tagNode && originalTextNodes.get(tagNode)) || (tag ? tag.textContent : "");
                const storedTitle = titleNode && originalTextNodes.get(titleNode);
                const englishTitle = (storedTitle && storedTitle.trim()) || (title ? title.textContent : "");
                panel.querySelector("img").src = image ? image.src : "";
                panel.querySelector("img").alt = englishTitle;
                panel.querySelector("p").textContent = t(englishTag.trim());
                panel.querySelector("h3").textContent = englishTitle;
                const link = panel.querySelector("a");
                link.href = watch ? watch.href : "#";
                link.textContent = t("Watch on YouTube");
                panel.querySelector(".project-panel-close").textContent = t("Close");
                panel.hidden = false;
            });
        });
    }

    applyLang(currentLang);
});
