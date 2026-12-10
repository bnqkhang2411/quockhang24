(() => {
  const LANG_STORAGE_KEY = "portfolio-lang";

  const TRANSLATIONS = {
    vi: {
      skip: "Chuyển đến nội dung chính",
      "nav.home": "TRANG CHỦ",
      "nav.about": "GIỚI THIỆU",
      "nav.projects": "DỰ ÁN",
      "nav.services": "CHUYÊN MÔN",
      "nav.contact": "LIÊN HỆ",
      "nav.cv": "XEM CV",
      "hero.badge1": "2+ năm thực hành Web",
      "hero.badge2": "10+ dự án cá nhân",
      "hero.greeting1": "Xin chào,",
      "hero.greeting2": "tôi là",
      "hero.bio":
        "Sinh viên Công nghệ Thông tin & Web Developer tại TP. Hồ Chí Minh. Yêu thích xây dựng giao diện gọn gàng, tốc độ cao, trải nghiệm mượt mà trên mọi thiết bị và mã nguồn dễ bảo trì.",
      "hero.ctaContact": "Liên hệ",
      "hero.ctaProjects": "Xem dự án",
      "hero.status": "Sẵn sàng thực tập & dự án mới",
      "hero.scroll": "CUỘN XUỐNG",
      "about.watermark": "GIỚI THIỆU",
      "about.cardRole": "Sinh viên CNTT & Web Developer",
      "about.stat1": "Dự án cá nhân",
      "about.stat2": "Năm tự học Web",
      "about.stat3": "Tinh thần cầu tiến",
      "about.title1": "GIỚI",
      "about.title2": "THIỆU.",
      "about.tagline":
        "Tập trung vào trải nghiệm người dùng, cấu trúc mã nguồn rõ ràng và khả năng bảo trì lâu dài.",
      "about.p1":
        "Mình thích biến những ý tưởng phức tạp thành sản phẩm web trực quan, mượt mà trên cả máy tính lẫn điện thoại. Trong quá trình học tập và làm dự án cá nhân, mình luôn ưu tiên giao diện sạch sẽ, khả năng truy cập và hiệu năng trình duyệt.",
      "about.p2":
        "Ngoài việc lập trình, mình thích tìm hiểu về thiết kế hệ thống, tối ưu tốc độ tải trang và chia sẻ kiến thức học tập cùng cộng đồng sinh viên IT.",
      "about.skill1": "HTML5/CSS3, TypeScript, React, Next.js & Tailwind CSS.",
      "about.skill2": "Node.js, Express, Python, thiết kế RESTful API & xác thực.",
      "about.skill3": "PostgreSQL, MongoDB, IndexedDB & lưu trữ dữ liệu cục bộ.",
      "about.skill4": "Figma, Git & GitHub, VS Code và làm việc nhóm hiệu quả.",
      "about.langTitle": "Ngôn ngữ",
      "about.langVi": "Tiếng Việt",
      "about.langViLevel": "Bản ngữ",
      "about.langEn": "Tiếng Anh",
      "about.langEnLevel": "Đọc tài liệu kỹ thuật & giao tiếp cơ bản",
      "journey.title": "Hành trình & Học vấn",
      "journey.j1Date": "2024 — Hiện tại",
      "journey.j1Title": "Cử nhân Công nghệ Thông tin",
      "journey.j1Place": "Trường Đại học (Cập nhật tên trường)",
      "journey.j1Desc":
        "Tập trung Phát triển Web, Cấu trúc dữ liệu & Giải thuật và Tương tác người - máy.",
      "journey.j2Date": "Hè 2026",
      "journey.j2Title": "Frontend Intern (Định hướng)",
      "journey.j2Place": "Doanh nghiệp / Nhóm dự án thực tế",
      "journey.j2Desc":
        "Xây dựng giao diện trang quản trị, tối ưu responsive mobile và viết component tái sử dụng.",
      "journey.j3Title": "Thành viên CLB Lập trình",
      "journey.j3Place": "CLB IT Sinh viên",
      "journey.j3Desc":
        "Cùng đồng đội tổ chức workshop HTML/CSS cơ bản và tham gia Hackathon cấp trường.",
      "projects.eyebrow": "// DỰ ÁN TIÊU BIỂU",
      "projects.title": "Sản phẩm đã thực hiện",
      "projects.viewDetail": "XEM CHI TIẾT",
      "projects.p1Cat": "WEB APP · 2026",
      "projects.p1Title": "TaskFlow — Quản lý công việc cá nhân",
      "projects.p2Cat": "UI / LANDING · 2026",
      "projects.p2Title": "Roast & Co. — Website tiệm cà phê đặc sản",
      "projects.p3Cat": "CÔNG CỤ HỌC TẬP · 2025",
      "projects.p3Title": "VocabDeck — Ôn tập từ vựng Flashcard",
      "projects.p1Desc":
        "Ứng dụng theo dõi việc cần làm theo phương pháp Kanban với kéo thả trực quan, bộ lọc trạng thái thông minh và lưu dữ liệu cục bộ không cần đăng nhập.",
      "projects.p2Desc":
        "Trang giới thiệu thương hiệu cà phê rang xay với bố cục tạp chí hiện đại, thực đơn lọc tương tác, đặt bàn nhanh và tối ưu điểm hiệu năng Lighthouse.",
      "projects.p3Desc":
        "Công cụ ôn tập từ vựng tiếng Anh theo phương pháp lặp lại ngắt quãng, hỗ trợ phát âm trực tiếp qua Web Speech API và thống kê tiến độ học mỗi ngày.",
      "filter.all": "Tất cả",
      "filter.webapp": "Web App",
      "filter.ui": "UI / Landing",
      "filter.tool": "Công cụ",
      "apps.title": "Thực hành kỹ thuật & Mini-Projects",
      "apps.a1Title": "Personal Portfolio & Design System",
      "apps.a1Desc":
        "Thiết kế và tối ưu portfolio cá nhân theo phong cách Dark Glassmorphism hiện đại, hỗ trợ song ngữ VI/EN và hiệu ứng cuộn mượt.",
      "apps.a2Title": "RESTful API & Authentication Boilerplate",
      "apps.a2Desc":
        "Xây dựng bộ API chuẩn REST với kiểm tra dữ liệu đầu vào, phân quyền JWT, quản lý CRUD và kết nối cơ sở dữ liệu có cấu trúc.",
      "apps.a3Title": "UI Component Kits & Landing Pages",
      "apps.a3Desc":
        "Thực hành chuyển đổi thiết kế từ Figma sang component tái sử dụng, tối ưu khả năng truy cập bàn phím (a11y) và bố cục đa màn hình.",
      "apps.a4Title": "Python Utilities & Automation Scripts",
      "apps.a4Desc":
        "Viết script hỗ trợ xử lý dữ liệu JSON/CSV, tự động hóa tác vụ học tập và rèn luyện tư duy giải thuật qua bài tập thực hành.",
      "apps.note":
        "* Một số dự án thực hành đang được hoàn thiện mã nguồn trên GitHub và sẽ sớm cập nhật đường dẫn demo trực tiếp.",
      "services.eyebrow": "// CHUYÊN MÔN",
      "services.title": "Tôi có thể giúp gì",
      "services.s1Title": "Giao diện Frontend hiện đại",
      "services.s1Desc":
        "Xây dựng website mượt mà bằng HTML5, CSS3, TypeScript, React và Next.js với bố cục sắc nét từ màn hình lớn đến điện thoại.",
      "services.s2Title": "Ứng dụng Web tương tác",
      "services.s2Desc":
        "Phát triển công cụ web app như quản lý công việc Kanban, bộ lọc dữ liệu trực quan, modal chi tiết và lưu trữ trạng thái cục bộ.",
      "services.s3Title": "Backend & Cơ sở dữ liệu",
      "services.s3Desc":
        "Thiết kế API RESTful với Node.js / Express hoặc Python, tích hợp xác thực người dùng và quản lý dữ liệu PostgreSQL, MongoDB.",
      "services.s4Title": "Tối ưu Hiệu năng & Chuẩn SEO",
      "services.s4Desc":
        "Cấu trúc HTML ngữ nghĩa, tối ưu tốc độ tải trang, hình ảnh, Open Graph và trải nghiệm điều hướng cho người dùng lẫn công cụ tìm kiếm.",
      "services.s5Title": "Chuyển đổi Figma sang Code",
      "services.s5Desc":
        "Hiện thực hóa bản thiết kế UI/UX từ Figma thành hệ thống component nhất quán, dễ tái sử dụng và giữ đúng khoảng cách, tỷ lệ.",
      "services.s6Title": "Phối hợp nhóm & Git Workflow",
      "services.s6Desc":
        "Quản lý phiên bản mạch lạc bằng Git & GitHub, chủ động nghiên cứu tài liệu kỹ thuật và sẵn sàng tiếp thu góp ý để hoàn thiện sản phẩm.",
      "contact.eyebrow": "// HỢP TÁC",
      "contact.title": "Liên hệ",
      "contact.subtitle": "Cùng trao đổi về dự án của bạn",
      "contact.intro":
        "Nếu bạn muốn trao đổi về cơ hội thực tập, dự án freelance hoặc cùng hợp tác làm sản phẩm web, đừng ngần ngại nhắn tin cho mình nhé.",
      "contact.copy": "Sao chép",
      "contact.copied": "Đã sao chép!",
      "contact.copyError": "Không thể tự sao chép",
      "contact.focusLabel": "ĐỊNH HƯỚNG",
      "contact.focusValue": "Frontend / Full-stack Web",
      "contact.locationLabel": "ĐỊA ĐIỂM",
      "contact.locationValue": "TP. Hồ Chí Minh",
      "contact.connectLabel": "KẾT NỐI VỚI TÔI",
      "form.nameLabel": "Họ và tên",
      "form.emailLabel": "Email của bạn",
      "form.msgLabel": "Nội dung tin nhắn",
      "form.namePlaceholder": "Ví dụ: Trần Văn An",
      "form.msgPlaceholder": "Nội dung bạn muốn trao đổi...",
      "form.submit": "Gửi tin nhắn",
      "form.error": "Vui lòng điền đầy đủ họ tên, email hợp lệ và nội dung tin nhắn.",
      "form.success":
        "Cảm ơn {name}! Đây là bản giao diện tĩnh — bạn có thể gắn Formspree hoặc EmailJS để nhận tin nhắn thật.",
      "footer.tagline": "SINH VIÊN CNTT · WEB DEVELOPER · FRONTEND & FULL-STACK",
      "footer.journey": "Hành trình",
      "footer.top": "Lên đầu trang",
      "modal.highlights": "Điểm nổi bật",
      "modal.tech": "Công nghệ sử dụng",
      "modal.demo": "Xem Demo",
      "modal.repo": "Mã nguồn GitHub",
      "cv.eyebrow": "HỒ SƠ NĂNG LỰC · 2026",
      "cv.summary":
        "Sinh viên Công nghệ Thông tin định hướng Frontend / Full-stack Web Developer tại TP. Hồ Chí Minh. Sẵn sàng cho cơ hội thực tập và dự án web thực tế.",
      "cv.skillsTitle": "Kỹ năng chính",
      "cv.eduTitle": "Học vấn & Hoạt động",
      "cv.edu1": "Cử nhân Công nghệ Thông tin (2024 — Hiện tại)",
      "cv.edu2": "Thành viên Câu lạc bộ Lập trình Sinh viên (2025) — Workshop HTML/CSS & Hackathon",
      "cv.edu3": "Thực hành hơn 10 dự án web cá nhân (TaskFlow, Roast & Co., VocabDeck)",
      "cv.contactBtn": "Liên hệ trao đổi",
      "cv.printBtn": "In / Lưu PDF"
    },
    en: {
      skip: "Skip to main content",
      "nav.home": "HOME",
      "nav.about": "ABOUT",
      "nav.projects": "PROJECTS",
      "nav.services": "EXPERTISE",
      "nav.contact": "CONTACT",
      "nav.cv": "RESUME",
      "hero.badge1": "2+ years Web practice",
      "hero.badge2": "10+ personal projects",
      "hero.greeting1": "Hello,",
      "hero.greeting2": "I am",
      "hero.bio":
        "IT Student & Web Developer based in Ho Chi Minh City. Focused on crafting clean, high-performance interfaces, seamless cross-device experiences, and maintainable code.",
      "hero.ctaContact": "Contact me",
      "hero.ctaProjects": "View projects",
      "hero.status": "Open to internships & new projects",
      "hero.scroll": "SCROLL DOWN",
      "about.watermark": "ABOUT ME",
      "about.cardRole": "IT Student & Web Developer",
      "about.stat1": "Personal projects",
      "about.stat2": "Years coding Web",
      "about.stat3": "Growth mindset",
      "about.title1": "ABOUT",
      "about.title2": "ME.",
      "about.tagline":
        "Focused on intuitive user experience, clear code architecture, and long-term maintainability.",
      "about.p1":
        "I enjoy turning complex ideas into visual, responsive web applications that feel effortless across both desktop and mobile screens. Throughout my studies and personal projects, I prioritize clean UI, accessibility, and browser performance.",
      "about.p2":
        "Beyond coding, I explore system design, page-load optimization, and sharing practical web knowledge with fellow IT students.",
      "about.skill1": "HTML5/CSS3, TypeScript, React, Next.js & Tailwind CSS.",
      "about.skill2": "Node.js, Express, Python, RESTful API design & authentication.",
      "about.skill3": "PostgreSQL, MongoDB, IndexedDB & client-side storage.",
      "about.skill4": "Figma, Git & GitHub, VS Code and collaborative workflows.",
      "about.langTitle": "Languages",
      "about.langVi": "Vietnamese",
      "about.langViLevel": "Native",
      "about.langEn": "English",
      "about.langEnLevel": "Technical reading & conversational fluency",
      "journey.title": "Education & Journey",
      "journey.j1Date": "2024 — Present",
      "journey.j1Title": "B.Sc. in Information Technology",
      "journey.j1Place": "University (Update your university name)",
      "journey.j1Desc":
        "Focusing on Web Development, Data Structures & Algorithms, and Human-Computer Interaction.",
      "journey.j2Date": "Summer 2026",
      "journey.j2Title": "Frontend Intern (Target Role)",
      "journey.j2Place": "Tech Company / Student Project Team",
      "journey.j2Desc":
        "Building dashboard interfaces, optimizing mobile responsiveness, and crafting reusable UI components.",
      "journey.j3Title": "Programming Club Member",
      "journey.j3Place": "Student IT Club",
      "journey.j3Desc":
        "Co-organized beginner HTML/CSS workshops and participated in campus Hackathons.",
      "projects.eyebrow": "// FEATURED WORK",
      "projects.title": "Selected Projects",
      "projects.viewDetail": "VIEW DETAILS",
      "projects.p1Cat": "WEB APP · 2026",
      "projects.p1Title": "TaskFlow — Personal Task Manager",
      "projects.p2Cat": "UI / LANDING · 2026",
      "projects.p2Title": "Roast & Co. — Specialty Coffee Website",
      "projects.p3Cat": "STUDY TOOL · 2025",
      "projects.p3Title": "VocabDeck — Flashcard Vocabulary Trainer",
      "projects.p1Desc":
        "Kanban-style task tracker featuring smooth drag-and-drop interactions, smart status filtering, and zero-login LocalStorage persistence.",
      "projects.p2Desc":
        "Specialty coffee brand landing site with an editorial grid layout, interactive menu filtering, table booking, and Lighthouse optimization.",
      "projects.p3Desc":
        "Spaced-repetition English flashcard tool with native Web Speech API pronunciation and daily study progress tracking.",
      "filter.all": "All",
      "filter.webapp": "Web App",
      "filter.ui": "UI / Landing",
      "filter.tool": "Tools",
      "apps.title": "Technical Practice & Mini-Projects",
      "apps.a1Title": "Personal Portfolio & Design System",
      "apps.a1Desc":
        "Designed and engineered a Dark Glassmorphism personal portfolio with bilingual VI/EN switching and smooth scroll interactions.",
      "apps.a2Title": "RESTful API & Authentication Boilerplate",
      "apps.a2Desc":
        "Built structured REST endpoints with input validation, JWT authentication, CRUD operations, and relational database integration.",
      "apps.a3Title": "UI Component Kits & Landing Pages",
      "apps.a3Desc":
        "Converted Figma concepts into reusable React/CSS components with keyboard accessibility and multi-viewport responsiveness.",
      "apps.a4Title": "Python Utilities & Automation Scripts",
      "apps.a4Desc":
        "Authored utility scripts for JSON/CSV processing, study workflow automation, and algorithmic problem solving.",
      "apps.note":
        "* Several practice repositories are being finalized on GitHub and will include live demo links soon.",
      "services.eyebrow": "// EXPERTISE",
      "services.title": "What I Can Build",
      "services.s1Title": "Modern Frontend Interfaces",
      "services.s1Desc":
        "Crafting crisp, responsive websites using HTML5, CSS3, TypeScript, React, and Next.js across desktop and mobile devices.",
      "services.s2Title": "Interactive Web Applications",
      "services.s2Desc":
        "Developing practical web apps such as Kanban boards, live data filtering, detail modals, and structured client-side state.",
      "services.s3Title": "Backend & Databases",
      "services.s3Desc":
        "Designing RESTful APIs with Node.js / Express or Python, implementing auth flows, and managing PostgreSQL or MongoDB schemas.",
      "services.s4Title": "Performance & Technical SEO",
      "services.s4Desc":
        "Semantic HTML markup, fast asset loading, Open Graph metadata, and accessible navigation for both users and search engines.",
      "services.s5Title": "Figma to Production Code",
      "services.s5Desc":
        "Translating UI/UX designs from Figma into consistent, reusable component systems with accurate spacing and typography.",
      "services.s6Title": "Team Collaboration & Git",
      "services.s6Desc":
        "Clean Git & GitHub version control, fast independent technical learning, and proactive communication within product teams.",
      "contact.eyebrow": "// COLLABORATION",
      "contact.title": "Contact",
      "contact.subtitle": "Let's talk about your project",
      "contact.intro":
        "Whether you're looking to discuss an internship opportunity, a freelance web project, or a product collaboration, feel free to send a message.",
      "contact.copy": "Copy",
      "contact.copied": "Copied!",
      "contact.copyError": "Cannot copy automatically",
      "contact.focusLabel": "FOCUS",
      "contact.focusValue": "Frontend / Full-stack Web",
      "contact.locationLabel": "LOCATION",
      "contact.locationValue": "Ho Chi Minh City",
      "contact.connectLabel": "CONNECT WITH ME",
      "form.nameLabel": "Full Name",
      "form.emailLabel": "Your Email",
      "form.msgLabel": "Message",
      "form.namePlaceholder": "e.g. Alex Tran",
      "form.msgPlaceholder": "Tell me about your project or opportunity...",
      "form.submit": "Send Message",
      "form.error": "Please enter your name, a valid email address, and a message.",
      "form.success":
        "Thank you, {name}! This is currently a static preview — connect Formspree or EmailJS to receive live submissions.",
      "footer.tagline": "IT STUDENT · WEB DEVELOPER · FRONTEND & FULL-STACK",
      "footer.journey": "Journey",
      "footer.top": "Back to top",
      "modal.highlights": "Key Highlights",
      "modal.tech": "Tech Stack",
      "modal.demo": "Live Demo",
      "modal.repo": "GitHub Source",
      "cv.eyebrow": "RESUME SUMMARY · 2026",
      "cv.summary":
        "Information Technology student focused on Frontend & Full-stack Web Development in Ho Chi Minh City. Open to internships and real-world web projects.",
      "cv.skillsTitle": "Core Skills",
      "cv.eduTitle": "Education & Activities",
      "cv.edu1": "B.Sc. in Information Technology (2024 — Present)",
      "cv.edu2": "Student Programming Club Member (2025) — HTML/CSS Workshops & Hackathon",
      "cv.edu3": "Built 10+ personal web projects (TaskFlow, Roast & Co., VocabDeck)",
      "cv.contactBtn": "Get in Touch",
      "cv.printBtn": "Print / Save PDF"
    }
  };

  const PROJECT_DETAILS_EN = {
    taskflow: {
      title: "TaskFlow — Personal Task Manager",
      category: "Web App",
      summary:
        "TaskFlow helps students and professionals break down daily tasks, prioritize key goals, and track progress visually on a Kanban board.",
      highlights: [
        "Smooth drag-and-drop cards across status columns",
        "Built-in Pomodoro focus timer",
        "Automatic client-side persistence via LocalStorage"
      ]
    },
    roast: {
      title: "Roast & Co. — Specialty Coffee Website",
      category: "UI / Landing",
      summary:
        "Warm editorial-style landing website showcasing signature roasts, interactive drink category filtering, and fast table reservation.",
      highlights: [
        "Seamless responsive grid from mobile to desktop",
        "Interactive drink menu filtering",
        "Optimized Lighthouse performance scores"
      ]
    },
    vocab: {
      title: "VocabDeck — Flashcard Vocabulary Trainer",
      category: "Study Tool",
      summary:
        "Lightweight vocabulary trainer for creating custom card decks, practicing native browser pronunciation, and spaced-repetition review.",
      highlights: [
        "Keyboard and touch-friendly card flipping",
        "Live pronunciation powered by Web Speech API",
        "JSON import/export with local IndexedDB storage"
      ]
    }
  };

  let currentLang = "vi";

  function t(key) {
    return (TRANSLATIONS[currentLang] && TRANSLATIONS[currentLang][key]) || TRANSLATIONS.vi[key] || key;
  }

  function applyLanguage(lang) {
    currentLang = lang === "en" ? "en" : "vi";
    document.documentElement.setAttribute("lang", currentLang);

    try {
      localStorage.setItem(LANG_STORAGE_KEY, currentLang);
    } catch {
      // Ignore storage errors
    }

    document.querySelectorAll("[data-i18n]").forEach((el) => {
      const key = el.dataset.i18n;
      if (key && TRANSLATIONS[currentLang][key]) {
        el.textContent = TRANSLATIONS[currentLang][key];
      }
    });

    const nameInput = document.getElementById("sender-name");
    const msgInput = document.getElementById("sender-message");
    if (nameInput) nameInput.placeholder = t("form.namePlaceholder");
    if (msgInput) msgInput.placeholder = t("form.msgPlaceholder");

    document.querySelectorAll(".lang-btn").forEach((btn) => {
      const active = btn.dataset.lang === currentLang;
      btn.classList.toggle("active", active);
      btn.setAttribute("aria-pressed", String(active));
    });

    updateNavIndicator();
  }

  function initLanguageSwitch() {
    let saved = "vi";
    try {
      const stored = localStorage.getItem(LANG_STORAGE_KEY);
      if (stored === "en" || stored === "vi") saved = stored;
    } catch {
      // Ignore storage errors
    }

    applyLanguage(saved);

    document.querySelectorAll(".lang-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        applyLanguage(btn.dataset.lang || "vi");
      });
    });
  }

  function updateNavIndicator(targetPill) {
    const nav = document.querySelector(".nav-pills");
    const indicator = document.getElementById("nav-indicator");
    const activePill = targetPill || document.querySelector(".nav-pill.active");
    if (!nav || !indicator || !activePill || nav.offsetParent === null) return;

    const navRect = nav.getBoundingClientRect();
    const pillRect = activePill.getBoundingClientRect();
    indicator.style.width = `${pillRect.width}px`;
    indicator.style.transform = `translateX(${pillRect.left - navRect.left - 4}px)`;
    indicator.style.opacity = "1";
  }

  function initHeaderAndNav() {
    const header = document.querySelector(".site-header");
    const navPills = Array.from(document.querySelectorAll(".nav-pill"));
    const sections = navPills
      .map((pill) => document.getElementById(pill.dataset.section || ""))
      .filter(Boolean);

    const setActivePill = (sectionId) => {
      navPills.forEach((pill) => {
        pill.classList.toggle("active", pill.dataset.section === sectionId);
      });
      updateNavIndicator();
    };

    navPills.forEach((pill) => {
      pill.addEventListener("mouseenter", () => updateNavIndicator(pill));
      pill.addEventListener("mouseleave", () => updateNavIndicator());
      pill.addEventListener("click", () => setActivePill(pill.dataset.section));
    });

    const onScroll = () => {
      if (header) {
        header.classList.toggle("is-scrolled", window.scrollY > 24);
      }

      const scrollMark = window.scrollY + window.innerHeight * 0.35;
      let currentId = sections[0]?.id || "hero";
      for (const section of sections) {
        if (section.offsetTop <= scrollMark) {
          currentId = section.id;
        }
      }
      setActivePill(currentId);
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", () => updateNavIndicator());
    onScroll();
  }

  function initMobileDrawer() {
    const toggleBtn = document.getElementById("mobile-menu-toggle");
    const drawer = document.getElementById("mobile-drawer");
    if (!toggleBtn || !drawer) return;

    const setOpen = (open) => {
      drawer.hidden = !open;
      toggleBtn.setAttribute("aria-expanded", String(open));
    };

    toggleBtn.addEventListener("click", () => {
      const isOpen = toggleBtn.getAttribute("aria-expanded") === "true";
      setOpen(!isOpen);
    });

    drawer.querySelectorAll("a, .mobile-resume-btn").forEach((el) => {
      el.addEventListener("click", () => setOpen(false));
    });

    // Automatically close mobile drawer when resizing back to desktop
    const desktopQuery = window.matchMedia("(min-width: 961px)");
    const handleViewportChange = (e) => {
      if (e.matches) setOpen(false);
    };
    if (desktopQuery.addEventListener) {
      desktopQuery.addEventListener("change", handleViewportChange);
    } else {
      window.addEventListener("resize", () => {
        if (window.innerWidth > 960) setOpen(false);
      });
    }
  }

  function initStickyDeckAndParallax() {
    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReduced) return;

    const pstItems = Array.from(document.querySelectorAll(".pst-item"));
    const parallaxNodes = Array.from(document.querySelectorAll(".parallax-text"));

    let ticking = false;
    const updateEffects = () => {
      ticking = false;

      if (window.innerWidth > 768) {
        const visibleItems = pstItems.filter((item) => !item.classList.contains("is-hidden"));
        visibleItems.forEach((item, idx) => {
          const card = item.querySelector(".pst-card");
          if (!card) return;
          const nextItem = visibleItems[idx + 1];
          if (!nextItem) {
            card.style.setProperty("--d", "0");
            return;
          }
          const rect = item.getBoundingClientRect();
          const nextRect = nextItem.getBoundingClientRect();
          const overlap = Math.max(0, Math.min(1, (rect.bottom - nextRect.top) / Math.max(rect.height, 1)));
          card.style.setProperty("--d", overlap.toFixed(3));
        });
      }

      parallaxNodes.forEach((el) => {
        const speed = Number(el.dataset.speed || 0.06);
        const parent = el.parentElement;
        if (!parent) return;
        const rect = parent.getBoundingClientRect();
        const offset = rect.top * speed;
        el.style.transform = `translate3d(-50%, ${offset.toFixed(1)}px, 0)`;
      });
    };

    window.addEventListener(
      "scroll",
      () => {
        if (!ticking) {
          ticking = true;
          window.requestAnimationFrame(updateEffects);
        }
      },
      { passive: true }
    );
    updateEffects();
  }

  function initProjectFilters() {
    const filterButtons = document.querySelectorAll(".filter-btn");
    const projectItems = document.querySelectorAll(".pst-item");
    if (!filterButtons.length || !projectItems.length) return;

    filterButtons.forEach((btn) => {
      btn.addEventListener("click", () => {
        const selected = btn.dataset.filter || "all";

        filterButtons.forEach((b) => {
          const active = b === btn;
          b.classList.toggle("active", active);
          b.setAttribute("aria-selected", String(active));
        });

        projectItems.forEach((item) => {
          const match = selected === "all" || item.dataset.category === selected;
          item.classList.toggle("is-hidden", !match);
          const card = item.querySelector(".pst-card");
          if (card) card.style.setProperty("--d", "0");
        });
      });
    });
  }

  function setupModal({ backdropId, closeBtnId, openTriggerSelector, onOpen }) {
    const backdrop = document.getElementById(backdropId);
    const closeBtn = document.getElementById(closeBtnId);
    if (!backdrop || !closeBtn) return null;

    let lastTrigger = null;

    const close = () => {
      backdrop.hidden = true;
      document.body.style.overflow = "";
      if (lastTrigger instanceof HTMLElement) {
        lastTrigger.focus();
      }
    };

    const open = (trigger) => {
      lastTrigger = trigger || null;
      if (onOpen) onOpen(trigger);
      backdrop.hidden = false;
      document.body.style.overflow = "hidden";
      closeBtn.focus();
    };

    if (openTriggerSelector) {
      document.querySelectorAll(openTriggerSelector).forEach((trigger) => {
        trigger.addEventListener("click", () => open(trigger));
      });
    }

    closeBtn.addEventListener("click", close);
    backdrop.addEventListener("click", (event) => {
      if (event.target === backdrop) close();
    });

    document.addEventListener("keydown", (event) => {
      if (event.key === "Escape" && !backdrop.hidden) {
        close();
      }
    });

    return { open, close };
  }

  function initModals() {
    const modalMeta = document.getElementById("modal-meta");
    const modalTitle = document.getElementById("modal-title");
    const modalSummary = document.getElementById("modal-summary");
    const modalHighlights = document.getElementById("modal-highlights");
    const modalTech = document.getElementById("modal-tech");
    const modalDemo = document.getElementById("modal-demo");
    const modalRepo = document.getElementById("modal-repo");

    const configureLink = (anchor, href) => {
      if (!anchor) return;
      const hasUrl = Boolean(href && href !== "#");
      anchor.href = hasUrl ? href : "#";
      anchor.style.display = hasUrl ? "inline-flex" : "none";
    };

    setupModal({
      backdropId: "project-modal",
      closeBtnId: "modal-close",
      openTriggerSelector: ".open-modal-btn",
      onOpen: (btn) => {
        if (!btn) return;
        const { projectId, title, category, year, tech, summary, highlights, demo, repo } = btn.dataset;
        const en = currentLang === "en" && projectId ? PROJECT_DETAILS_EN[projectId] : null;
        if (modalMeta) modalMeta.textContent = `${(en && en.category) || category || "Project"} • ${year || ""}`;
        if (modalTitle) modalTitle.textContent = (en && en.title) || title || "";
        if (modalSummary) modalSummary.textContent = (en && en.summary) || summary || "";
        if (modalTech) modalTech.textContent = tech || "";

        if (modalHighlights) {
          modalHighlights.innerHTML = "";
          const list = en ? en.highlights : (highlights || "").split("|").filter(Boolean);
          list.forEach((item) => {
            const li = document.createElement("li");
            li.textContent = item;
            modalHighlights.appendChild(li);
          });
        }

        configureLink(modalDemo, demo);
        configureLink(modalRepo, repo);
      }
    });

    const resumeModal = setupModal({
      backdropId: "resume-modal",
      closeBtnId: "resume-modal-close",
      openTriggerSelector: "#open-resume-btn, #open-resume-mobile-btn"
    });

    const resumeContactLink = document.getElementById("resume-contact-link");
    const resumePrintBtn = document.getElementById("resume-print-btn");
    if (resumeContactLink && resumeModal) {
      resumeContactLink.addEventListener("click", () => resumeModal.close());
    }
    if (resumePrintBtn) {
      resumePrintBtn.addEventListener("click", () => window.print());
    }
  }

  function initCopyEmail() {
    const copyBtn = document.getElementById("copy-email-btn");
    const emailEl = document.getElementById("email-value");
    if (!copyBtn || !emailEl) return;

    copyBtn.addEventListener("click", async () => {
      const email = emailEl.textContent.trim();
      try {
        await navigator.clipboard.writeText(email);
        copyBtn.textContent = t("contact.copied");
      } catch {
        copyBtn.textContent = t("contact.copyError");
      }

      window.setTimeout(() => {
        copyBtn.textContent = t("contact.copy");
      }, 2000);
    });
  }

  function initContactForm() {
    const form = document.getElementById("contact-form");
    const feedback = document.getElementById("form-feedback");
    if (!form || !feedback) return;

    form.addEventListener("submit", (event) => {
      event.preventDefault();

      const name = form.elements.name.value.trim();
      const email = form.elements.email.value.trim();
      const message = form.elements.message.value.trim();
      const emailValid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);

      feedback.classList.remove("is-success", "is-error");

      if (!name || !emailValid || !message) {
        feedback.textContent = t("form.error");
        feedback.classList.add("is-error");
        return;
      }

      feedback.textContent = t("form.success").replace("{name}", name);
      feedback.classList.add("is-success");
      form.reset();
    });
  }

  function initFooterYear() {
    const yearEl = document.getElementById("current-year");
    if (yearEl) {
      yearEl.textContent = String(new Date().getFullYear());
    }
  }

  document.addEventListener("DOMContentLoaded", () => {
    initLanguageSwitch();
    initHeaderAndNav();
    initMobileDrawer();
    initStickyDeckAndParallax();
    initProjectFilters();
    initModals();
    initCopyEmail();
    initContactForm();
    initFooterYear();
  });
})();
