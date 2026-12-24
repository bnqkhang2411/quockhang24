(() => {
  const LANG_STORAGE_KEY = "portfolio-lang";
  const PLANNER_STORAGE_KEY = "quockhang-planner-tasks-v1";
  const FOCUS_STORAGE_KEY = "quockhang-planner-focus-v1";
  const READER_STORAGE_KEY = "quockhang-reader-text-v1";

  const TRANSLATIONS = {
    vi: {
      skip: "Chuyển đến nội dung chính",
      "nav.home": "TRANG CHỦ",
      "nav.planner": "LỊCH BIỂU",
      "nav.reader": "ĐỌC TIẾNG ANH",
      "nav.about": "GIỚI THIỆU",
      "nav.projects": "DỰ ÁN",
      "nav.services": "CHUYÊN MÔN",
      "nav.contact": "LIÊN HỆ",
      "nav.cv": "XEM CV",
      "hero.badge1": "2+ năm thực hành Web",
      "hero.badge2": "Không gian cá nhân & Công cụ",
      "hero.greeting1": "Xin chào,",
      "hero.greeting2": "tôi là",
      "hero.bio":
        "Sinh viên Công nghệ Thông tin & Web Developer tại TP. Hồ Chí Minh. Yêu thích xây dựng giao diện nổi bật, tốc độ cao, quản lý lịch biểu cá nhân và công cụ luyện nghe Tiếng Anh thông minh.",
      "hero.ctaPlanner": "Lịch biểu tuần & tháng",
      "hero.ctaReader": "Đọc Tiếng Anh",
      "hero.ctaProjects": "Xem dự án",
      "hero.scroll": "CUỘN XUỐNG",
      "planner.eyebrow": "// KHÔNG GIAN CÁ NHÂN HÓA",
      "planner.title": "Lịch biểu Tuần & Tháng tới",
      "planner.subtitle":
        "Ghi chú, sắp xếp và theo dõi toàn bộ kế hoạch học tập, dự án và công việc cá nhân trong những tuần tới và tháng tới. Dữ liệu tự động lưu trên trình duyệt của bạn.",
      "planner.focusBadge": "MỤC TIÊU CÁ NHÂN",
      "planner.editFocus": "Đổi mục tiêu",
      "planner.statTotal": "Tổng kế hoạch",
      "planner.statWeeks": "Các tuần tới",
      "planner.statMonths": "Các tháng tới",
      "planner.statDone": "Đã hoàn thành",
      "planner.formTitle": "Thêm lịch biểu mới",
      "planner.editFormTitle": "Chỉnh sửa lịch biểu",
      "planner.autoSaved": "Tự động lưu",
      "planner.labelTitle": "Việc cần làm / Sự kiện *",
      "planner.titlePlaceholder": "Ví dụ: Nộp báo cáo đồ án Web, Ôn tập từ vựng...",
      "planner.labelQuick": "Chọn nhanh mốc thời gian",
      "planner.presetToday": "Hôm nay",
      "planner.presetThisWeek": "Cuối tuần này",
      "planner.presetNextWeek": "Tuần tới",
      "planner.presetNextMonth": "Tháng tới",
      "planner.preset3Months": "3 tháng tới",
      "planner.labelHorizon": "Giai đoạn",
      "planner.hThisWeek": "Tuần này",
      "planner.hWeeks": "Các tuần tới",
      "planner.hNextMonth": "Tháng tới",
      "planner.hMonths": "Các tháng tới",
      "planner.labelPriority": "Mức độ ưu tiên",
      "planner.pHigh": "Cao (Quan trọng)",
      "planner.pMedium": "Trung bình",
      "planner.pLow": "Thấp",
      "planner.labelDate": "Ngày dự kiến *",
      "planner.labelTime": "Giờ (tuỳ chọn)",
      "planner.labelCategory": "Danh mục",
      "planner.catStudy": "Học tập",
      "planner.catProject": "Dự án / Code",
      "planner.catEnglish": "Tiếng Anh",
      "planner.catWork": "Công việc",
      "planner.catPersonal": "Cá nhân",
      "planner.labelNotes": "Ghi chú chi tiết",
      "planner.notesPlaceholder": "Link tài liệu, địa điểm, hoặc ghi chú nhắc nhở...",
      "planner.addBtn": "+ Lưu vào lịch biểu",
      "planner.updateBtn": "Cập nhật lịch biểu",
      "planner.cancelEdit": "Hủy sửa",
      "planner.fAll": "Tất cả",
      "planner.fWeeks": "Tuần tới",
      "planner.fMonths": "Tháng tới",
      "planner.fHigh": "Ưu tiên cao",
      "planner.fDone": "Đã xong",
      "planner.searchPlaceholder": "Tìm nhanh kế hoạch...",
      "planner.allMonths": "Mọi tháng",
      "planner.export": "Xuất JSON",
      "planner.import": "Nhập JSON",
      "planner.clearDone": "Xóa việc đã xong",
      "planner.errRequired": "Vui lòng nhập tên việc cần làm và chọn ngày dự kiến.",
      "planner.savedMsg": "Đã lưu lịch biểu mới.",
      "planner.updatedMsg": "Đã cập nhật lịch biểu.",
      "planner.importedMsg": "Đã nhập dữ liệu lịch biểu thành công.",
      "planner.importErr": "Tệp JSON không hợp lệ.",
      "planner.empty": "Chưa có lịch biểu nào khớp bộ lọc. Hãy thêm kế hoạch mới ở khung bên cạnh!",
      "planner.focusPrompt": "Nhập mục tiêu cá nhân nổi bật của bạn:",
      "reader.eyebrow": "// STUDIO LUYỆN NGHE & PHÁT ÂM",
      "reader.title": "Đọc Văn Bản Tiếng Anh",
      "reader.subtitle":
        "Nhập hoặc dán bất kỳ đoạn văn, bài báo hay tài liệu tiếng Anh dài bao nhiêu cũng được — hệ thống tự chia câu thông minh để đọc liên tục không bị ngắt và không giới hạn số từ.",
      "reader.unlimitedBadge": "KHÔNG GIỚI HẠN SỐ TỪ · UNLIMITED WORDS",
      "reader.wordsLabel": "Số từ:",
      "reader.charsLabel": "Ký tự:",
      "reader.chunksLabel": "Đoạn đọc:",
      "reader.estLabel": "Thời lượng:",
      "reader.loadSample": "Tải đoạn mẫu",
      "reader.pasteBtn": "Dán văn bản",
      "reader.clearBtn": "Xóa trắng",
      "reader.inputLabel": "Nhập văn bản tiếng Anh không giới hạn số từ",
      "reader.placeholder":
        "Nhập hoặc dán bất kỳ văn bản tiếng Anh nào vào đây — bài luận, tin tức, tài liệu chuyên ngành, truyện ngắn... Không giới hạn số từ!",
      "reader.voiceLabel": "Giọng đọc Tiếng Anh (Voice)",
      "reader.rateLabel": "Tốc độ đọc",
      "reader.pitchLabel": "Cao độ giọng (Pitch)",
      "reader.playBtn": "Đọc ngay",
      "reader.playRestartBtn": "Đọc lại từ đầu",
      "reader.pauseBtn": "Tạm dừng",
      "reader.resumeBtn": "Tiếp tục",
      "reader.prevBtn": "Câu trước",
      "reader.nextBtn": "Câu tiếp",
      "reader.stopBtn": "Dừng hẳn",
      "reader.statusReady": "Sẵn sàng đọc",
      "reader.statusSpeaking": "Đang đọc câu {cur} / {tot}",
      "reader.statusPaused": "Đang tạm dừng ở câu {cur} / {tot}",
      "reader.statusDone": "Đã đọc xong toàn bộ văn bản!",
      "reader.statusEmpty": "Hãy nhập văn bản tiếng Anh trước khi bấm đọc.",
      "reader.statusUnsupported": "Trình duyệt hiện tại không hỗ trợ Web Speech API.",
      "reader.stageLabel": "NỘI DUNG ĐANG ĐỌC TRỰC TIẾP",
      "reader.stageIdle": "Nhập hoặc dán đoạn văn tiếng Anh ở trên và bấm \"Đọc ngay\" để nghe phát âm rõ ràng từng câu.",
      "reader.pasteDenied": "Trình duyệt không cho đọc clipboard tự động — hãy bấm Ctrl+V vào ô văn bản.",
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
      "footer.tagline": "SINH VIÊN CNTT · WEB DEVELOPER · WORKSPACE CÁ NHÂN",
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
      "nav.planner": "PLANNER",
      "nav.reader": "EN READER",
      "nav.about": "ABOUT",
      "nav.projects": "PROJECTS",
      "nav.services": "EXPERTISE",
      "nav.contact": "CONTACT",
      "nav.cv": "RESUME",
      "hero.badge1": "2+ years Web practice",
      "hero.badge2": "Personal Workspace & Tools",
      "hero.greeting1": "Hello,",
      "hero.greeting2": "I am",
      "hero.bio":
        "IT Student & Web Developer based in Ho Chi Minh City. Focused on crafting vibrant, high-contrast interfaces, personal weekly/monthly planning tools, and smart English reading aids.",
      "hero.ctaPlanner": "Weekly & Monthly Planner",
      "hero.ctaReader": "English Voice Reader",
      "hero.ctaProjects": "View projects",
      "hero.scroll": "SCROLL DOWN",
      "planner.eyebrow": "// PERSONALIZED WORKSPACE",
      "planner.title": "Upcoming Weeks & Months Planner",
      "planner.subtitle":
        "Capture, organize, and track your study goals, web projects, and personal schedule across upcoming weeks and months. Automatically saved in your browser.",
      "planner.focusBadge": "PERSONAL GOAL",
      "planner.editFocus": "Edit goal",
      "planner.statTotal": "Total Plans",
      "planner.statWeeks": "Upcoming Weeks",
      "planner.statMonths": "Upcoming Months",
      "planner.statDone": "Completed",
      "planner.formTitle": "Add New Schedule",
      "planner.editFormTitle": "Edit Schedule",
      "planner.autoSaved": "Auto-saved",
      "planner.labelTitle": "Task / Event *",
      "planner.titlePlaceholder": "e.g. Submit Web Project, Practice English listening...",
      "planner.labelQuick": "Quick timeframe presets",
      "planner.presetToday": "Today",
      "planner.presetThisWeek": "This weekend",
      "planner.presetNextWeek": "Next week",
      "planner.presetNextMonth": "Next month",
      "planner.preset3Months": "In 3 months",
      "planner.labelHorizon": "Timeframe",
      "planner.hThisWeek": "This week",
      "planner.hWeeks": "Upcoming weeks",
      "planner.hNextMonth": "Next month",
      "planner.hMonths": "Upcoming months",
      "planner.labelPriority": "Priority",
      "planner.pHigh": "High (Important)",
      "planner.pMedium": "Medium",
      "planner.pLow": "Low",
      "planner.labelDate": "Target Date *",
      "planner.labelTime": "Time (optional)",
      "planner.labelCategory": "Category",
      "planner.catStudy": "Study",
      "planner.catProject": "Projects / Code",
      "planner.catEnglish": "English",
      "planner.catWork": "Work",
      "planner.catPersonal": "Personal",
      "planner.labelNotes": "Notes",
      "planner.notesPlaceholder": "Links, location, or reminders...",
      "planner.addBtn": "+ Save to Planner",
      "planner.updateBtn": "Update Schedule",
      "planner.cancelEdit": "Cancel edit",
      "planner.fAll": "All",
      "planner.fWeeks": "Next weeks",
      "planner.fMonths": "Next months",
      "planner.fHigh": "High priority",
      "planner.fDone": "Done",
      "planner.searchPlaceholder": "Search schedules...",
      "planner.allMonths": "All months",
      "planner.export": "Export JSON",
      "planner.import": "Import JSON",
      "planner.clearDone": "Clear completed",
      "planner.errRequired": "Please enter a task title and target date.",
      "planner.savedMsg": "Schedule item saved.",
      "planner.updatedMsg": "Schedule item updated.",
      "planner.importedMsg": "Imported schedule data successfully.",
      "planner.importErr": "Invalid JSON file.",
      "planner.empty": "No schedule items match this filter yet. Add a plan on the left!",
      "planner.focusPrompt": "Enter your current personal goal:",
      "reader.eyebrow": "// LISTENING & PRONUNCIATION STUDIO",
      "reader.title": "English Text-to-Speech Reader",
      "reader.subtitle":
        "Type or paste English articles, essays, or study notes of any length — smart sentence chunking keeps speech flowing smoothly with zero word limits.",
      "reader.unlimitedBadge": "NO WORD LIMIT · UNLIMITED WORDS",
      "reader.wordsLabel": "Words:",
      "reader.charsLabel": "Chars:",
      "reader.chunksLabel": "Chunks:",
      "reader.estLabel": "Est. Time:",
      "reader.loadSample": "Load sample",
      "reader.pasteBtn": "Paste text",
      "reader.clearBtn": "Clear all",
      "reader.inputLabel": "Enter unlimited English text",
      "reader.placeholder":
        "Paste or type any English text here — articles, essays, books, study notes... There is NO word limit!",
      "reader.voiceLabel": "English Voice",
      "reader.rateLabel": "Reading Speed",
      "reader.pitchLabel": "Voice Pitch",
      "reader.playBtn": "Read Now",
      "reader.playRestartBtn": "Restart",
      "reader.pauseBtn": "Pause",
      "reader.resumeBtn": "Resume",
      "reader.prevBtn": "Prev",
      "reader.nextBtn": "Next",
      "reader.stopBtn": "Stop",
      "reader.statusReady": "Ready to read",
      "reader.statusSpeaking": "Reading chunk {cur} / {tot}",
      "reader.statusPaused": "Paused at chunk {cur} / {tot}",
      "reader.statusDone": "Finished reading all text!",
      "reader.statusEmpty": "Please enter some English text first.",
      "reader.statusUnsupported": "This browser does not support the Web Speech API.",
      "reader.stageLabel": "LIVE READING STAGE",
      "reader.stageIdle": "Enter or paste English text above and click \"Read Now\" to listen sentence by sentence.",
      "reader.pasteDenied": "Clipboard permission denied — press Ctrl+V directly inside the text box.",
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
      "footer.tagline": "IT STUDENT · WEB DEVELOPER · PERSONAL WORKSPACE",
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
  let onLanguageChangedCallbacks = [];

  function t(key) {
    return (TRANSLATIONS[currentLang] && TRANSLATIONS[currentLang][key]) || TRANSLATIONS.vi[key] || key;
  }

  function formatDateYMD(dateObj) {
    const y = dateObj.getFullYear();
    const m = String(dateObj.getMonth() + 1).padStart(2, "0");
    const d = String(dateObj.getDate()).padStart(2, "0");
    return `${y}-${m}-${d}`;
  }

  function addDays(base, days) {
    const next = new Date(base.getFullYear(), base.getMonth(), base.getDate() + days);
    return next;
  }

  function addMonths(base, months) {
    const next = new Date(base.getFullYear(), base.getMonth() + months, base.getDate());
    return next;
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

    const placeholderMap = [
      ["sender-name", "form.namePlaceholder"],
      ["sender-message", "form.msgPlaceholder"],
      ["task-title", "planner.titlePlaceholder"],
      ["task-notes", "planner.notesPlaceholder"],
      ["planner-search", "planner.searchPlaceholder"],
      ["reader-input", "reader.placeholder"]
    ];
    placeholderMap.forEach(([id, key]) => {
      const el = document.getElementById(id);
      if (el) el.placeholder = t(key);
    });

    document.querySelectorAll(".lang-btn").forEach((btn) => {
      const active = btn.dataset.lang === currentLang;
      btn.classList.toggle("active", active);
      btn.setAttribute("aria-pressed", String(active));
    });

    updateNavIndicator();
    onLanguageChangedCallbacks.forEach((cb) => cb());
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

    indicator.style.width = `${activePill.offsetWidth}px`;
    indicator.style.transform = `translateX(${activePill.offsetLeft}px)`;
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
    if (document.fonts && document.fonts.ready) {
      document.fonts.ready.then(() => updateNavIndicator());
    }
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

    const desktopQuery = window.matchMedia("(min-width: 1141px)");
    const handleViewportChange = (e) => {
      if (e.matches) setOpen(false);
    };
    if (desktopQuery.addEventListener) {
      desktopQuery.addEventListener("change", handleViewportChange);
    } else {
      window.addEventListener("resize", () => {
        if (window.innerWidth > 1140) setOpen(false);
      });
    }
  }

  /* =========================================================
     PERSONAL SCHEDULE PLANNER (TUẦN TỚI & THÁNG TỚI)
  ========================================================= */
  function initSchedulePlanner() {
    const form = document.getElementById("planner-form");
    const titleInput = document.getElementById("task-title");
    const horizonSelect = document.getElementById("task-horizon");
    const prioritySelect = document.getElementById("task-priority");
    const dateInput = document.getElementById("task-date");
    const timeInput = document.getElementById("task-time");
    const categorySelect = document.getElementById("task-category");
    const notesInput = document.getElementById("task-notes");
    const submitBtn = document.getElementById("planner-submit-btn");
    const cancelEditBtn = document.getElementById("planner-cancel-edit");
    const formHeading = document.getElementById("planner-form-heading");
    const feedback = document.getElementById("planner-feedback");
    const listEl = document.getElementById("planner-list");
    const searchInput = document.getElementById("planner-search");
    const monthFilter = document.getElementById("planner-month-filter");
    const filterButtons = Array.from(document.querySelectorAll(".p-filter-btn"));
    const presetButtons = Array.from(document.querySelectorAll(".quick-chip"));

    const statTotal = document.getElementById("stat-total-tasks");
    const statWeek = document.getElementById("stat-week-tasks");
    const statMonth = document.getElementById("stat-month-tasks");
    const statDone = document.getElementById("stat-done-tasks");
    const progressFill = document.getElementById("planner-progress-fill");
    const todayLabel = document.getElementById("planner-today-label");

    const focusTextEl = document.getElementById("planner-focus-text");
    const editFocusBtn = document.getElementById("edit-focus-btn");
    const exportBtn = document.getElementById("planner-export-btn");
    const importInput = document.getElementById("planner-import-input");
    const clearDoneBtn = document.getElementById("planner-clear-done");

    if (!form || !listEl || !dateInput) return;

    let editingId = null;
    let activeFilter = "all";

    const createStarterTasks = () => {
      const now = new Date();
      return [
        {
          id: "seed-1",
          title: "Luyện nghe & đọc 2 bài tiếng Anh chuyên ngành CNTT",
          horizon: "upcoming-weeks",
          priority: "high",
          date: formatDateYMD(addDays(now, 3)),
          time: "20:00",
          category: "english",
          notes: "Dùng công cụ Đọc Tiếng Anh ngay bên dưới để nghe phát âm chậm rồi tăng tốc.",
          done: false,
          createdAt: Date.now()
        },
        {
          id: "seed-2",
          title: "Hoàn thiện tính năng & giao diện dự án Portfolio cá nhân",
          horizon: "upcoming-weeks",
          priority: "medium",
          date: formatDateYMD(addDays(now, 7)),
          time: "14:00",
          category: "project",
          notes: "Kiểm tra responsive trên điện thoại và cập nhật liên kết GitHub.",
          done: false,
          createdAt: Date.now() + 1
        },
        {
          id: "seed-3",
          title: "Tổng hợp CV & chuẩn bị hồ sơ thực tập tháng tới",
          horizon: "next-month",
          priority: "high",
          date: formatDateYMD(addMonths(now, 1)),
          time: "09:00",
          category: "work",
          notes: "Cập nhật thêm các mini-project React/Node.js mới nhất.",
          done: false,
          createdAt: Date.now() + 2
        }
      ];
    };

    const loadTasks = () => {
      try {
        const raw = localStorage.getItem(PLANNER_STORAGE_KEY);
        if (raw === null) {
          const seeded = createStarterTasks();
          localStorage.setItem(PLANNER_STORAGE_KEY, JSON.stringify(seeded));
          return seeded;
        }
        const parsed = JSON.parse(raw);
        return Array.isArray(parsed) ? parsed : [];
      } catch {
        return [];
      }
    };

    let tasks = loadTasks();

    const saveTasks = () => {
      try {
        localStorage.setItem(PLANNER_STORAGE_KEY, JSON.stringify(tasks));
      } catch {
        // Ignore storage errors
      }
    };

    const loadFocus = () => {
      try {
        const saved = localStorage.getItem(FOCUS_STORAGE_KEY);
        if (saved && focusTextEl) focusTextEl.textContent = saved;
      } catch {
        // Ignore storage errors
      }
    };

    const setFeedback = (msg, isError = false) => {
      if (!feedback) return;
      feedback.textContent = msg;
      feedback.classList.remove("is-success", "is-error");
      if (msg) feedback.classList.add(isError ? "is-error" : "is-success");
    };

    const updateTodayHeader = () => {
      if (!todayLabel) return;
      const now = new Date();
      try {
        todayLabel.textContent = now.toLocaleDateString(currentLang === "en" ? "en-GB" : "vi-VN", {
          weekday: "short",
          day: "2-digit",
          month: "2-digit",
          year: "numeric"
        });
      } catch {
        todayLabel.textContent = formatDateYMD(now);
      }
    };

    const resetFormMode = () => {
      editingId = null;
      form.reset();
      dateInput.value = formatDateYMD(addDays(new Date(), 3));
      horizonSelect.value = "upcoming-weeks";
      prioritySelect.value = "medium";
      presetButtons.forEach((b) => b.classList.remove("active"));
      if (formHeading) formHeading.textContent = t("planner.formTitle");
      if (submitBtn) submitBtn.textContent = t("planner.addBtn");
      if (cancelEditBtn) cancelEditBtn.hidden = true;
    };

    const getHorizonLabel = (h) => {
      const map = {
        "this-week": t("planner.hThisWeek"),
        "upcoming-weeks": t("planner.hWeeks"),
        "next-month": t("planner.hNextMonth"),
        "upcoming-months": t("planner.hMonths")
      };
      return map[h] || t("planner.hWeeks");
    };

    const getCategoryLabel = (c) => {
      const map = {
        study: t("planner.catStudy"),
        project: t("planner.catProject"),
        english: t("planner.catEnglish"),
        work: t("planner.catWork"),
        personal: t("planner.catPersonal")
      };
      return map[c] || c;
    };

    const getPriorityLabel = (p) => {
      if (p === "high") return currentLang === "en" ? "High" : "Ưu tiên cao";
      if (p === "low") return currentLang === "en" ? "Low" : "Thấp";
      return currentLang === "en" ? "Medium" : "Trung bình";
    };

    const getCountdownInfo = (ymd, done) => {
      if (!ymd || !/^\d{4}-\d{2}-\d{2}$/.test(ymd)) {
        return { text: "", cls: "" };
      }
      const [y, m, d] = ymd.split("-").map(Number);
      const target = new Date(y, m - 1, d);
      const now = new Date();
      const today = new Date(now.getFullYear(), now.getMonth(), now.getDate());
      const diffDays = Math.round((target - today) / 86400000);

      if (done) {
        return { text: currentLang === "en" ? "Completed" : "Hoàn tất", cls: "badge-low" };
      }
      if (diffDays < 0) {
        const abs = Math.abs(diffDays);
        return {
          text: currentLang === "en" ? `Overdue ${abs}d` : `Quá hạn ${abs} ngày`,
          cls: "badge-overdue"
        };
      }
      if (diffDays === 0) {
        return { text: currentLang === "en" ? "Today" : "Hôm nay", cls: "badge-today" };
      }
      if (diffDays === 1) {
        return { text: currentLang === "en" ? "Tomorrow" : "Ngày mai", cls: "badge-today" };
      }
      if (diffDays <= 14) {
        return {
          text: currentLang === "en" ? `In ${diffDays} days` : `Còn ${diffDays} ngày`,
          cls: "badge-date"
        };
      }
      const weeks = Math.round(diffDays / 7);
      if (diffDays < 45) {
        return {
          text: currentLang === "en" ? `In ~${weeks}w` : `Còn ~${weeks} tuần`,
          cls: "badge-horizon"
        };
      }
      const months = Math.max(1, Math.round(diffDays / 30));
      return {
        text: currentLang === "en" ? `In ~${months}mo` : `Còn ~${months} tháng`,
        cls: "badge-horizon"
      };
    };

    const formatDisplayDate = (ymd, timeStr) => {
      if (!ymd || !/^\d{4}-\d{2}-\d{2}$/.test(ymd)) return timeStr || "";
      const [y, m, d] = ymd.split("-").map(Number);
      const dt = new Date(y, m - 1, d);
      const formatted = dt.toLocaleDateString(currentLang === "en" ? "en-GB" : "vi-VN", {
        weekday: "short",
        day: "2-digit",
        month: "2-digit",
        year: "numeric"
      });
      return timeStr ? `${formatted} · ${timeStr}` : formatted;
    };

    const refreshMonthDropdown = () => {
      if (!monthFilter) return;
      const currentVal = monthFilter.value || "all";
      const monthsSet = new Set();
      tasks.forEach((item) => {
        if (item.date && /^\d{4}-\d{2}/.test(item.date)) {
          monthsSet.add(item.date.slice(0, 7));
        }
      });
      const sortedMonths = Array.from(monthsSet).sort();

      monthFilter.innerHTML = "";
      const allOpt = document.createElement("option");
      allOpt.value = "all";
      allOpt.textContent = t("planner.allMonths");
      monthFilter.appendChild(allOpt);

      sortedMonths.forEach((ym) => {
        const [yr, mo] = ym.split("-");
        const opt = document.createElement("option");
        opt.value = ym;
        opt.textContent = currentLang === "en" ? `${mo}/${yr}` : `Tháng ${mo}/${yr}`;
        monthFilter.appendChild(opt);
      });

      if (sortedMonths.includes(currentVal)) {
        monthFilter.value = currentVal;
      } else {
        monthFilter.value = "all";
      }
    };

    const renderStats = () => {
      const total = tasks.length;
      const weekCount = tasks.filter(
        (item) => !item.done && (item.horizon === "this-week" || item.horizon === "upcoming-weeks")
      ).length;
      const monthCount = tasks.filter(
        (item) => !item.done && (item.horizon === "next-month" || item.horizon === "upcoming-months")
      ).length;
      const doneCount = tasks.filter((item) => item.done).length;
      const pct = total ? Math.round((doneCount / total) * 100) : 0;

      if (statTotal) statTotal.textContent = String(total);
      if (statWeek) statWeek.textContent = String(weekCount);
      if (statMonth) statMonth.textContent = String(monthCount);
      if (statDone) statDone.textContent = `${pct}%`;
      if (progressFill) progressFill.style.width = `${pct}%`;
    };

    const renderTasks = () => {
      renderStats();
      refreshMonthDropdown();

      const query = (searchInput?.value || "").trim().toLowerCase();
      const monthVal = monthFilter?.value || "all";

      const filtered = tasks
        .filter((item) => {
          if (activeFilter === "weeks") {
            return item.horizon === "this-week" || item.horizon === "upcoming-weeks";
          }
          if (activeFilter === "months") {
            return item.horizon === "next-month" || item.horizon === "upcoming-months";
          }
          if (activeFilter === "high") return item.priority === "high" && !item.done;
          if (activeFilter === "done") return Boolean(item.done);
          return true;
        })
        .filter((item) => {
          if (monthVal !== "all") {
            return item.date && item.date.startsWith(monthVal);
          }
          return true;
        })
        .filter((item) => {
          if (!query) return true;
          const haystack = `${item.title} ${item.notes || ""} ${getCategoryLabel(item.category)}`.toLowerCase();
          return haystack.includes(query);
        })
        .sort((a, b) => {
          if (Boolean(a.done) !== Boolean(b.done)) return a.done ? 1 : -1;
          return (a.date || "9999-99-99").localeCompare(b.date || "9999-99-99");
        });

      listEl.innerHTML = "";
      if (!filtered.length) {
        const emptyBox = document.createElement("div");
        emptyBox.className = "planner-empty";
        emptyBox.textContent = t("planner.empty");
        listEl.appendChild(emptyBox);
        return;
      }

      filtered.forEach((item) => {
        const card = document.createElement("article");
        card.className = `task-item priority-${item.priority || "medium"}${item.done ? " is-done" : ""}`;

        const main = document.createElement("div");
        main.className = "task-item-main";

        const checkBtn = document.createElement("button");
        checkBtn.type = "button";
        checkBtn.className = "task-check";
        checkBtn.setAttribute("aria-label", item.done ? "Đánh dấu chưa xong" : "Đánh dấu hoàn thành");
        if (item.done) {
          checkBtn.innerHTML =
            '<svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="3"><polyline points="20 6 9 17 4 12"></polyline></svg>';
        }
        checkBtn.addEventListener("click", () => {
          item.done = !item.done;
          saveTasks();
          renderTasks();
        });

        const content = document.createElement("div");
        content.className = "task-content";

        const titleEl = document.createElement("h4");
        titleEl.className = "task-title";
        titleEl.textContent = item.title;
        content.appendChild(titleEl);

        if (item.notes) {
          const notesEl = document.createElement("p");
          notesEl.className = "task-notes";
          notesEl.textContent = item.notes;
          content.appendChild(notesEl);
        }

        const badges = document.createElement("div");
        badges.className = "task-badges";

        const dateBadge = document.createElement("span");
        dateBadge.className = "task-badge badge-date";
        dateBadge.textContent = formatDisplayDate(item.date, item.time);
        badges.appendChild(dateBadge);

        const cd = getCountdownInfo(item.date, item.done);
        if (cd.text) {
          const cdBadge = document.createElement("span");
          cdBadge.className = `task-badge ${cd.cls}`;
          cdBadge.textContent = cd.text;
          badges.appendChild(cdBadge);
        }

        const horizonBadge = document.createElement("span");
        horizonBadge.className = "task-badge badge-horizon";
        horizonBadge.textContent = getHorizonLabel(item.horizon);
        badges.appendChild(horizonBadge);

        const catBadge = document.createElement("span");
        catBadge.className = "task-badge";
        catBadge.textContent = getCategoryLabel(item.category);
        badges.appendChild(catBadge);

        const prioBadge = document.createElement("span");
        prioBadge.className = `task-badge badge-${item.priority || "medium"}`;
        prioBadge.textContent = getPriorityLabel(item.priority);
        badges.appendChild(prioBadge);

        content.appendChild(badges);
        main.appendChild(checkBtn);
        main.appendChild(content);

        const actions = document.createElement("div");
        actions.className = "task-actions";

        const editBtn = document.createElement("button");
        editBtn.type = "button";
        editBtn.className = "task-icon-btn";
        editBtn.setAttribute("aria-label", "Chỉnh sửa");
        editBtn.title = "Sửa";
        editBtn.innerHTML =
          '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 20h9"></path><path d="M16.5 3.5a2.121 2.121 0 0 1 3 3L7 19l-4 1 1-4L16.5 3.5z"></path></svg>';
        editBtn.addEventListener("click", () => {
          editingId = item.id;
          titleInput.value = item.title;
          horizonSelect.value = item.horizon || "upcoming-weeks";
          prioritySelect.value = item.priority || "medium";
          dateInput.value = item.date || formatDateYMD(new Date());
          timeInput.value = item.time || "";
          categorySelect.value = item.category || "study";
          notesInput.value = item.notes || "";
          if (formHeading) formHeading.textContent = t("planner.editFormTitle");
          if (submitBtn) submitBtn.textContent = t("planner.updateBtn");
          if (cancelEditBtn) cancelEditBtn.hidden = false;
          setFeedback("");
          titleInput.focus();
        });

        const delBtn = document.createElement("button");
        delBtn.type = "button";
        delBtn.className = "task-icon-btn delete";
        delBtn.setAttribute("aria-label", "Xóa");
        delBtn.title = "Xóa";
        delBtn.innerHTML =
          '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="3 6 5 6 21 6"></polyline><path d="M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6"></path><path d="M10 11v6"></path><path d="M14 11v6"></path></svg>';
        delBtn.addEventListener("click", () => {
          tasks = tasks.filter((x) => x.id !== item.id);
          if (editingId === item.id) resetFormMode();
          saveTasks();
          renderTasks();
        });

        actions.appendChild(editBtn);
        actions.appendChild(delBtn);

        card.appendChild(main);
        card.appendChild(actions);
        listEl.appendChild(card);
      });
    };

    presetButtons.forEach((btn) => {
      btn.addEventListener("click", () => {
        const preset = btn.dataset.preset;
        const now = new Date();
        let targetDate = now;
        let horizon = "this-week";

        if (preset === "today") {
          targetDate = now;
          horizon = "this-week";
        } else if (preset === "this-week") {
          const day = now.getDay();
          const daysUntilSunday = day === 0 ? 0 : 7 - day;
          targetDate = addDays(now, daysUntilSunday);
          horizon = "this-week";
        } else if (preset === "next-week") {
          targetDate = addDays(now, 7);
          horizon = "upcoming-weeks";
        } else if (preset === "next-month") {
          targetDate = addMonths(now, 1);
          horizon = "next-month";
        } else if (preset === "three-months") {
          targetDate = addMonths(now, 3);
          horizon = "upcoming-months";
        }

        dateInput.value = formatDateYMD(targetDate);
        horizonSelect.value = horizon;
        presetButtons.forEach((b) => b.classList.toggle("active", b === btn));
      });
    });

    form.addEventListener("submit", (e) => {
      e.preventDefault();
      const title = titleInput.value.trim();
      const date = dateInput.value;

      if (!title || !date) {
        setFeedback(t("planner.errRequired"), true);
        return;
      }

      const payload = {
        title,
        horizon: horizonSelect.value,
        priority: prioritySelect.value,
        date,
        time: timeInput.value,
        category: categorySelect.value,
        notes: notesInput.value.trim()
      };

      if (editingId) {
        tasks = tasks.map((item) => (item.id === editingId ? { ...item, ...payload } : item));
        setFeedback(t("planner.updatedMsg"));
      } else {
        tasks.unshift({
          id: `task-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
          ...payload,
          done: false,
          createdAt: Date.now()
        });
        setFeedback(t("planner.savedMsg"));
      }

      saveTasks();
      resetFormMode();
      renderTasks();
    });

    if (cancelEditBtn) {
      cancelEditBtn.addEventListener("click", () => {
        resetFormMode();
        setFeedback("");
      });
    }

    filterButtons.forEach((btn) => {
      btn.addEventListener("click", () => {
        activeFilter = btn.dataset.pfilter || "all";
        filterButtons.forEach((b) => b.classList.toggle("active", b === btn));
        renderTasks();
      });
    });

    if (searchInput) searchInput.addEventListener("input", renderTasks);
    if (monthFilter) monthFilter.addEventListener("change", renderTasks);

    if (editFocusBtn && focusTextEl) {
      editFocusBtn.addEventListener("click", () => {
        const nextGoal = window.prompt(t("planner.focusPrompt"), focusTextEl.textContent.trim());
        if (nextGoal && nextGoal.trim()) {
          focusTextEl.textContent = nextGoal.trim();
          try {
            localStorage.setItem(FOCUS_STORAGE_KEY, nextGoal.trim());
          } catch {
            // Ignore storage errors
          }
        }
      });
    }

    if (clearDoneBtn) {
      clearDoneBtn.addEventListener("click", () => {
        tasks = tasks.filter((item) => !item.done);
        saveTasks();
        renderTasks();
      });
    }

    if (exportBtn) {
      exportBtn.addEventListener("click", () => {
        const blob = new Blob([JSON.stringify(tasks, null, 2)], { type: "application/json" });
        const url = URL.createObjectURL(blob);
        const a = document.createElement("a");
        a.href = url;
        a.download = "quockhang-lich-bieu.json";
        document.body.appendChild(a);
        a.click();
        a.remove();
        URL.revokeObjectURL(url);
      });
    }

    if (importInput) {
      importInput.addEventListener("change", async (e) => {
        const file = e.target.files?.[0];
        if (!file) return;
        try {
          const text = await file.text();
          const data = JSON.parse(text);
          if (!Array.isArray(data)) throw new Error("Invalid format");
          const valid = data
            .filter((item) => item && typeof item.title === "string" && item.title.trim())
            .map((item, idx) => ({
              id: String(item.id || `imp-${Date.now()}-${idx}`),
              title: item.title.trim(),
              horizon: item.horizon || "upcoming-weeks",
              priority: item.priority || "medium",
              date: item.date || formatDateYMD(new Date()),
              time: item.time || "",
              category: item.category || "personal",
              notes: typeof item.notes === "string" ? item.notes : "",
              done: Boolean(item.done),
              createdAt: Number(item.createdAt || Date.now())
            }));
          tasks = valid;
          saveTasks();
          renderTasks();
          setFeedback(t("planner.importedMsg"));
        } catch {
          setFeedback(t("planner.importErr"), true);
        } finally {
          importInput.value = "";
        }
      });
    }

    loadFocus();
    resetFormMode();
    updateTodayHeader();
    renderTasks();

    onLanguageChangedCallbacks.push(() => {
      updateTodayHeader();
      if (formHeading) {
        formHeading.textContent = editingId ? t("planner.editFormTitle") : t("planner.formTitle");
      }
      if (submitBtn) {
        submitBtn.textContent = editingId ? t("planner.updateBtn") : t("planner.addBtn");
      }
      renderTasks();
    });
  }

  /* =========================================================
     UNLIMITED ENGLISH TEXT-TO-SPEECH READER STUDIO
  ========================================================= */
  function splitEnglishIntoChunks(rawText) {
    const cleaned = (rawText || "").replace(/\r\n/g, "\n").trim();
    if (!cleaned) return [];

    const maxChunkLen = 175;
    const chunks = [];
    const paragraphs = cleaned.split(/\n+/);

    paragraphs.forEach((para) => {
      const trimmedPara = para.trim();
      if (!trimmedPara) return;

      const sentences = trimmedPara.match(/[^.!?;]+(?:[.!?;]+|$)/g) || [trimmedPara];
      sentences.forEach((sentence) => {
        let rest = sentence.trim();
        while (rest.length > maxChunkLen) {
          let sliceAt = -1;
          for (const sep of [", ", " — ", " - ", " "]) {
            const idx = rest.lastIndexOf(sep, maxChunkLen);
            if (idx > 40) {
              sliceAt = idx + sep.length;
              break;
            }
          }
          if (sliceAt === -1) sliceAt = maxChunkLen;
          chunks.push(rest.slice(0, sliceAt).trim());
          rest = rest.slice(sliceAt).trim();
        }
        if (rest) chunks.push(rest);
      });
    });

    return chunks;
  }

  function initEnglishReader() {
    const inputEl = document.getElementById("reader-input");
    const voiceSelect = document.getElementById("reader-voice");
    const rateInput = document.getElementById("reader-rate");
    const rateVal = document.getElementById("reader-rate-val");
    const pitchInput = document.getElementById("reader-pitch");
    const pitchVal = document.getElementById("reader-pitch-val");
    const speedBtns = Array.from(document.querySelectorAll(".speed-btn"));

    const wordCountEl = document.getElementById("reader-word-count");
    const charCountEl = document.getElementById("reader-char-count");
    const chunkCountEl = document.getElementById("reader-chunk-count");
    const estTimeEl = document.getElementById("reader-est-time");

    const sampleBtn = document.getElementById("reader-sample-btn");
    const pasteBtn = document.getElementById("reader-paste-btn");
    const clearBtn = document.getElementById("reader-clear-btn");

    const playBtn = document.getElementById("reader-play-btn");
    const pauseBtn = document.getElementById("reader-pause-btn");
    const prevBtn = document.getElementById("reader-prev-btn");
    const nextBtn = document.getElementById("reader-next-btn");
    const stopBtn = document.getElementById("reader-stop-btn");

    const statusPill = document.getElementById("reader-status-pill");
    const statusText = document.getElementById("reader-status-text");
    const progressLabel = document.getElementById("reader-progress-label");
    const progressBar = document.getElementById("reader-progress-bar");
    const liveSentenceEl = document.getElementById("reader-live-sentence");
    const chunkPillsEl = document.getElementById("reader-chunk-pills");

    if (!inputEl || !playBtn) return;

    const SAMPLE_TEXT =
      "Success in software engineering rarely comes from a single breakthrough. Instead, it grows out of consistent daily habits: reading technical documentation in English, breaking complex problems into manageable steps, and reviewing your code with curiosity.\n\nWhen you practice listening to long English passages every day, your ear naturally adapts to rhythm, stress, and intonation. Paste any article, essay, or book chapter here — there is no word limit, so you can focus entirely on learning and fluency.";

    const speechSupported = "speechSynthesis" in window && "SpeechSynthesisUtterance" in window;
    let availableVoices = [];
    let chunks = [];
    let currentIndex = 0;
    let isPlaying = false;
    let isPaused = false;
    let playbackSession = 0;

    const populateVoices = () => {
      if (!speechSupported || !voiceSelect) return;
      const all = window.speechSynthesis.getVoices() || [];
      const englishVoices = all.filter((v) => v.lang && v.lang.toLowerCase().startsWith("en"));
      availableVoices = englishVoices.length ? englishVoices : all;

      const prevSelected = voiceSelect.value;
      voiceSelect.innerHTML = "";

      if (!availableVoices.length) {
        const opt = document.createElement("option");
        opt.value = "";
        opt.textContent = "Default System Voice (English)";
        voiceSelect.appendChild(opt);
        return;
      }

      availableVoices.forEach((voice) => {
        const opt = document.createElement("option");
        opt.value = voice.name;
        opt.textContent = `${voice.name} (${voice.lang})`;
        voiceSelect.appendChild(opt);
      });

      if (prevSelected && availableVoices.some((v) => v.name === prevSelected)) {
        voiceSelect.value = prevSelected;
      } else {
        const preferred =
          availableVoices.find((v) => /natural|google us english|aria|jenny|guy|david|zira/i.test(v.name)) ||
          availableVoices.find((v) => v.lang.toLowerCase() === "en-us") ||
          availableVoices[0];
        if (preferred) voiceSelect.value = preferred.name;
      }
    };

    if (speechSupported) {
      populateVoices();
      window.speechSynthesis.onvoiceschanged = populateVoices;
    }

    const updateMetrics = () => {
      const text = inputEl.value;
      const trimmed = text.trim();
      const words = trimmed ? trimmed.split(/\s+/).length : 0;
      const rate = Number(rateInput?.value || 1);
      chunks = splitEnglishIntoChunks(text);

      if (wordCountEl) wordCountEl.textContent = words.toLocaleString();
      if (charCountEl) charCountEl.textContent = text.length.toLocaleString();
      if (chunkCountEl) chunkCountEl.textContent = chunks.length.toLocaleString();

      if (estTimeEl) {
        if (!words) {
          estTimeEl.textContent = "0s";
        } else {
          const totalSec = Math.max(1, Math.round((words / (155 * rate)) * 60));
          const mins = Math.floor(totalSec / 60);
          const secs = totalSec % 60;
          estTimeEl.textContent = mins > 0 ? `${mins}m ${secs}s` : `${secs}s`;
        }
      }

      try {
        localStorage.setItem(READER_STORAGE_KEY, text);
      } catch {
        // Ignore storage errors
      }

      if (!isPlaying && !isPaused) {
        renderStage(false);
      }
    };

    const renderChunkPills = () => {
      if (!chunkPillsEl) return;
      chunkPillsEl.innerHTML = "";
      if (!chunks.length) return;

      const total = chunks.length;
      let start = 0;
      let end = total;
      if (total > 60) {
        start = Math.max(0, currentIndex - 20);
        end = Math.min(total, start + 50);
      }

      for (let i = start; i < end; i += 1) {
        const pill = document.createElement("button");
        pill.type = "button";
        pill.className = `chunk-pill${i === currentIndex && (isPlaying || isPaused) ? " active" : ""}`;
        pill.textContent = `#${i + 1}`;
        pill.title = chunks[i];
        pill.addEventListener("click", () => {
          jumpToChunk(i);
        });
        chunkPillsEl.appendChild(pill);
      }
    };

    const renderStage = (finished = false) => {
      const total = chunks.length;
      const shownIndex = total ? Math.min(currentIndex + 1, total) : 0;
      const pct = finished
        ? 100
        : total && (isPlaying || isPaused)
          ? Math.round((shownIndex / total) * 100)
          : 0;

      if (progressLabel) {
        progressLabel.textContent = `${finished ? total : isPlaying || isPaused ? shownIndex : 0} / ${total} (${pct}%)`;
      }
      if (progressBar) {
        progressBar.style.width = `${pct}%`;
      }

      if (liveSentenceEl) {
        if (!total) {
          liveSentenceEl.textContent = t("reader.stageIdle");
        } else if (isPlaying || isPaused) {
          liveSentenceEl.textContent = chunks[currentIndex] || chunks[0];
        } else if (finished) {
          liveSentenceEl.textContent = chunks[total - 1];
        } else {
          liveSentenceEl.textContent = chunks[0];
        }
      }

      if (statusPill) {
        statusPill.classList.toggle("is-speaking", isPlaying && !isPaused);
      }

      if (statusText) {
        if (!speechSupported) {
          statusText.textContent = t("reader.statusUnsupported");
        } else if (isPlaying && !isPaused) {
          statusText.textContent = t("reader.statusSpeaking")
            .replace("{cur}", String(shownIndex))
            .replace("{tot}", String(total));
        } else if (isPaused) {
          statusText.textContent = t("reader.statusPaused")
            .replace("{cur}", String(shownIndex))
            .replace("{tot}", String(total));
        } else if (finished) {
          statusText.textContent = t("reader.statusDone");
        } else {
          statusText.textContent = t("reader.statusReady");
        }
      }

      const playLabel = playBtn.querySelector("span");
      if (playLabel) {
        playLabel.textContent = isPlaying || isPaused ? t("reader.playRestartBtn") : t("reader.playBtn");
      }

      if (pauseBtn) {
        pauseBtn.disabled = !isPlaying && !isPaused;
        const pauseLabel = pauseBtn.querySelector("span");
        if (pauseLabel) {
          pauseLabel.textContent = isPaused ? t("reader.resumeBtn") : t("reader.pauseBtn");
        }
      }
      if (prevBtn) prevBtn.disabled = !total || (!isPlaying && !isPaused) || currentIndex <= 0;
      if (nextBtn) nextBtn.disabled = !total || (!isPlaying && !isPaused) || currentIndex >= total - 1;
      if (stopBtn) stopBtn.disabled = !isPlaying && !isPaused;

      renderChunkPills();
    };

    const speakChunk = (index, sessionId) => {
      if (!speechSupported || sessionId !== playbackSession || isPaused) return;
      if (index >= chunks.length) {
        isPlaying = false;
        isPaused = false;
        currentIndex = 0;
        renderStage(true);
        return;
      }

      currentIndex = index;
      renderStage(false);

      const utterance = new SpeechSynthesisUtterance(chunks[index]);
      const selectedVoice = availableVoices.find((v) => v.name === voiceSelect?.value);
      if (selectedVoice) {
        utterance.voice = selectedVoice;
        utterance.lang = selectedVoice.lang || "en-US";
      } else {
        utterance.lang = "en-US";
      }

      utterance.rate = Number(rateInput?.value || 1);
      utterance.pitch = Number(pitchInput?.value || 1);

      utterance.onend = () => {
        if (sessionId !== playbackSession || isPaused) return;
        speakChunk(index + 1, sessionId);
      };

      utterance.onerror = (err) => {
        if (sessionId !== playbackSession || isPaused) return;
        if (err && (err.error === "canceled" || err.error === "interrupted")) return;
        speakChunk(index + 1, sessionId);
      };

      window.speechSynthesis.speak(utterance);
    };

    const startPlayback = (startIdx = 0) => {
      if (!speechSupported) {
        renderStage(false);
        return;
      }
      chunks = splitEnglishIntoChunks(inputEl.value);
      if (!chunks.length) {
        if (statusText) statusText.textContent = t("reader.statusEmpty");
        inputEl.focus();
        return;
      }

      playbackSession += 1;
      const mySession = playbackSession;
      window.speechSynthesis.cancel();
      isPlaying = true;
      isPaused = false;
      currentIndex = Math.max(0, Math.min(startIdx, chunks.length - 1));
      speakChunk(currentIndex, mySession);
    };

    const jumpToChunk = (index) => {
      if (!chunks.length) return;
      startPlayback(index);
    };

    const stopPlayback = () => {
      playbackSession += 1;
      if (speechSupported) {
        window.speechSynthesis.cancel();
      }
      isPlaying = false;
      isPaused = false;
      currentIndex = 0;
      renderStage(false);
    };

    playBtn.addEventListener("click", () => startPlayback(0));

    if (pauseBtn) {
      pauseBtn.addEventListener("click", () => {
        if (!isPlaying && !isPaused) return;
        if (!isPaused) {
          playbackSession += 1;
          isPaused = true;
          isPlaying = false;
          if (speechSupported) window.speechSynthesis.cancel();
          renderStage(false);
        } else {
          startPlayback(currentIndex);
        }
      });
    }

    if (prevBtn) {
      prevBtn.addEventListener("click", () => {
        if (currentIndex > 0) startPlayback(currentIndex - 1);
      });
    }

    if (nextBtn) {
      nextBtn.addEventListener("click", () => {
        if (currentIndex < chunks.length - 1) startPlayback(currentIndex + 1);
      });
    }

    if (stopBtn) stopBtn.addEventListener("click", stopPlayback);

    inputEl.addEventListener("input", () => {
      if (isPlaying || isPaused) stopPlayback();
      updateMetrics();
    });

    if (rateInput && rateVal) {
      rateInput.addEventListener("input", () => {
        const val = Number(rateInput.value);
        rateVal.textContent = `${val.toFixed(2)}x`;
        speedBtns.forEach((b) => b.classList.toggle("active", Number(b.dataset.speed) === val));
        updateMetrics();
      });
    }

    speedBtns.forEach((btn) => {
      btn.addEventListener("click", () => {
        const val = Number(btn.dataset.speed || 1);
        if (rateInput) rateInput.value = String(val);
        if (rateVal) rateVal.textContent = `${val.toFixed(2)}x`;
        speedBtns.forEach((b) => b.classList.toggle("active", b === btn));
        updateMetrics();
        if (isPlaying && !isPaused) {
          startPlayback(currentIndex);
        }
      });
    });

    if (pitchInput && pitchVal) {
      pitchInput.addEventListener("input", () => {
        pitchVal.textContent = Number(pitchInput.value).toFixed(2);
      });
    }

    if (sampleBtn) {
      sampleBtn.addEventListener("click", () => {
        stopPlayback();
        inputEl.value = SAMPLE_TEXT;
        updateMetrics();
      });
    }

    if (clearBtn) {
      clearBtn.addEventListener("click", () => {
        stopPlayback();
        inputEl.value = "";
        updateMetrics();
        inputEl.focus();
      });
    }

    if (pasteBtn) {
      pasteBtn.addEventListener("click", async () => {
        try {
          const clipText = await navigator.clipboard.readText();
          if (clipText) {
            stopPlayback();
            inputEl.value = clipText;
            updateMetrics();
          }
        } catch {
          if (statusText) statusText.textContent = t("reader.pasteDenied");
          inputEl.focus();
        }
      });
    }

    try {
      const savedText = localStorage.getItem(READER_STORAGE_KEY);
      if (savedText !== null) {
        inputEl.value = savedText;
      } else {
        inputEl.value = SAMPLE_TEXT;
      }
    } catch {
      inputEl.value = SAMPLE_TEXT;
    }

    updateMetrics();
    onLanguageChangedCallbacks.push(() => {
      renderStage(false);
    });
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
    initSchedulePlanner();
    initEnglishReader();
    initStickyDeckAndParallax();
    initProjectFilters();
    initModals();
    initCopyEmail();
    initContactForm();
    initFooterYear();
  });
})();
