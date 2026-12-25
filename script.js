(() => {
  const THEME_STORAGE_KEY = "quockhang-theme-v1";
  const LANG_STORAGE_KEY = "portfolio-lang";
  const PLANNER_STORAGE_KEY_V1 = "quockhang-planner-tasks-v1";
  const PLANNER_STORAGE_KEY = "quockhang-planner-tasks-v2";
  const FOCUS_STORAGE_KEY = "quockhang-planner-focus-v1";
  const READER_STORAGE_KEY = "quockhang-reader-text-v1";
  const CASHFLOW_STORAGE_KEY = "quockhang-cashflow-v1";
  const CASHFLOW_BUDGET_KEY = "quockhang-cashflow-budget-v1";

  const TRANSLATIONS = {
    vi: {
      skip: "Chuyển đến nội dung chính",
      "nav.home": "TRANG CHỦ",
      "nav.planner": "LỊCH BIỂU",
      "nav.cashflow": "DÒNG TIỀN",
      "nav.reader": "ĐỌC TIẾNG ANH",
      "nav.translator": "DỊCH THUẬT",
      "nav.about": "GIỚI THIỆU",
      "nav.projects": "DỰ ÁN",
      "nav.services": "CHUYÊN MÔN",
      "nav.contact": "LIÊN HỆ",
      "nav.cv": "XEM CV",
      "theme.light": "Sáng",
      "theme.dark": "Tối",
      "device.laptop": "Laptop",
      "device.mobile": "Điện thoại",
      "hero.badge1": "2+ năm thực hành Web",
      "hero.badge2": "Không gian cá nhân & Công cụ",
      "hero.greeting1": "Xin chào,",
      "hero.greeting2": "tôi là",
      "hero.bio":
        "Sinh viên Công nghệ Thông tin & Web Developer tại TP. Hồ Chí Minh. Yêu thích xây dựng giao diện xanh đại dương nổi bật, quản lý quyển lịch cá nhân thông minh và công cụ luyện nghe Tiếng Anh không giới hạn.",
      "hero.ctaPlanner": "Mở quyển lịch",
      "hero.ctaToday": "Việc hôm nay",
      "hero.ctaCashflow": "Quản lý dòng tiền",
      "hero.ctaReader": "Đọc Tiếng Anh",
      "hero.scroll": "CUỘN XUỐNG",
      "planner.eyebrow": "// KHÔNG GIAN CÁ NHÂN HÓA",
      "planner.title": "Quyển Lịch & Thông Báo Hàng Ngày",
      "planner.subtitle":
        "Theo dõi hôm nay có lịch gì, bấm chọn bất kỳ ngày nào trong quyển lịch tháng để xem hoặc cập nhật việc cần làm cho hôm nay, các tuần tới và các tháng tới.",
      "today.badge": "THÔNG BÁO HÔM NAY",
      "today.openBtn": "Việc cần làm hôm nay",
      "today.modalEyebrow": "THÔNG BÁO LỊCH HÔM NAY",
      "today.modalTitle": "Việc cần làm hôm nay",
      "today.quickPlaceholder": "Nhập nhanh việc cần làm cho hôm nay...",
      "today.quickAdd": "+ Thêm",
      "today.jumpCal": "Xem trên quyển lịch",
      "today.emptyModal": "Hôm nay bạn chưa có lịch trình nào. Hãy nhập nhanh việc cần làm ở bên dưới!",
      "cal.eyebrow": "QUYỂN LỊCH THÁNG",
      "cal.jumpToday": "Hôm nay",
      "cal.mon": "T2",
      "cal.tue": "T3",
      "cal.wed": "T4",
      "cal.thu": "T5",
      "cal.fri": "T6",
      "cal.sat": "T7",
      "cal.sun": "CN",
      "cal.legendToday": "Hôm nay",
      "cal.legendHigh": "Ưu tiên cao",
      "cal.legendNormal": "Có lịch",
      "cal.legendDone": "Xong hết",
      "cal.addForDay": "+ Thêm / Cập nhật việc cho ngày này",
      "cal.importForDay": "Tải ảnh lịch thi / tệp tự điền",
      "cal.dayEmpty": "Chưa có việc nào trong ngày này. Bấm nút bên dưới để thêm hoặc cập nhật!",
      "import.tag": "NHẬN DIỆN ẢNH (OCR ĐA FONT) & TỆP",
      "import.title": "Thêm / Cập nhật nhanh từ Ảnh hoặc Tệp",
      "import.pasteImgBtn": "Dán ảnh",
      "import.pasteToggle": "Dán chữ",
      "import.dropTitle": "Chọn / kéo thả Ảnh lịch thi, thông báo hoặc Tệp lịch",
      "import.dropHint": "Nhận dạng mọi font chữ trong ảnh (PNG, JPG, WEBP), .docx, .xlsx, .csv, .ics, .txt, .pdf — hoặc bấm Ctrl+V dán ảnh",
      "import.rawTextToggle": "Xem / sửa chữ đọc được từ ảnh",
      "import.reparseBtn": "Phân tích lại chữ này",
      "import.pastePlaceholder": "Ví dụ:\n26/12/2026 09:00 - Nộp báo cáo đồ án (Ưu tiên cao)\nNgày mai 19:30 - Ôn luyện nghe Tiếng Anh",
      "import.parseBtn": "Phân tích & nhận diện",
      "import.clearBtn": "Đóng",
      "import.applyBtn": "Điền & Lưu các mục đã chọn vào lịch",
      "import.fillOne": "Điền lên form",
      "import.modeAdd": "Thêm mới",
      "import.modeUpdate": "Cập nhật trùng",
      "import.emptyErr": "Chưa tìm thấy công việc nào hợp lệ trong nội dung hoặc ảnh. Bạn có thể mở 'Xem / sửa chữ đọc được' để chỉnh lại nhanh rồi bấm Phân tích lại!",
      "import.ocrOfflineErr": "Không thể tải bộ nhận dạng OCR (kiểm tra kết nối mạng tới cdn.jsdelivr.net hoặc bấm 'Dán chữ' để nhập nhanh).",
      "import.ocrNoImageClip": "Trong clipboard hiện chưa có ảnh — hãy chụp ảnh màn hình / sao chép ảnh rồi bấm Ctrl+V vào khung này!",
      "import.pdfScannedErr": "Tệp PDF này là ảnh scan hoặc mã hóa phông chữ đặc biệt — hãy chụp màn hình gửi lên bằng mục Ảnh hoặc lưu dạng .txt/.docx/.csv.",
      "import.appliedMsg": "Đã tự động điền {add} việc mới và cập nhật {upd} việc vào lịch!",
      "import.filledOneMsg": "Đã tự động nhận diện thông tin và điền ngày, giờ, nội dung công việc lên biểu mẫu!",
      "cf.eyebrow": "// TÀI CHÍNH CÁ NHÂN",
      "cf.title": "Quản Lý Dòng Tiền & Chi Tiêu",
      "cf.subtitle":
        "Ghi lại từng khoản đã chi trong ngày hoặc trong tháng — hệ thống tự động cộng tổng số tiền bạn đã sử dụng, phân loại theo danh mục và theo dõi hạn mức chi tiêu.",
      "cf.setBudgetBtn": "Đặt hạn mức tháng",
      "cf.kpiToday": "Đã chi hôm nay",
      "cf.kpiMonth": "Đã chi tháng này",
      "cf.kpiAll": "Tổng tiền đã sử dụng",
      "cf.kpiBudget": "Hạn mức & Còn lại tháng này",
      "cf.formTitle": "Ghi khoản chi tiêu mới",
      "cf.editFormTitle": "Chỉnh sửa khoản chi",
      "cf.labelAmount": "Số tiền đã chi (VNĐ) *",
      "cf.amountPlaceholder": "Ví dụ: 50000, 150.000 hoặc 50k",
      "cf.labelTitle": "Chi cho việc gì *",
      "cf.titlePlaceholder": "Ví dụ: Cơm trưa, Đổ xăng, Mua giáo trình...",
      "cf.labelDate": "Ngày chi *",
      "cf.labelCategory": "Danh mục",
      "cf.labelMethod": "Hình thức",
      "cf.labelNote": "Ghi chú (tuỳ chọn)",
      "cf.notePlaceholder": "Ví dụ: Tiền mặt, Momo...",
      "cf.addBtn": "+ Ghi khoản đã chi",
      "cf.updateBtn": "Cập nhật khoản chi",
      "cf.catFood": "Ăn uống",
      "cf.catTransport": "Di chuyển / Xăng",
      "cf.catStudy": "Học tập / Công việc",
      "cf.catShopping": "Mua sắm",
      "cf.catBills": "Hóa đơn / Nhà ở",
      "cf.catHealth": "Sức khỏe",
      "cf.catFun": "Giải trí",
      "cf.catOther": "Khác",
      "cf.mTransfer": "Chuyển khoản / QR",
      "cf.mCash": "Tiền mặt",
      "cf.mEwallet": "Ví điện tử",
      "cf.fAll": "Tất cả",
      "cf.fToday": "Hôm nay",
      "cf.fWeek": "Tuần này",
      "cf.fMonth": "Tháng này",
      "cf.allCats": "Mọi danh mục",
      "cf.exportCsv": "Xuất CSV (Excel)",
      "cf.clearAll": "Xóa dữ liệu chi tiêu",
      "cf.searchPlaceholder": "Tìm khoản chi...",
      "cf.errRequired": "Vui lòng nhập số tiền hợp lệ (> 0), nội dung chi và ngày chi.",
      "cf.savedMsg": "Đã ghi nhận khoản chi vào dòng tiền.",
      "cf.updatedMsg": "Đã cập nhật khoản chi.",
      "cf.emptyList": "Chưa có khoản chi nào trong mục này. Nhập số tiền và nội dung ở khung bên cạnh để bắt đầu tính tổng chi tiêu!",
      "cf.budgetPrompt": "Nhập hạn mức chi tiêu tháng này (VNĐ, nhập 0 để bỏ hạn mức):",
      "cf.confirmClear": "Bạn có chắc muốn xóa toàn bộ danh sách khoản chi đã lưu?",
      "dock.home": "Trang chủ",
      "dock.calendar": "Lịch",
      "dock.today": "Hôm nay",
      "dock.cashflow": "Dòng tiền",
      "dock.reader": "Đọc EN",
      "planner.focusBadge": "MỤC TIÊU CÁ NHÂN",
      "planner.editFocus": "Đổi mục tiêu",
      "planner.statToday": "Hôm nay",
      "planner.statWeeks": "Các tuần tới",
      "planner.statMonths": "Các tháng tới",
      "planner.statDone": "Đã hoàn thành",
      "planner.formTitle": "Thêm / Cập nhật lịch biểu",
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
      "planner.fToday": "Hôm nay",
      "planner.fSelected": "Ngày đang chọn",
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
      "reader.uploadBtn": "Tải Ảnh / Tệp để đọc",
      "reader.pasteBtn": "Dán văn bản",
      "reader.clearBtn": "Xóa trắng",
      "reader.ocrLoaded": "Đã nhận diện {words} từ từ \"{name}\" — sẵn sàng bấm Đọc ngay!",
      "reader.ocrEmpty": "Không đọc được chữ từ tệp/ảnh này — thử ảnh rõ nét hơn hoặc dán trực tiếp.",
      "reader.ocrOffline": "Không thể tải bộ nhận dạng ảnh OCR (kiểm tra mạng tới cdn.jsdelivr.net hoặc dùng tệp .txt/.docx).",
      "tr.eyebrow": "// TIỆN ÍCH DỊCH THUẬT THÔNG MINH",
      "tr.title": "Dịch Từ Ngữ, Ảnh & Tài Liệu",
      "tr.subtitle":
        "Nhập từ vựng, đoạn văn hoặc tải tệp (.docx, .txt, .pdf, .csv) hay ảnh chụp trang sách — hệ thống tự nhận diện chữ và dịch hai chiều Anh ⇄ Việt nhanh chóng.",
      "tr.pullReaderBtn": "Lấy văn bản từ mục Đọc Tiếng Anh ở trên",
      "tr.langEn": "Tiếng Anh",
      "tr.langVi": "Tiếng Việt",
      "tr.langAuto": "Tự nhận diện (Anh / Việt)",
      "tr.uploadBtn": "Tải tệp / ảnh để dịch",
      "tr.sourceLabel": "Nội dung cần dịch",
      "tr.targetLabel": "Kết quả bản dịch",
      "tr.speakBtn": "Nghe",
      "tr.sendReaderBtn": "Đưa lên đọc",
      "tr.translateBtn": "Dịch ngay",
      "tr.placeholder": "Nhập từ tiếng Anh, câu, đoạn văn hoặc tải tệp / ảnh lên để dịch sang Tiếng Việt...",
      "tr.outputPlaceholder": "Bản dịch sẽ hiển thị tại đây...",
      "tr.emptyErr": "Hãy nhập từ ngữ, đoạn văn hoặc tải tệp/ảnh cần dịch trước.",
      "tr.translating": "Đang dịch ({cur}/{tot})...",
      "tr.doneMsg": "Đã dịch xong văn bản!",
      "tr.networkErr": "Không kết nối được máy chủ dịch trực tuyến (kiểm tra kết nối mạng).",
      "tr.matchesLabel": "Gợi ý / nghĩa khác:",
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
        "Thiết kế và tối ưu portfolio cá nhân theo tone Xanh Nước Biển hỗ trợ chế độ Sáng/Tối, song ngữ VI/EN và công cụ lịch biểu cá nhân.",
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
      "nav.planner": "CALENDAR",
      "nav.cashflow": "CASH FLOW",
      "nav.reader": "EN READER",
      "nav.translator": "TRANSLATE",
      "nav.about": "ABOUT",
      "nav.projects": "PROJECTS",
      "nav.services": "EXPERTISE",
      "nav.contact": "CONTACT",
      "nav.cv": "RESUME",
      "theme.light": "Light",
      "theme.dark": "Dark",
      "device.laptop": "Laptop",
      "device.mobile": "Phone",
      "hero.badge1": "2+ years Web practice",
      "hero.badge2": "Personal Workspace & Tools",
      "hero.greeting1": "Hello,",
      "hero.greeting2": "I am",
      "hero.bio":
        "IT Student & Web Developer based in Ho Chi Minh City. Focused on vibrant Ocean Blue Light & Dark UI, an interactive physical desk calendar, and an unlimited English voice reader.",
      "hero.ctaPlanner": "Open Calendar",
      "hero.ctaToday": "Today's Tasks",
      "hero.ctaCashflow": "Cash Flow",
      "hero.ctaReader": "English Reader",
      "hero.scroll": "SCROLL DOWN",
      "planner.eyebrow": "// PERSONALIZED WORKSPACE",
      "planner.title": "Desk Calendar & Daily Briefing",
      "planner.subtitle":
        "See what's scheduled today at a glance, click any day in the monthly calendar book to view or update tasks for today, upcoming weeks, and upcoming months.",
      "today.badge": "TODAY'S BRIEFING",
      "today.openBtn": "Today's Tasks",
      "today.modalEyebrow": "TODAY'S NOTIFICATION",
      "today.modalTitle": "Today's To-Do & Schedule",
      "today.quickPlaceholder": "Quickly add a task for today...",
      "today.quickAdd": "+ Add",
      "today.jumpCal": "View on Calendar",
      "today.emptyModal": "Nothing scheduled for today yet. Add a quick task below!",
      "cal.eyebrow": "MONTHLY CALENDAR BOOK",
      "cal.jumpToday": "Today",
      "cal.mon": "Mon",
      "cal.tue": "Tue",
      "cal.wed": "Wed",
      "cal.thu": "Thu",
      "cal.fri": "Fri",
      "cal.sat": "Sat",
      "cal.sun": "Sun",
      "cal.legendToday": "Today",
      "cal.legendHigh": "High priority",
      "cal.legendNormal": "Scheduled",
      "cal.legendDone": "All done",
      "cal.addForDay": "+ Add / Update task for this day",
      "cal.importForDay": "Upload exam photo / file to auto-fill",
      "cal.dayEmpty": "No tasks on this day yet. Click below to add or update!",
      "import.tag": "MULTI-FONT IMAGE OCR & FILE IMPORT",
      "import.title": "Auto-Fill / Update from Image or File",
      "import.pasteImgBtn": "Paste image",
      "import.pasteToggle": "Paste text",
      "import.dropTitle": "Upload or drop an exam timetable image / file",
      "import.dropHint": "Recognizes any font inside images (PNG, JPG, WEBP), .docx, .xlsx, .csv, .ics, .txt, .pdf — or press Ctrl+V",
      "import.rawTextToggle": "Inspect / edit recognized OCR text",
      "import.reparseBtn": "Re-analyze this text",
      "import.pastePlaceholder": "Example:\n26/12/2026 09:00 - Submit Web report (High priority)\nTomorrow 19:30 - Practice English listening",
      "import.parseBtn": "Analyze & Detect",
      "import.clearBtn": "Close",
      "import.applyBtn": "Fill & Save Selected Tasks to Calendar",
      "import.fillOne": "Fill form",
      "import.modeAdd": "New",
      "import.modeUpdate": "Update match",
      "import.emptyErr": "No valid tasks detected. Open 'Inspect / edit recognized OCR text' to adjust text and click Re-analyze!",
      "import.ocrOfflineErr": "Could not load OCR engine (check internet access to cdn.jsdelivr.net or click 'Paste text').",
      "import.ocrNoImageClip": "No image found in clipboard — copy/screenshot an image and press Ctrl+V here!",
      "import.pdfScannedErr": "This PDF looks scanned — please upload a screenshot image above or export as .txt/.docx/.csv.",
      "import.appliedMsg": "Added {add} new task(s) and updated {upd} existing task(s)!",
      "import.filledOneMsg": "Auto-detected date, time & task details and populated the form!",
      "cf.eyebrow": "// PERSONAL FINANCE",
      "cf.title": "Cash Flow & Expense Tracker",
      "cf.subtitle":
        "Log every expense by day or month — automatically sums all spending, breaks down categories, and tracks your monthly budget.",
      "cf.setBudgetBtn": "Set Monthly Budget",
      "cf.kpiToday": "Spent Today",
      "cf.kpiMonth": "Spent This Month",
      "cf.kpiAll": "Total Money Used",
      "cf.kpiBudget": "Monthly Budget & Left",
      "cf.formTitle": "Log New Expense",
      "cf.editFormTitle": "Edit Expense",
      "cf.labelAmount": "Amount Spent (VND) *",
      "cf.amountPlaceholder": "e.g. 50000, 150.000, or 50k",
      "cf.labelTitle": "Expense Description *",
      "cf.titlePlaceholder": "e.g. Lunch, Fuel, Textbook...",
      "cf.labelDate": "Date *",
      "cf.labelCategory": "Category",
      "cf.labelMethod": "Method",
      "cf.labelNote": "Note (optional)",
      "cf.notePlaceholder": "e.g. Cash, store name...",
      "cf.addBtn": "+ Add Expense",
      "cf.updateBtn": "Update Expense",
      "cf.catFood": "Food & Drinks",
      "cf.catTransport": "Transport / Fuel",
      "cf.catStudy": "Study / Work",
      "cf.catShopping": "Shopping",
      "cf.catBills": "Bills / Housing",
      "cf.catHealth": "Health",
      "cf.catFun": "Entertainment",
      "cf.catOther": "Other",
      "cf.mTransfer": "Bank Transfer / QR",
      "cf.mCash": "Cash",
      "cf.mEwallet": "E-Wallet",
      "cf.fAll": "All",
      "cf.fToday": "Today",
      "cf.fWeek": "This Week",
      "cf.fMonth": "This Month",
      "cf.allCats": "All Categories",
      "cf.exportCsv": "Export CSV (Excel)",
      "cf.clearAll": "Clear Expenses",
      "cf.searchPlaceholder": "Search expenses...",
      "cf.errRequired": "Please enter a valid amount (> 0), description, and date.",
      "cf.savedMsg": "Expense recorded in your cash flow.",
      "cf.updatedMsg": "Expense updated.",
      "cf.emptyList": "No expenses recorded here yet. Enter an amount and item on the left to start totaling your spending!",
      "cf.budgetPrompt": "Enter monthly spending budget (VND, enter 0 to remove limit):",
      "cf.confirmClear": "Are you sure you want to clear all recorded expenses?",
      "dock.home": "Home",
      "dock.calendar": "Calendar",
      "dock.today": "Today",
      "dock.cashflow": "Cash Flow",
      "dock.reader": "Reader",
      "planner.focusBadge": "PERSONAL GOAL",
      "planner.editFocus": "Edit goal",
      "planner.statToday": "Today",
      "planner.statWeeks": "Upcoming Weeks",
      "planner.statMonths": "Upcoming Months",
      "planner.statDone": "Completed",
      "planner.formTitle": "Add / Update Schedule",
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
      "planner.addBtn": "+ Save to Calendar",
      "planner.updateBtn": "Update Schedule",
      "planner.cancelEdit": "Cancel edit",
      "planner.fAll": "All",
      "planner.fToday": "Today",
      "planner.fSelected": "Selected day",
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
      "reader.uploadBtn": "Upload Photo / File",
      "reader.pasteBtn": "Paste text",
      "reader.clearBtn": "Clear all",
      "reader.ocrLoaded": "Extracted {words} words from \"{name}\" — press Read Now to listen!",
      "reader.ocrEmpty": "Could not extract text from this file/photo — try a sharper image or paste text.",
      "reader.ocrOffline": "Unable to load OCR engine (check internet access to cdn.jsdelivr.net or upload .txt/.docx).",
      "tr.eyebrow": "// SMART TRANSLATION UTILITY",
      "tr.title": "Translate Words, Photos & Files",
      "tr.subtitle":
        "Type words, sentences, or upload documents (.docx, .txt, .pdf, .csv) or book photos — automatically detects text and translates smoothly between English & Vietnamese.",
      "tr.pullReaderBtn": "Pull text from English Reader above",
      "tr.langEn": "English",
      "tr.langVi": "Vietnamese",
      "tr.langAuto": "Auto Detect (EN / VI)",
      "tr.uploadBtn": "Upload File / Photo",
      "tr.sourceLabel": "Source Text",
      "tr.targetLabel": "Translation Result",
      "tr.speakBtn": "Speak",
      "tr.sendReaderBtn": "Send to Reader",
      "tr.translateBtn": "Translate Now",
      "tr.placeholder": "Type an English word, sentence, paragraph, or upload a file/image to translate...",
      "tr.outputPlaceholder": "Translation will appear here...",
      "tr.emptyErr": "Please enter text or upload a file/image first.",
      "tr.translating": "Translating ({cur}/{tot})...",
      "tr.doneMsg": "Translation complete!",
      "tr.networkErr": "Translation server unreachable (check internet connection).",
      "tr.matchesLabel": "Alternative meanings:",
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
        "Designed an Ocean Blue Light & Dark personal portfolio featuring bilingual VI/EN switching, desk calendar, and study tools.",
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
  let currentTheme = "light";
  let currentDevice = "laptop";
  const onLanguageChangedCallbacks = [];

  function t(key) {
    return (TRANSLATIONS[currentLang] && TRANSLATIONS[currentLang][key]) || TRANSLATIONS.vi[key] || key;
  }

  function formatDateYMD(dateObj) {
    const y = dateObj.getFullYear();
    const m = String(dateObj.getMonth() + 1).padStart(2, "0");
    const d = String(dateObj.getDate()).padStart(2, "0");
    return `${y}-${m}-${d}`;
  }

  function parseYMD(ymd) {
    if (!ymd || !/^\d{4}-\d{2}-\d{2}$/.test(ymd)) return null;
    const [y, m, d] = ymd.split("-").map(Number);
    return new Date(y, m - 1, d);
  }

  function addDays(base, days) {
    return new Date(base.getFullYear(), base.getMonth(), base.getDate() + days);
  }

  function addMonths(base, months) {
    return new Date(base.getFullYear(), base.getMonth() + months, base.getDate());
  }

  function detectNativeDeviceMode() {
    const narrowScreen = window.innerWidth <= 820;
    const coarseTabletOrPhone =
      typeof window.matchMedia === "function" &&
      window.matchMedia("(pointer: coarse)").matches &&
      window.innerWidth <= 1024;
    const mobileUA = /Android|webOS|iPhone|iPod|BlackBerry|IEMobile|Opera Mini/i.test(navigator.userAgent || "");
    return narrowScreen || coarseTabletOrPhone || mobileUA ? "mobile" : "laptop";
  }

  function updateDeviceUI() {
    const label = document.getElementById("device-label");
    const mobileLabel = document.querySelector(".device-label-mobile");
    const desktopBtn = document.getElementById("device-toggle");
    const mobileBtn = document.getElementById("mobile-device-toggle");

    const modeName = currentDevice === "mobile" ? t("device.mobile") : t("device.laptop");
    if (label) label.textContent = modeName;
    if (mobileLabel) {
      mobileLabel.textContent = currentLang === "en" ? `View: ${modeName}` : `Chế độ: ${modeName}`;
    }
    const nextHint =
      currentDevice === "mobile"
        ? currentLang === "en"
          ? "Switch to Laptop layout"
          : "Chuyển sang giao diện Laptop"
        : currentLang === "en"
          ? "Switch to Phone layout"
          : "Chuyển sang giao diện Điện thoại";

    [desktopBtn, mobileBtn].forEach((btn) => {
      if (btn) {
        btn.setAttribute("aria-pressed", String(currentDevice === "mobile"));
        btn.setAttribute("aria-label", nextHint);
        btn.title = nextHint;
      }
    });
  }

  function applyDeviceMode(mode) {
    currentDevice = mode === "mobile" ? "mobile" : "laptop";
    document.documentElement.setAttribute("data-device", currentDevice);
    updateDeviceUI();
    window.requestAnimationFrame(() => updateNavIndicator());
  }

  function initDeviceMode() {
    let lastNative = detectNativeDeviceMode();
    applyDeviceMode(lastNative);

    const toggleDevice = () => {
      applyDeviceMode(currentDevice === "mobile" ? "laptop" : "mobile");
    };

    const desktopBtn = document.getElementById("device-toggle");
    const mobileBtn = document.getElementById("mobile-device-toggle");
    if (desktopBtn) desktopBtn.addEventListener("click", toggleDevice);
    if (mobileBtn) mobileBtn.addEventListener("click", toggleDevice);

    // Update automatically only when actual viewport crosses laptop <-> phone threshold
    window.addEventListener("resize", () => {
      const nextNative = detectNativeDeviceMode();
      if (nextNative !== lastNative) {
        lastNative = nextNative;
        applyDeviceMode(nextNative);
      }
    });
  }

  /* =========================================================
     THEME TOGGLE (LIGHT / DARK)
  ========================================================= */
  function updateThemeUI() {
    const label = document.getElementById("theme-label");
    const mobileLabel = document.querySelector(".theme-label-mobile");
    const desktopBtn = document.getElementById("theme-toggle");
    const mobileBtn = document.getElementById("mobile-theme-toggle");

    const text = currentTheme === "dark" ? t("theme.dark") : t("theme.light");
    if (label) label.textContent = text;
    if (mobileLabel) mobileLabel.textContent = `${t("theme.light")} / ${t("theme.dark")}: ${text}`;
    [desktopBtn, mobileBtn].forEach((btn) => {
      if (btn) btn.setAttribute("aria-pressed", String(currentTheme === "dark"));
    });
  }

  function applyTheme(theme) {
    currentTheme = theme === "dark" ? "dark" : "light";
    document.documentElement.setAttribute("data-theme", currentTheme);
    try {
      localStorage.setItem(THEME_STORAGE_KEY, currentTheme);
    } catch {
      // Ignore storage errors
    }
    updateThemeUI();
  }

  function initThemeToggle() {
    let initial = "light";
    try {
      const saved = localStorage.getItem(THEME_STORAGE_KEY);
      if (saved === "light" || saved === "dark") {
        initial = saved;
      }
    } catch {
      // Default to light mode
    }
    applyTheme(initial);

    const toggle = () => applyTheme(currentTheme === "dark" ? "light" : "dark");
    const desktopBtn = document.getElementById("theme-toggle");
    const mobileBtn = document.getElementById("mobile-theme-toggle");
    if (desktopBtn) desktopBtn.addEventListener("click", toggle);
    if (mobileBtn) mobileBtn.addEventListener("click", toggle);
  }

  /* =========================================================
     LANGUAGE SWITCH
  ========================================================= */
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
      ["reader-input", "reader.placeholder"],
      ["today-quick-title", "today.quickPlaceholder"],
      ["task-paste-raw", "import.pastePlaceholder"],
      ["cf-amount", "cf.amountPlaceholder"],
      ["cf-title", "cf.titlePlaceholder"],
      ["cf-note", "cf.notePlaceholder"],
      ["cf-search", "cf.searchPlaceholder"],
      ["tr-input", "tr.placeholder"]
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

    updateThemeUI();
    updateDeviceUI();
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

    const desktopQuery = window.matchMedia("(min-width: 1181px)");
    const handleViewportChange = (e) => {
      if (e.matches) setOpen(false);
    };
    if (desktopQuery.addEventListener) {
      desktopQuery.addEventListener("change", handleViewportChange);
    } else {
      window.addEventListener("resize", () => {
        if (window.innerWidth > 1180) setOpen(false);
      });
    }
  }

  /* =========================================================
     MODAL HELPER
  ========================================================= */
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

  /* =========================================================
     SHARED DOCUMENT & MULTI-FONT IMAGE OCR EXTRACTOR
  ========================================================= */
  let tesseractScriptPromise = null;
  const ocrWorkersCache = new Map();
  let ocrMutexQueue = Promise.resolve();

  function runWithOcrMutex(taskFn) {
    const next = ocrMutexQueue.then(taskFn, taskFn);
    ocrMutexQueue = next.catch(() => {});
    return next;
  }

  function loadExternalScript(src, timeoutMs = 15000) {
    return new Promise((resolve, reject) => {
      const s = document.createElement("script");
      s.src = src;
      s.async = true;
      s.crossOrigin = "anonymous";
      const timer = window.setTimeout(() => {
        s.remove();
        reject(new Error(`Timeout loading ${src}`));
      }, timeoutMs);
      s.onload = () => {
        window.clearTimeout(timer);
        resolve();
      };
      s.onerror = () => {
        window.clearTimeout(timer);
        s.remove();
        reject(new Error(`Failed to load ${src}`));
      };
      document.head.appendChild(s);
    });
  }

  async function ensureTesseractLoaded() {
    if (window.Tesseract && typeof window.Tesseract.createWorker === "function") {
      return window.Tesseract;
    }
    if (!tesseractScriptPromise) {
      tesseractScriptPromise = (async () => {
        const cdns = [
          "https://cdn.jsdelivr.net/npm/tesseract.js@5/dist/tesseract.min.js",
          "https://unpkg.com/tesseract.js@5/dist/tesseract.min.js"
        ];
        for (const url of cdns) {
          try {
            await loadExternalScript(url, 15000);
            if (window.Tesseract && typeof window.Tesseract.createWorker === "function") {
              return window.Tesseract;
            }
          } catch {
            // Try fallback CDN
          }
        }
        tesseractScriptPromise = null;
        const err = new Error("OCR CDN unavailable");
        err.isOcrLoadError = true;
        throw err;
      })();
    }
    return tesseractScriptPromise;
  }

  async function getSharedOcrWorker(langSpec, onLog) {
    const Tesseract = await ensureTesseractLoaded();
    const key = Array.isArray(langSpec) ? langSpec.join("+") : String(langSpec || "eng");
    if (!ocrWorkersCache.has(key)) {
      const workerInit = (async () => {
        // Use valid Tesseract.js v5 defaults without custom broken corePath filenames
        const attempts = [
          { workerBlobURL: true },
          { workerPath: "https://cdn.jsdelivr.net/npm/tesseract.js@5/dist/worker.min.js", workerBlobURL: true },
          { workerPath: "https://unpkg.com/tesseract.js@5/dist/worker.min.js", workerBlobURL: true }
        ];

        let lastErr = null;
        for (const opts of attempts) {
          try {
            const worker = await Tesseract.createWorker(langSpec, 1, {
              ...opts,
              logger: (m) => {
                if (typeof onLog === "function" && m) onLog(m);
              }
            });
            await worker.setParameters({
              tessedit_pageseg_mode: "3",
              preserve_interword_spaces: "1"
            });
            return worker;
          } catch (e) {
            lastErr = e;
          }
        }
        // Final fallback: single fast English language pack if multi-lang traineddata failed
        if (key !== "eng") {
          const workerEn = await Tesseract.createWorker("eng", 1, {
            workerBlobURL: true,
            logger: (m) => {
              if (typeof onLog === "function" && m) onLog(m);
            }
          });
          await workerEn.setParameters({ tessedit_pageseg_mode: "3", preserve_interword_spaces: "1" });
          return workerEn;
        }
        throw lastErr || new Error("OCR Worker init failed");
      })().catch((err) => {
        ocrWorkersCache.delete(key);
        const wrapped = err instanceof Error ? err : new Error(String(err));
        wrapped.isOcrLoadError = true;
        throw wrapped;
      });
      ocrWorkersCache.set(key, workerInit);
    }
    return ocrWorkersCache.get(key);
  }

  function preprocessImageForOcr(file) {
    return new Promise((resolve, reject) => {
      const url = URL.createObjectURL(file);
      const img = new Image();
      img.onload = () => {
        try {
          const natW = img.naturalWidth || img.width;
          const natH = img.naturalHeight || img.height;
          const maxDim = Math.max(natW, natH);
          let scale = 1;
          if (natW < 1300) {
            scale = Math.min(2.4, 1500 / Math.max(natW, 1));
          }
          if (maxDim * scale > 2200) {
            scale = 2200 / maxDim;
          }
          const w = Math.max(1, Math.round(natW * scale));
          const h = Math.max(1, Math.round(natH * scale));

          // Tiny crisp dataURL thumbnail so Blob URL can be revoked immediately
          const tScale = Math.min(1, 144 / Math.max(natW, natH));
          const tCanvas = document.createElement("canvas");
          tCanvas.width = Math.max(1, Math.round(natW * tScale));
          tCanvas.height = Math.max(1, Math.round(natH * tScale));
          tCanvas.getContext("2d").drawImage(img, 0, 0, tCanvas.width, tCanvas.height);
          const thumbDataUrl = tCanvas.toDataURL("image/jpeg", 0.82);

          const buildCanvas = (forceInvert = false) => {
            const canvas = document.createElement("canvas");
            canvas.width = w;
            canvas.height = h;
            const ctx = canvas.getContext("2d", { willReadFrequently: true });
            ctx.fillStyle = "#ffffff";
            ctx.fillRect(0, 0, w, h);
            ctx.imageSmoothingEnabled = true;
            ctx.imageSmoothingQuality = "high";
            ctx.drawImage(img, 0, 0, w, h);

            const imgData = ctx.getImageData(0, 0, w, h);
            const data = imgData.data;
            const lum = new Uint8Array(w * h);
            const hist = new Uint32Array(256);

            for (let i = 0, p = 0; i < data.length; i += 4, p += 1) {
              const l = Math.round(0.299 * data[i] + 0.587 * data[i + 1] + 0.114 * data[i + 2]);
              lum[p] = l;
              hist[l] += 1;
            }

            const total = w * h;
            const lowCut = Math.floor(total * 0.04);
            const highCut = Math.floor(total * 0.96);
            let cum = 0;
            let minL = 0;
            let maxL = 255;
            let medianL = 128;
            let foundLow = false;
            let foundMed = false;
            for (let v = 0; v < 256; v += 1) {
              cum += hist[v];
              if (!foundLow && cum >= lowCut) {
                minL = v;
                foundLow = true;
              }
              if (!foundMed && cum >= total * 0.5) {
                medianL = v;
                foundMed = true;
              }
              if (cum >= highCut) {
                maxL = v;
                break;
              }
            }

            const autoInvert = medianL < 120 ? !forceInvert : forceInvert;
            const range = Math.max(24, maxL - minL);
            for (let i = 0, p = 0; i < data.length; i += 4, p += 1) {
              let norm = Math.round(((lum[p] - minL) * 255) / range);
              if (norm < 0) norm = 0;
              if (norm > 255) norm = 255;
              if (autoInvert) norm = 255 - norm;
              const clean = norm > 215 ? 255 : norm < 40 ? 0 : norm;
              data[i] = clean;
              data[i + 1] = clean;
              data[i + 2] = clean;
              data[i + 3] = 255;
            }
            ctx.putImageData(imgData, 0, 0);
            return canvas;
          };

          const primaryCanvas = buildCanvas(false);
          const invertedCanvas = buildCanvas(true);
          URL.revokeObjectURL(url);
          resolve({ thumbDataUrl, natW, natH, primaryCanvas, invertedCanvas });
        } catch (err) {
          URL.revokeObjectURL(url);
          reject(err);
        }
      };
      img.onerror = () => {
        URL.revokeObjectURL(url);
        reject(new Error("Invalid image"));
      };
      img.src = url;
    });
  }

  function readUint16LE(bytes, off) {
    return bytes[off] | (bytes[off + 1] << 8);
  }

  function readUint32LE(bytes, off) {
    return (bytes[off] | (bytes[off + 1] << 8) | (bytes[off + 2] << 16) | (bytes[off + 3] << 24)) >>> 0;
  }

  async function inflateBytes(bytes, format) {
    if (typeof DecompressionStream === "undefined") {
      throw new Error("DecompressionStream unavailable");
    }
    const ds = new DecompressionStream(format);
    const stream = new Blob([bytes]).stream().pipeThrough(ds);
    const buf = await new Response(stream).arrayBuffer();
    return new Uint8Array(buf);
  }

  async function unzipEntries(arrayBuffer) {
    const bytes = new Uint8Array(arrayBuffer);
    const files = new Map();
    let eocdOffset = -1;
    for (let i = bytes.length - 22; i >= Math.max(0, bytes.length - 65558); i -= 1) {
      if (bytes[i] === 0x50 && bytes[i + 1] === 0x4b && bytes[i + 2] === 0x05 && bytes[i + 3] === 0x06) {
        eocdOffset = i;
        break;
      }
    }
    if (eocdOffset === -1) return files;
    const cdOffset = readUint32LE(bytes, eocdOffset + 16);
    const totalEntries = readUint16LE(bytes, eocdOffset + 10);
    let ptr = cdOffset;
    const td = new TextDecoder("utf-8");

    for (let idx = 0; idx < totalEntries && ptr + 46 <= bytes.length; idx += 1) {
      if (readUint32LE(bytes, ptr) !== 0x02014b50) break;
      const method = readUint16LE(bytes, ptr + 10);
      const compSize = readUint32LE(bytes, ptr + 20);
      const nameLen = readUint16LE(bytes, ptr + 28);
      const extraLen = readUint16LE(bytes, ptr + 30);
      const commentLen = readUint16LE(bytes, ptr + 32);
      const localOffset = readUint32LE(bytes, ptr + 42);
      const name = td.decode(bytes.subarray(ptr + 46, ptr + 46 + nameLen));
      ptr += 46 + nameLen + extraLen + commentLen;

      if (readUint32LE(bytes, localOffset) === 0x04034b50) {
        const lNameLen = readUint16LE(bytes, localOffset + 26);
        const lExtraLen = readUint16LE(bytes, localOffset + 28);
        const dataStart = localOffset + 30 + lNameLen + lExtraLen;
        const compressed = bytes.subarray(dataStart, dataStart + compSize);
        if (method === 0) {
          files.set(name, compressed);
        } else if (method === 8) {
          try {
            files.set(name, await inflateBytes(compressed, "deflate-raw"));
          } catch {
            // Skip unreadable entry
          }
        }
      }
    }
    return files;
  }

  async function extractTextFromDocxBuffer(arrayBuffer) {
    const zip = await unzipEntries(arrayBuffer);
    const docBytes = zip.get("word/document.xml");
    if (!docBytes) return "";
    const xmlStr = new TextDecoder("utf-8").decode(docBytes);
    const xml = new DOMParser().parseFromString(xmlStr, "application/xml");
    const lines = [];
    const body = xml.getElementsByTagName("w:body")[0] || xml.documentElement;
    Array.from(body.children).forEach((child) => {
      if (child.localName === "p") {
        const txt = Array.from(child.getElementsByTagName("w:t"))
          .map((n) => n.textContent || "")
          .join("")
          .trim();
        if (txt) lines.push(txt);
      } else if (child.localName === "tbl") {
        Array.from(child.getElementsByTagName("w:tr")).forEach((tr) => {
          const cells = Array.from(tr.getElementsByTagName("w:tc")).map((tc) =>
            Array.from(tc.getElementsByTagName("w:t"))
              .map((n) => n.textContent || "")
              .join(" ")
              .trim()
          );
          const rowLine = cells.filter(Boolean).join(" | ");
          if (rowLine) lines.push(rowLine);
        });
      }
    });
    return lines.join("\n");
  }

  function excelSerialToYMD(serial) {
    const n = Number(serial);
    if (!Number.isFinite(n) || n < 35000 || n > 65000) return null;
    const d = new Date(Math.round((n - 25569) * 86400000));
    return `${d.getUTCFullYear()}-${String(d.getUTCMonth() + 1).padStart(2, "0")}-${String(d.getUTCDate()).padStart(2, "0")}`;
  }

  async function extractTextFromXlsxBuffer(arrayBuffer) {
    const zip = await unzipEntries(arrayBuffer);
    const td = new TextDecoder("utf-8");
    const sharedStrings = [];
    if (zip.has("xl/sharedStrings.xml")) {
      const ssXml = new DOMParser().parseFromString(td.decode(zip.get("xl/sharedStrings.xml")), "application/xml");
      Array.from(ssXml.getElementsByTagName("si")).forEach((si) => {
        const txt = Array.from(si.getElementsByTagName("t"))
          .map((n) => n.textContent || "")
          .join("");
        sharedStrings.push(txt);
      });
    }
    const sheetName = Array.from(zip.keys()).find((k) => /^xl\/worksheets\/sheet\d+\.xml$/i.test(k));
    if (!sheetName) return "";
    const sheetXml = new DOMParser().parseFromString(td.decode(zip.get(sheetName)), "application/xml");
    const rows = [];
    Array.from(sheetXml.getElementsByTagName("row")).forEach((rowNode) => {
      const cells = Array.from(rowNode.getElementsByTagName("c")).map((c) => {
        const type = c.getAttribute("t") || "";
        if (type === "inlineStr") {
          return Array.from(c.getElementsByTagName("t"))
            .map((n) => n.textContent || "")
            .join("")
            .trim();
        }
        const vNode = c.getElementsByTagName("v")[0];
        const v = vNode ? vNode.textContent || "" : "";
        if (type === "s") return (sharedStrings[Number(v)] || "").trim();
        return excelSerialToYMD(v) || v.trim();
      });
      const cleanRow = cells.filter(Boolean).join("\t");
      if (cleanRow) rows.push(cleanRow);
    });
    return rows.join("\n");
  }

  function decodePdfStringLiterals(content) {
    const pieces = [];
    const regex = /\(([^()\\]*(?:\\.[^()\\]*)*)\)\s*(?:Tj|'|")|\[([^\]]+)\]\s*TJ/g;
    let match;
    while ((match = regex.exec(content)) !== null) {
      const block = match[1] !== undefined ? match[1] : match[2];
      const innerStrings =
        match[2] !== undefined ? Array.from(block.matchAll(/\(([^()\\]*(?:\\.[^()\\]*)*)\)/g)).map((m) => m[1]) : [block];
      const decoded = innerStrings
        .map((s) => s.replace(/\\([nrtbf()\\])/g, (_, ch) => ({ n: "\n", r: "\r", t: "\t", b: "\b", f: "\f" }[ch] || ch)))
        .join("");
      if (decoded.trim()) pieces.push(decoded.trim());
    }
    return pieces.join("\n");
  }

  async function extractTextFromPdfBuffer(arrayBuffer) {
    const bytes = new Uint8Array(arrayBuffer);
    const latin1 = new TextDecoder("latin1").decode(bytes);
    const extracted = [];
    const direct = decodePdfStringLiterals(latin1);
    if (direct) extracted.push(direct);

    const streamRegex = /<<([\s\S]*?)>>\s*stream\r?\n([\s\S]*?)\r?\n?endstream/g;
    let m;
    while ((m = streamRegex.exec(latin1)) !== null) {
      if (!/FlateDecode/i.test(m[1])) continue;
      const startIdx = m.index + m[0].indexOf("stream") + 6 + (latin1[m.index + m[0].indexOf("stream") + 6] === "\r" ? 2 : 1);
      const rawEndIdx = m.index + m[0].lastIndexOf("endstream");
      if (rawEndIdx <= startIdx) continue;
      try {
        const out = await inflateBytes(bytes.subarray(startIdx, rawEndIdx), "deflate");
        const txt = new TextDecoder("utf-8", { fatal: false }).decode(out);
        const lit = decodePdfStringLiterals(txt);
        if (lit) extracted.push(lit);
      } catch {
        // Skip invalid stream
      }
    }

    const joined = extracted.join("\n").trim();
    const printableRatio = joined
      ? joined.replace(/[^\p{L}\p{N}\s.,:/\-–|()]/gu, "").length / Math.max(joined.length, 1)
      : 0;
    return printableRatio > 0.55 ? joined : "";
  }

  async function extractTextFromSourceFile(file, { ocrLangs = ["vie", "eng"], onProgress } = {}) {
    const name = file.name || "";
    const ext = name.includes(".") ? name.split(".").pop().toLowerCase() : "";
    const isImage = (file.type && file.type.startsWith("image/")) || /^(png|jpg|jpeg|webp|bmp|gif)$/.test(ext);

    if (isImage) {
      if (onProgress) {
        onProgress(
          currentLang === "en" ? "Preprocessing photo for multi-font OCR..." : "Đang tăng nét & chuẩn hóa chữ đa font...",
          10
        );
      }
      const prepared = await preprocessImageForOcr(file);
      const text = await runWithOcrMutex(async () => {
        const worker = await getSharedOcrWorker(ocrLangs, (m) => {
          if (!onProgress || !m) return;
          if (m.status === "recognizing text" && typeof m.progress === "number") {
            onProgress(
              currentLang === "en" ? "Recognizing text in image..." : "Đang nhận diện chữ trên ảnh...",
              24 + m.progress * 64
            );
          } else if (m.status) {
            onProgress(
              currentLang === "en" ? "Loading OCR language model..." : "Đang tải mô hình nhận diện chữ...",
              18
            );
          }
        });

        const res1 = await worker.recognize(prepared.primaryCanvas);
        let best = (res1?.data?.text || "").trim();
        const conf1 = Number(res1?.data?.confidence || 0);
        if (best.length < 15 || conf1 < 48) {
          if (onProgress) {
            onProgress(
              currentLang === "en" ? "Running contrast-inverted pass..." : "Đang quét lại chế độ đảo tương phản...",
              90
            );
          }
          const res2 = await worker.recognize(prepared.invertedCanvas);
          const alt = (res2?.data?.text || "").trim();
          const conf2 = Number(res2?.data?.confidence || 0);
          if (alt && (alt.length > best.length * 1.2 || conf2 > conf1 + 10)) {
            best = alt;
          }
        }
        return best;
      });
      if (onProgress) {
        onProgress(currentLang === "en" ? "OCR completed!" : "Nhận diện ảnh hoàn tất!", 100);
      }
      return {
        isImage: true,
        ext,
        text,
        thumbDataUrl: prepared.thumbDataUrl,
        natW: prepared.natW,
        natH: prepared.natH
      };
    }

    if (ext === "docx") {
      return { isImage: false, ext, text: await extractTextFromDocxBuffer(await file.arrayBuffer()) };
    }
    if (ext === "xlsx") {
      return { isImage: false, ext, text: await extractTextFromXlsxBuffer(await file.arrayBuffer()) };
    }
    if (ext === "pdf") {
      return { isImage: false, ext, text: await extractTextFromPdfBuffer(await file.arrayBuffer()), isPdf: true };
    }
    if (ext === "html" || ext === "htm" || ext === "xml") {
      const rawHtml = await file.text();
      const doc = new DOMParser().parseFromString(rawHtml, "text/html");
      return {
        isImage: false,
        ext,
        text: doc.body ? doc.body.innerText || doc.body.textContent || "" : rawHtml
      };
    }
    return { isImage: false, ext, text: await file.text() };
  }

  /* =========================================================
     PHYSICAL CALENDAR, TODAY BRIEFING & SCHEDULE PLANNER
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
    const presetButtons = Array.from(document.querySelectorAll(".quick-date-pills .quick-chip"));

    const statToday = document.getElementById("stat-today-tasks");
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

    // Today banner & modal nodes
    const todayBannerMonth = document.getElementById("today-banner-month");
    const todayBannerDay = document.getElementById("today-banner-day");
    const todayBannerWeekday = document.getElementById("today-banner-weekday");
    const todayAlertHeadline = document.getElementById("today-alert-headline");
    const todayAlertPreview = document.getElementById("today-alert-preview");
    const todayOverdueChip = document.getElementById("today-overdue-chip");
    const todayBtnBadge = document.getElementById("today-btn-badge");
    const heroTodayBadge = document.getElementById("hero-today-badge");
    const openTodayBtn = document.getElementById("open-today-btn");
    const heroTodayBtn = document.getElementById("hero-today-btn");

    // Today modal internals
    const todayModalMonth = document.getElementById("today-modal-month");
    const todayModalDay = document.getElementById("today-modal-day");
    const todayModalSummary = document.getElementById("today-modal-summary");
    const todayOverdueBox = document.getElementById("today-overdue-box");
    const todayModalList = document.getElementById("today-modal-list");
    const todayQuickForm = document.getElementById("today-quick-form");
    const todayQuickTitle = document.getElementById("today-quick-title");
    const todayQuickTime = document.getElementById("today-quick-time");
    const todayJumpCalBtn = document.getElementById("today-jump-cal-btn");

    // Physical calendar nodes
    const calMonthTitle = document.getElementById("cal-month-title");
    const calDaysGrid = document.getElementById("calendar-days-grid");
    const calPrevBtn = document.getElementById("cal-prev-month");
    const calNextBtn = document.getElementById("cal-next-month");
    const calJumpTodayBtn = document.getElementById("cal-jump-today");
    const selectedDayMonthYear = document.getElementById("selected-day-monthyear");
    const selectedDayNum = document.getElementById("selected-day-num");
    const selectedDayRel = document.getElementById("selected-day-rel");
    const selectedDayWeekday = document.getElementById("selected-day-weekday");
    const selectedDaySummary = document.getElementById("selected-day-summary");
    const selectedDayTasksEl = document.getElementById("selected-day-tasks");
    const focusSelectedDayBtn = document.getElementById("focus-selected-day-form");
    const dayImportTrigger = document.getElementById("day-import-trigger");
    const dockTodayBtn = document.getElementById("dock-today-btn");
    const dockTodayBadge = document.getElementById("dock-today-badge");

    // Smart file & Image OCR import nodes
    const smartImportCard = document.getElementById("smart-import-card");
    const taskFileDropzone = document.getElementById("task-file-dropzone");
    const taskFileInput = document.getElementById("task-file-input");
    const taskPasteImageBtn = document.getElementById("task-paste-image-btn");
    const taskPasteToggle = document.getElementById("task-paste-toggle");
    const taskPasteBox = document.getElementById("task-paste-box");
    const taskPasteRaw = document.getElementById("task-paste-raw");
    const taskPasteParseBtn = document.getElementById("task-paste-parse-btn");
    const importOcrProgress = document.getElementById("import-ocr-progress");
    const importOcrStage = document.getElementById("import-ocr-stage");
    const importOcrPct = document.getElementById("import-ocr-pct");
    const importOcrFill = document.getElementById("import-ocr-fill");
    const importImageThumbBox = document.getElementById("import-image-thumb-box");
    const importImageThumb = document.getElementById("import-image-thumb");
    const importImageInfo = document.getElementById("import-image-info");
    const importOcrRawWrap = document.getElementById("import-ocr-raw-wrap");
    const importOcrRawText = document.getElementById("import-ocr-raw-text");
    const ocrReparseBtn = document.getElementById("ocr-reparse-btn");
    const smartImportStatus = document.getElementById("smart-import-status");
    const smartImportPreview = document.getElementById("smart-import-preview");
    const smartImportSummary = document.getElementById("smart-import-summary");
    const smartImportItemsEl = document.getElementById("smart-import-items");
    const smartImportApplyBtn = document.getElementById("smart-import-apply-btn");
    const smartImportClearBtn = document.getElementById("smart-import-clear");

    if (!form || !listEl || !dateInput) return;

    const getTodayYMD = () => formatDateYMD(new Date());
    let editingId = null;
    let activeFilter = "all";
    let selectedDateStr = getTodayYMD();
    let viewYear = new Date().getFullYear();
    let viewMonth = new Date().getMonth();

    const createStarterTasks = () => {
      const now = new Date();
      return [
        {
          id: "seed-today-1",
          title: "Ôn luyện nghe & đọc 1 bài Tiếng Anh (dùng Studio bên dưới)",
          horizon: "this-week",
          priority: "high",
          date: formatDateYMD(now),
          time: "09:00",
          category: "english",
          notes: "Nghe ở tốc độ 0.9x rồi tăng lên 1.1x để luyện phản xạ tự nhiên.",
          done: false,
          createdAt: Date.now()
        },
        {
          id: "seed-today-2",
          title: "Kiểm tra & cập nhật lịch trình tuần này trên quyển lịch",
          horizon: "this-week",
          priority: "medium",
          date: formatDateYMD(now),
          time: "20:30",
          category: "personal",
          notes: "Bấm vào từng ngày trong tháng để ghi chú việc cần làm.",
          done: false,
          createdAt: Date.now() + 1
        },
        {
          id: "seed-week-1",
          title: "Hoàn thiện tính năng & tối ưu giao diện Portfolio cá nhân",
          horizon: "upcoming-weeks",
          priority: "high",
          date: formatDateYMD(addDays(now, 3)),
          time: "14:00",
          category: "project",
          notes: "Kiểm tra hiển thị Sáng/Tối trên điện thoại và cập nhật GitHub.",
          done: false,
          createdAt: Date.now() + 2
        },
        {
          id: "seed-week-2",
          title: "Thực hành cấu trúc dữ liệu & giải thuật (Tree / Graph)",
          horizon: "upcoming-weeks",
          priority: "medium",
          date: formatDateYMD(addDays(now, 7)),
          time: "19:30",
          category: "study",
          notes: "Hoàn thành 5 bài tập luyện tập cuối tuần.",
          done: false,
          createdAt: Date.now() + 3
        },
        {
          id: "seed-month-1",
          title: "Tổng hợp CV & chuẩn bị hồ sơ thực tập tháng tới",
          horizon: "next-month",
          priority: "high",
          date: formatDateYMD(addMonths(now, 1)),
          time: "09:00",
          category: "work",
          notes: "Cập nhật thêm các dự án React/Node.js mới nhất.",
          done: false,
          createdAt: Date.now() + 4
        }
      ];
    };

    const loadTasks = () => {
      try {
        const rawV2 = localStorage.getItem(PLANNER_STORAGE_KEY);
        if (rawV2 !== null) {
          const parsed = JSON.parse(rawV2);
          return Array.isArray(parsed) ? parsed : [];
        }

        // Preserve any user-created tasks from v1 when upgrading to v2
        let customFromV1 = [];
        const rawV1 = localStorage.getItem(PLANNER_STORAGE_KEY_V1);
        if (rawV1) {
          const parsedV1 = JSON.parse(rawV1);
          if (Array.isArray(parsedV1)) {
            customFromV1 = parsedV1.filter((item) => item && !String(item.id || "").startsWith("seed-"));
          }
        }
        const initial = [...customFromV1, ...createStarterTasks()];
        localStorage.setItem(PLANNER_STORAGE_KEY, JSON.stringify(initial));
        return initial;
      } catch {
        return createStarterTasks();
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

    const inferHorizonFromDate = (ymd) => {
      const target = parseYMD(ymd);
      if (!target) return "upcoming-weeks";
      const now = new Date();
      const today = new Date(now.getFullYear(), now.getMonth(), now.getDate());
      const diffDays = Math.round((target - today) / 86400000);
      if (diffDays <= 6) return "this-week";
      if (diffDays <= 24) return "upcoming-weeks";
      if (diffDays <= 45) return "next-month";
      return "upcoming-months";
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
      const target = parseYMD(ymd);
      if (!target) return { text: "", cls: "" };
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
      const dt = parseYMD(ymd);
      if (!dt) return timeStr || "";
      const formatted = dt.toLocaleDateString(currentLang === "en" ? "en-GB" : "vi-VN", {
        weekday: "short",
        day: "2-digit",
        month: "2-digit",
        year: "numeric"
      });
      return timeStr ? `${formatted} · ${timeStr}` : formatted;
    };

    const sortTasksForDay = (a, b) => {
      if (Boolean(a.done) !== Boolean(b.done)) return a.done ? 1 : -1;
      const tA = a.time || "99:99";
      const tB = b.time || "99:99";
      if (tA !== tB) return tA.localeCompare(tB);
      const prioOrder = { high: 0, medium: 1, low: 2 };
      return (prioOrder[a.priority] ?? 1) - (prioOrder[b.priority] ?? 1);
    };

    const resetFormMode = (preserveDate = false) => {
      editingId = null;
      const targetDate = preserveDate && dateInput.value ? dateInput.value : selectedDateStr || getTodayYMD();
      form.reset();
      dateInput.value = targetDate;
      horizonSelect.value = inferHorizonFromDate(targetDate);
      prioritySelect.value = "medium";
      presetButtons.forEach((b) => b.classList.remove("active"));
      if (formHeading) formHeading.textContent = t("planner.formTitle");
      if (submitBtn) submitBtn.textContent = t("planner.addBtn");
      if (cancelEditBtn) cancelEditBtn.hidden = true;
    };

    const todayModal = setupModal({
      backdropId: "today-modal",
      closeBtnId: "today-modal-close",
      onOpen: () => {
        renderTodayModal();
      }
    });

    const beginEditTask = (item) => {
      editingId = item.id;
      titleInput.value = item.title;
      horizonSelect.value = item.horizon || inferHorizonFromDate(item.date);
      prioritySelect.value = item.priority || "medium";
      dateInput.value = item.date || getTodayYMD();
      timeInput.value = item.time || "";
      categorySelect.value = item.category || "study";
      notesInput.value = item.notes || "";
      if (formHeading) formHeading.textContent = t("planner.editFormTitle");
      if (submitBtn) submitBtn.textContent = t("planner.updateBtn");
      if (cancelEditBtn) cancelEditBtn.hidden = false;
      setFeedback("");

      const parsed = parseYMD(item.date);
      if (parsed) {
        selectedDateStr = item.date;
        viewYear = parsed.getFullYear();
        viewMonth = parsed.getMonth();
        renderAll();
      }
      if (todayModal) todayModal.close();
      form.scrollIntoView({ behavior: "smooth", block: "center" });
      titleInput.focus();
    };

    const createTaskCard = (item, { compact = false } = {}) => {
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
        renderAll();
      });

      const content = document.createElement("div");
      content.className = "task-content";

      const titleEl = document.createElement("h4");
      titleEl.className = "task-title";
      titleEl.textContent = item.time && compact ? `[${item.time}] ${item.title}` : item.title;
      content.appendChild(titleEl);

      if (item.notes) {
        const notesEl = document.createElement("p");
        notesEl.className = "task-notes";
        notesEl.textContent = item.notes;
        content.appendChild(notesEl);
      }

      const badges = document.createElement("div");
      badges.className = "task-badges";

      if (!compact) {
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
      }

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
      editBtn.title = currentLang === "en" ? "Edit" : "Sửa";
      editBtn.innerHTML =
        '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 20h9"></path><path d="M16.5 3.5a2.121 2.121 0 0 1 3 3L7 19l-4 1 1-4L16.5 3.5z"></path></svg>';
      editBtn.addEventListener("click", () => beginEditTask(item));

      const delBtn = document.createElement("button");
      delBtn.type = "button";
      delBtn.className = "task-icon-btn delete";
      delBtn.setAttribute("aria-label", "Xóa");
      delBtn.title = currentLang === "en" ? "Delete" : "Xóa";
      delBtn.innerHTML =
        '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="3 6 5 6 21 6"></polyline><path d="M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6"></path><path d="M10 11v6"></path><path d="M14 11v6"></path></svg>';
      delBtn.addEventListener("click", () => {
        tasks = tasks.filter((x) => x.id !== item.id);
        if (editingId === item.id) resetFormMode(true);
        saveTasks();
        renderAll();
      });

      actions.appendChild(editBtn);
      actions.appendChild(delBtn);
      card.appendChild(main);
      card.appendChild(actions);
      return card;
    };

    const renderTodayBriefing = () => {
      const now = new Date();
      const todayYMD = formatDateYMD(now);
      const locale = currentLang === "en" ? "en-GB" : "vi-VN";
      const weekday = now.toLocaleDateString(locale, { weekday: "long" });
      const shortWeekday = now.toLocaleDateString(locale, { weekday: "short" });
      const dd = String(now.getDate()).padStart(2, "0");
      const mm = String(now.getMonth() + 1).padStart(2, "0");
      const yyyy = now.getFullYear();

      if (todayLabel) {
        todayLabel.textContent = now.toLocaleDateString(locale, {
          weekday: "short",
          day: "2-digit",
          month: "2-digit",
          year: "numeric"
        });
      }
      if (todayBannerMonth) {
        todayBannerMonth.textContent = currentLang === "en" ? `M${mm}` : `TH ${mm}`;
      }
      if (todayBannerDay) todayBannerDay.textContent = dd;
      if (todayBannerWeekday) todayBannerWeekday.textContent = shortWeekday;
      if (todayModalMonth) {
        todayModalMonth.textContent = currentLang === "en" ? `${mm} / ${yyyy}` : `TH ${mm} / ${yyyy}`;
      }
      if (todayModalDay) todayModalDay.textContent = dd;

      const todayTasks = tasks.filter((item) => item.date === todayYMD).sort(sortTasksForDay);
      const todayPending = todayTasks.filter((item) => !item.done);
      const todayDoneCount = todayTasks.length - todayPending.length;
      const overduePending = tasks.filter((item) => item.date && item.date < todayYMD && !item.done);

      const badgeText =
        todayPending.length > 0
          ? String(todayPending.length)
          : todayTasks.length > 0
            ? "✓"
            : "0";
      if (todayBtnBadge) todayBtnBadge.textContent = badgeText;
      if (heroTodayBadge) heroTodayBadge.textContent = badgeText;
      if (dockTodayBadge) dockTodayBadge.textContent = badgeText;

      if (todayOverdueChip) {
        if (overduePending.length > 0) {
          todayOverdueChip.hidden = false;
          todayOverdueChip.textContent =
            currentLang === "en"
              ? `Overdue: ${overduePending.length}`
              : `Chưa xong từ hôm trước: ${overduePending.length}`;
        } else {
          todayOverdueChip.hidden = true;
        }
      }

      if (todayAlertHeadline) {
        if (todayTasks.length === 0) {
          todayAlertHeadline.textContent =
            currentLang === "en"
              ? `Today (${weekday}, ${dd}/${mm}): No scheduled tasks yet — click "Today's Tasks" or pick a day to add!`
              : `Hôm nay (${weekday}, ${dd}/${mm}): Chưa có lịch trình nào — bấm nút bên cạnh để thêm việc ngay!`;
        } else if (todayPending.length === 0) {
          todayAlertHeadline.textContent =
            currentLang === "en"
              ? `Awesome! All ${todayTasks.length} task(s) for today (${dd}/${mm}) are completed.`
              : `Tuyệt vời! Bạn đã hoàn thành toàn bộ ${todayTasks.length} việc trong ngày hôm nay (${dd}/${mm}).`;
        } else {
          todayAlertHeadline.textContent =
            currentLang === "en"
              ? `Today (${weekday}, ${dd}/${mm}): ${todayPending.length} task(s) to do (${todayDoneCount}/${todayTasks.length} done).`
              : `Hôm nay (${weekday}, ${dd}/${mm}): Bạn còn ${todayPending.length} việc cần làm (${todayDoneCount}/${todayTasks.length} đã xong).`;
        }
      }

      if (todayAlertPreview) {
        todayAlertPreview.innerHTML = "";
        todayTasks.slice(0, 4).forEach((item) => {
          const pill = document.createElement("button");
          pill.type = "button";
          pill.className = `today-preview-pill${item.done ? " is-done" : ""}`;
          pill.textContent = item.time ? `${item.time} · ${item.title}` : item.title;
          pill.addEventListener("click", () => {
            if (todayModal) todayModal.open(pill);
          });
          todayAlertPreview.appendChild(pill);
        });
      }
    };

    const renderTodayModal = () => {
      if (!todayModalList) return;
      const now = new Date();
      const todayYMD = formatDateYMD(now);
      const dd = String(now.getDate()).padStart(2, "0");
      const mm = String(now.getMonth() + 1).padStart(2, "0");
      const yyyy = now.getFullYear();

      const todayTasks = tasks.filter((item) => item.date === todayYMD).sort(sortTasksForDay);
      const todayPending = todayTasks.filter((item) => !item.done);
      const overduePending = tasks.filter((item) => item.date && item.date < todayYMD && !item.done);

      if (todayModalSummary) {
        todayModalSummary.textContent =
          currentLang === "en"
            ? `${dd}/${mm}/${yyyy} · ${todayPending.length} pending out of ${todayTasks.length} total task(s)`
            : `Ngày ${dd}/${mm}/${yyyy} · Còn ${todayPending.length} / ${todayTasks.length} việc cần hoàn thành`;
      }

      if (todayOverdueBox) {
        if (overduePending.length > 0) {
          todayOverdueBox.hidden = false;
          todayOverdueBox.textContent =
            currentLang === "en"
              ? `Reminder: You also have ${overduePending.length} unfinished task(s) from earlier days.`
              : `Nhắc nhỏ: Bạn còn ${overduePending.length} việc từ các ngày trước chưa đánh dấu xong.`;
        } else {
          todayOverdueBox.hidden = true;
        }
      }

      todayModalList.innerHTML = "";
      if (!todayTasks.length) {
        const empty = document.createElement("div");
        empty.className = "day-sheet-empty";
        empty.textContent = t("today.emptyModal");
        todayModalList.appendChild(empty);
        return;
      }

      todayTasks.forEach((item) => {
        todayModalList.appendChild(createTaskCard(item, { compact: true }));
      });
    };

    const renderCalendarMonth = () => {
      if (!calDaysGrid || !calMonthTitle) return;
      const todayYMD = getTodayYMD();

      if (currentLang === "en") {
        const label = new Date(viewYear, viewMonth, 1).toLocaleDateString("en-US", {
          month: "long",
          year: "numeric"
        });
        calMonthTitle.textContent = label;
      } else {
        calMonthTitle.textContent = `Tháng ${viewMonth + 1}, ${viewYear}`;
      }

      // Build map of tasks by date
      const tasksByDate = new Map();
      tasks.forEach((item) => {
        if (!item.date) return;
        if (!tasksByDate.has(item.date)) tasksByDate.set(item.date, []);
        tasksByDate.get(item.date).push(item);
      });

      const firstOfMonth = new Date(viewYear, viewMonth, 1);
      const startOffset = (firstOfMonth.getDay() + 6) % 7; // Monday = 0
      const daysInMonth = new Date(viewYear, viewMonth + 1, 0).getDate();
      const totalCells = Math.ceil((startOffset + daysInMonth) / 7) * 7;

      calDaysGrid.innerHTML = "";
      for (let idx = 0; idx < totalCells; idx += 1) {
        const cellDate = new Date(viewYear, viewMonth, 1 - startOffset + idx);
        const cellYMD = formatDateYMD(cellDate);
        const isOutside = cellDate.getMonth() !== viewMonth;
        const isToday = cellYMD === todayYMD;
        const isSelected = cellYMD === selectedDateStr;
        const dayTasks = (tasksByDate.get(cellYMD) || []).slice().sort(sortTasksForDay);
        const pending = dayTasks.filter((x) => !x.done);

        const cellBtn = document.createElement("button");
        cellBtn.type = "button";
        cellBtn.className = "cal-day-cell";
        if (isOutside) cellBtn.classList.add("is-outside");
        if (isToday) cellBtn.classList.add("is-today");
        if (isSelected) cellBtn.classList.add("is-selected");
        cellBtn.setAttribute("data-date", cellYMD);
        cellBtn.setAttribute("aria-pressed", String(isSelected));
        cellBtn.setAttribute(
          "aria-label",
          `${cellDate.getDate()}/${cellDate.getMonth() + 1}/${cellDate.getFullYear()} (${dayTasks.length})`
        );

        const topRow = document.createElement("div");
        topRow.className = "cal-day-top";

        const numSpan = document.createElement("span");
        numSpan.className = "cal-day-num";
        numSpan.textContent = String(cellDate.getDate());
        topRow.appendChild(numSpan);

        if (dayTasks.length > 0) {
          const countSpan = document.createElement("span");
          countSpan.className = "cal-day-count";
          countSpan.textContent = pending.length > 0 ? String(pending.length) : "✓";
          topRow.appendChild(countSpan);
        }
        cellBtn.appendChild(topRow);

        if (dayTasks.length > 0) {
          const dotsRow = document.createElement("div");
          dotsRow.className = "cal-day-dots";
          dayTasks.slice(0, 4).forEach((dtTask) => {
            const dot = document.createElement("span");
            dot.className = `cal-dot ${dtTask.done ? "done" : dtTask.priority || "medium"}`;
            dotsRow.appendChild(dot);
          });
          cellBtn.appendChild(dotsRow);

          const snippet = document.createElement("div");
          snippet.className = "cal-day-snippet";
          snippet.textContent = (pending[0] || dayTasks[0]).title;
          cellBtn.appendChild(snippet);
        }

        cellBtn.addEventListener("click", () => {
          selectedDateStr = cellYMD;
          viewYear = cellDate.getFullYear();
          viewMonth = cellDate.getMonth();
          if (!editingId) {
            dateInput.value = cellYMD;
            horizonSelect.value = inferHorizonFromDate(cellYMD);
            presetButtons.forEach((b) => b.classList.remove("active"));
          }
          renderAll();
        });

        calDaysGrid.appendChild(cellBtn);
      }
    };

    const renderSelectedDaySheet = () => {
      if (!selectedDayTasksEl) return;
      const dt = parseYMD(selectedDateStr) || new Date();
      const dd = String(dt.getDate()).padStart(2, "0");
      const mm = String(dt.getMonth() + 1).padStart(2, "0");
      const yyyy = dt.getFullYear();
      const locale = currentLang === "en" ? "en-GB" : "vi-VN";

      if (selectedDayMonthYear) {
        selectedDayMonthYear.textContent = currentLang === "en" ? `${mm} / ${yyyy}` : `TH ${mm} / ${yyyy}`;
      }
      if (selectedDayNum) selectedDayNum.textContent = dd;
      if (selectedDayWeekday) {
        selectedDayWeekday.textContent = dt.toLocaleDateString(locale, { weekday: "long" });
      }
      if (selectedDayRel) {
        const cd = getCountdownInfo(selectedDateStr, false);
        selectedDayRel.textContent = cd.text || `${dd}/${mm}`;
      }

      const dayTasks = tasks.filter((item) => item.date === selectedDateStr).sort(sortTasksForDay);
      const pendingCount = dayTasks.filter((item) => !item.done).length;

      if (selectedDaySummary) {
        if (currentLang === "en") {
          selectedDaySummary.textContent = `${dayTasks.length} scheduled · ${pendingCount} pending`;
        } else {
          selectedDaySummary.textContent = `${dayTasks.length} lịch trình · Còn ${pendingCount} việc chưa xong`;
        }
      }

      selectedDayTasksEl.innerHTML = "";
      if (!dayTasks.length) {
        const empty = document.createElement("div");
        empty.className = "day-sheet-empty";
        empty.textContent = t("cal.dayEmpty");
        selectedDayTasksEl.appendChild(empty);
        return;
      }

      dayTasks.forEach((item) => {
        selectedDayTasksEl.appendChild(createTaskCard(item, { compact: true }));
      });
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

      monthFilter.value = sortedMonths.includes(currentVal) ? currentVal : "all";
    };

    const renderStats = () => {
      const todayYMD = getTodayYMD();
      const total = tasks.length;
      const todayPendingCount = tasks.filter((item) => !item.done && item.date === todayYMD).length;
      const weekCount = tasks.filter(
        (item) => !item.done && (item.horizon === "this-week" || item.horizon === "upcoming-weeks")
      ).length;
      const monthCount = tasks.filter(
        (item) => !item.done && (item.horizon === "next-month" || item.horizon === "upcoming-months")
      ).length;
      const doneCount = tasks.filter((item) => item.done).length;
      const pct = total ? Math.round((doneCount / total) * 100) : 0;

      if (statToday) statToday.textContent = String(todayPendingCount);
      if (statWeek) statWeek.textContent = String(weekCount);
      if (statMonth) statMonth.textContent = String(monthCount);
      if (statDone) statDone.textContent = `${pct}%`;
      if (progressFill) progressFill.style.width = `${pct}%`;
    };

    const renderTasksList = () => {
      const todayYMD = getTodayYMD();
      const query = (searchInput?.value || "").trim().toLowerCase();
      const monthVal = monthFilter?.value || "all";

      const filtered = tasks
        .filter((item) => {
          if (activeFilter === "today") return item.date === todayYMD;
          if (activeFilter === "selected-day") return item.date === selectedDateStr;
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
          const dateCmp = (a.date || "9999-99-99").localeCompare(b.date || "9999-99-99");
          if (dateCmp !== 0) return dateCmp;
          return (a.time || "99:99").localeCompare(b.time || "99:99");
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
        listEl.appendChild(createTaskCard(item, { compact: false }));
      });
    };

    const renderAll = () => {
      renderTodayBriefing();
      renderStats();
      refreshMonthDropdown();
      renderCalendarMonth();
      renderSelectedDaySheet();
      renderTasksList();
      const todayBackdrop = document.getElementById("today-modal");
      if (todayBackdrop && !todayBackdrop.hidden) {
        renderTodayModal();
      }
    };

    // Quick preset buttons on form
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

        const ymd = formatDateYMD(targetDate);
        dateInput.value = ymd;
        horizonSelect.value = horizon;
        selectedDateStr = ymd;
        viewYear = targetDate.getFullYear();
        viewMonth = targetDate.getMonth();
        presetButtons.forEach((b) => b.classList.toggle("active", b === btn));
        renderAll();
      });
    });

    // Calendar navigation
    if (calPrevBtn) {
      calPrevBtn.addEventListener("click", () => {
        viewMonth -= 1;
        if (viewMonth < 0) {
          viewMonth = 11;
          viewYear -= 1;
        }
        renderCalendarMonth();
      });
    }

    if (calNextBtn) {
      calNextBtn.addEventListener("click", () => {
        viewMonth += 1;
        if (viewMonth > 11) {
          viewMonth = 0;
          viewYear += 1;
        }
        renderCalendarMonth();
      });
    }

    if (calJumpTodayBtn) {
      calJumpTodayBtn.addEventListener("click", () => {
        const now = new Date();
        selectedDateStr = formatDateYMD(now);
        viewYear = now.getFullYear();
        viewMonth = now.getMonth();
        if (!editingId) {
          dateInput.value = selectedDateStr;
          horizonSelect.value = "this-week";
        }
        renderAll();
      });
    }

    if (focusSelectedDayBtn) {
      focusSelectedDayBtn.addEventListener("click", () => {
        if (!editingId) {
          dateInput.value = selectedDateStr;
          horizonSelect.value = inferHorizonFromDate(selectedDateStr);
        }
        form.scrollIntoView({ behavior: "smooth", block: "center" });
        titleInput.focus();
      });
    }

    // Open Today's Tasks popup button (Hero + Banner + Mobile Dock)
    [openTodayBtn, heroTodayBtn, dockTodayBtn].forEach((btn) => {
      if (btn && todayModal) {
        btn.addEventListener("click", () => todayModal.open(btn));
      }
    });

    /* =========================================================
       SMART FILE IMPORT & AUTO-DETECT ENGINE
    ========================================================= */
    let stagedImportItems = [];

    const setImportStatus = (msg, isError = false) => {
      if (!smartImportStatus) return;
      if (!msg) {
        smartImportStatus.hidden = true;
        smartImportStatus.textContent = "";
        smartImportStatus.classList.remove("is-error");
        return;
      }
      smartImportStatus.hidden = false;
      smartImportStatus.textContent = msg;
      smartImportStatus.classList.toggle("is-error", isError);
    };

    const normalizeTitleKey = (str) =>
      String(str || "")
        .toLowerCase()
        .normalize("NFD")
        .replace(/[\u0300-\u036f]/g, "")
        .replace(/[^a-z0-9]+/g, " ")
        .trim();

    const makeValidYMD = (y, m, d) => {
      const year = Number(y);
      const month = Number(m);
      const day = Number(d);
      if (month < 1 || month > 12 || day < 1 || day > 31) return null;
      const dt = new Date(year, month - 1, day);
      if (dt.getFullYear() !== year || dt.getMonth() !== month - 1 || dt.getDate() !== day) return null;
      return formatDateYMD(dt);
    };

    const inferYearForMonthDay = (month, day) => {
      let y = viewYear;
      const now = new Date();
      if (now.getMonth() >= 10 && month <= 2 && viewYear === now.getFullYear()) {
        y = now.getFullYear() + 1;
      }
      return makeValidYMD(y, month, day);
    };

    const setOcrProgress = (visible, stageText = "", pct = 0) => {
      if (!importOcrProgress) return;
      importOcrProgress.hidden = !visible;
      if (!visible) return;
      const safePct = Math.max(0, Math.min(100, Math.round(pct)));
      if (importOcrStage) importOcrStage.textContent = stageText;
      if (importOcrPct) importOcrPct.textContent = `${safePct}%`;
      if (importOcrFill) importOcrFill.style.width = `${safePct}%`;
    };

    const normalizeOcrTextNoise = (raw) =>
      String(raw || "")
        .replace(/\r\n/g, "\n")
        // Normalize spaced date separators like "28 / 12 / 2026"
        .replace(/(\d{1,2})\s*([/.-])\s*(\d{1,2})\s*\2\s*(\d{2,4})/g, "$1$2$3$2$4")
        .replace(/(\d{1,2})\s*([/.-])\s*(\d{1,2})/g, "$1$2$3")
        // Fix common OCR confusion in time/date digit runs (O->0, l/I->1 adjacent to digits)
        .replace(/(\d)([Oo])(\d)/g, "$10$3")
        .replace(/(\d)([lI|])(\d)/g, "$11$3")
        .replace(/(\d{1,2})\s*:\s*([0-5]\d)/g, "$1:$2");

    const extractDateFromSegment = (text) => {
      let working = ` ${normalizeOcrTextNoise(text)} `;
      let foundDate = null;

      // 1. YYYY-MM-DD or YYYY/MM/DD
      const isoMatch = working.match(/(?:^|[\s([,;:|])(\d{4})[-/.](\d{1,2})[-/.](\d{1,2})(?=$|[\s)\],.;:|])/);
      if (isoMatch) {
        foundDate = makeValidYMD(isoMatch[1], isoMatch[2], isoMatch[3]);
        if (foundDate) working = working.replace(isoMatch[0], " ");
      }

      // 2. DD/MM/YYYY or DD-MM-YYYY or DD.MM.YYYY (or 2-digit year e.g. 28/12/26)
      if (!foundDate) {
        const dmyFull = working.match(
          /(?:^|[\s([,;:|])(?:(?:ngày|ngay)\s*)?(\d{1,2})[-/.](\d{1,2})[-/.](\d{2,4})(?=$|[\s)\],.;:|])/i
        );
        if (dmyFull) {
          const yr = dmyFull[3].length === 2 ? Number(`20${dmyFull[3]}`) : Number(dmyFull[3]);
          foundDate = makeValidYMD(yr, dmyFull[2], dmyFull[1]);
          if (foundDate) working = working.replace(dmyFull[0], " ");
        }
      }

      // 3. "ngày DD tháng MM (năm YYYY)"
      if (!foundDate) {
        const vnFull = working.match(
          /(?:(?:ngày|ngay)\s*)?(\d{1,2})\s+(?:tháng|thang)\s+(\d{1,2})(?:\s*(?:năm|nam|,)?\s*(\d{4}))?/i
        );
        if (vnFull) {
          const y = vnFull[3] ? Number(vnFull[3]) : null;
          foundDate = y ? makeValidYMD(y, vnFull[2], vnFull[1]) : inferYearForMonthDay(Number(vnFull[2]), Number(vnFull[1]));
          if (foundDate) working = working.replace(vnFull[0], " ");
        }
      }

      // 4. Short DD/MM or DD-MM
      if (!foundDate) {
        const dmyShort = working.match(
          /(?:^|[\s([,;:|])(?:(?:ngày|ngay)\s*)?(\d{1,2})[/-](\d{1,2})(?=$|[\s)\],.:;|])/i
        );
        if (dmyShort) {
          foundDate = inferYearForMonthDay(Number(dmyShort[2]), Number(dmyShort[1]));
          if (foundDate) working = working.replace(dmyShort[0], " ");
        }
      }

      // 5. Relative keywords
      if (!foundDate) {
        const now = new Date();
        if (/\b(hôm nay|hom nay|today)\b/i.test(working)) {
          foundDate = formatDateYMD(now);
          working = working.replace(/\b(hôm nay|hom nay|today)\b/i, " ");
        } else if (/\b(ngày mai|ngay mai|tomorrow)\b/i.test(working)) {
          foundDate = formatDateYMD(addDays(now, 1));
          working = working.replace(/\b(ngày mai|ngay mai|tomorrow)\b/i, " ");
        } else if (/\b(ngày mốt|ngay mot)\b/i.test(working)) {
          foundDate = formatDateYMD(addDays(now, 2));
          working = working.replace(/\b(ngày mốt|ngay mot)\b/i, " ");
        } else if (/\b(tuần tới|tuan toi|next week)\b/i.test(working)) {
          foundDate = formatDateYMD(addDays(now, 7));
          working = working.replace(/\b(tuần tới|tuan toi|next week)\b/i, " ");
        }
      }

      return { date: foundDate, cleaned: working.trim() };
    };

    const extractTimeFromSegment = (text) => {
      let working = ` ${normalizeOcrTextNoise(text)} `;
      let foundTime = "";

      // Detect ranges like 07:30 - 09:00 or 07g30-09g00 -> keep start time, return full range string
      let rangeNote = "";
      const rangeMatch = working.match(
        /(?:^|[\s([,;:|@]|lúc\s)(\d{1,2})\s*[:hg]\s*(\d{2})\s*[-–~đến]+\s*(\d{1,2})\s*[:hg]\s*(\d{2})(?=$|[\s)\],.;:|])/i
      );
      if (rangeMatch) {
        const sH = String(Number(rangeMatch[1])).padStart(2, "0");
        const sM = rangeMatch[2];
        const eH = String(Number(rangeMatch[3])).padStart(2, "0");
        const eM = rangeMatch[4];
        if (Number(sH) <= 23 && Number(sM) <= 59 && Number(eH) <= 23 && Number(eM) <= 59) {
          foundTime = `${sH}:${sM}`;
          rangeNote = `${sH}:${sM} - ${eH}:${eM}`;
          working = working.replace(rangeMatch[0], " ");
        }
      }

      if (!foundTime) {
        const hmColon = working.match(/(?:^|[\s([,;:|@]|lúc\s)(\d{1,2}):(\d{2})(?:\s*(am|pm))?(?=$|[\s)\],.;:|])/i);
        if (hmColon) {
          let hh = Number(hmColon[1]);
          const mm = Number(hmColon[2]);
          const ampm = (hmColon[3] || "").toLowerCase();
          if (ampm === "pm" && hh < 12) hh += 12;
          if (ampm === "am" && hh === 12) hh = 0;
          if (hh >= 0 && hh <= 23 && mm >= 0 && mm <= 59) {
            foundTime = `${String(hh).padStart(2, "0")}:${String(mm).padStart(2, "0")}`;
            working = working.replace(hmColon[0], " ");
          }
        }
      }

      if (!foundTime) {
        const vnHour = working.match(/(?:^|[\s([,;:|@]|lúc\s)(\d{1,2})\s*[hg]\s*(\d{2})?(?=$|[\s)\],.;:|])/i);
        if (vnHour) {
          const hh = Number(vnHour[1]);
          const mm = vnHour[2] ? Number(vnHour[2]) : 0;
          if (hh >= 0 && hh <= 23 && mm >= 0 && mm <= 59) {
            foundTime = `${String(hh).padStart(2, "0")}:${String(mm).padStart(2, "0")}`;
            working = working.replace(vnHour[0], " ");
          }
        }
      }

      return { time: foundTime, rangeNote, cleaned: working.trim() };
    };

    const inferPriorityAndCategory = (rawLine, examCtx = false) => {
      const lower = String(rawLine || "").toLowerCase();
      let priority = examCtx ? "high" : "medium";
      if (/(ưu tiên cao|uu tien cao|khẩn|khan|gấp|gap|quan trọng|quan trong|lịch thi|lich thi|môn thi|mon thi|kiểm tra|kiem tra|midterm|final|high|urgent|important)/i.test(lower)) {
        priority = "high";
      } else if (/(ưu tiên thấp|uu tien thap|không gấp|low)/i.test(lower)) {
        priority = "low";
      }

      let category = examCtx ? "study" : "personal";
      if (/(tiếng anh|tieng anh|english|ielts|toeic|vocab|listening|reading|nghe|phát âm|ngoại ngữ)/i.test(lower)) {
        category = "english";
      } else if (/(code|web|react|next|project|dự án|du an|github|deploy|css|html|javascript|lập trình|lap trinh)/i.test(lower)) {
        category = "project";
      } else if (/(học|hoc|ôn|on tap|bài tập|bai tap|nộp|nop|đồ án|do an|kiểm tra|thi|môn|mon|học phần|hoc phan|phòng|phong|study|homework|exam)/i.test(lower)) {
        category = "study";
      } else if (/(họp|hop|công việc|cong viec|thực tập|thuc tap|intern|cv|email|meeting|work|khách hàng)/i.test(lower)) {
        category = "work";
      }
      return { priority, category };
    };

    const cleanExtractedTitle = (str) =>
      String(str || "")
        .replace(/\(\s*(?:ưu tiên\s*(?:cao|trung bình|thấp)|high|medium|low|urgent|important)\s*\)/gi, "")
        .replace(/^[\s\-–—|:;•*]+/, "")
        .replace(/[\s\-–—|:;•*]+$/, "")
        .replace(/\s{2,}/g, " ")
        .trim();

    const extractRoomAndNoteTokens = (text) => {
      let working = String(text || "");
      const extraNotes = [];
      const roomMatch = working.match(/(?:phòng thi|phong thi|phòng|phong|địa điểm|dia diem|hội trường|hoi truong|p\.|room)\s*[:.]?\s*([a-z0-9.\-/_ ]{2,28})/i);
      if (roomMatch) {
        extraNotes.push(roomMatch[0].trim());
        working = working.replace(roomMatch[0], " ");
      }
      return {
        cleaned: cleanExtractedTitle(working),
        notePart: extraNotes.join(" · ")
      };
    };

    const isBoilerplateHeaderLine = (text) => {
      const n = normalizeTitleKey(text);
      if (!n) return true;
      if (
        /^(stt|ma hp|ma mon|ten mon|mon thi|ngay thi|gio thi|phong thi|ghi chu|thong bao|lich thi|thoi khoa bieu|cong hoa|doc lap|phong dao tao|ky ten|hoc ky.*)$/i.test(
          n
        )
      ) {
        return true;
      }
      // Header row of an exam table containing multiple column names
      if (
        /\b(ngay thi|gio thi)\b/.test(n) &&
        /\b(mon|ten mon|phong|stt)\b/.test(n)
      ) {
        return true;
      }
      return false;
    };

    const parseNaturalScheduleText = (rawText, fallbackYMD) => {
      const normalized = normalizeOcrTextNoise(rawText);
      const lines = normalized.split("\n");
      const globalIsExamContext = /(lịch thi|lich thi|môn thi|mon thi|phòng thi|phong thi|ca thi|thi kết thúc|thi ket thuc|kỳ thi|ky thi|final exam|midterm)/i.test(
        normalized
      );

      const results = [];
      let currentSectionDate = null;
      let pendingDate = null;
      let pendingTime = "";
      let pendingNotes = [];
      let activeCard = null;

      const flushCard = () => {
        if (!activeCard) return;
        const subjectTitle = (activeCard.subject || "").trim();
        if (subjectTitle) {
          const isExam = globalIsExamContext || activeCard.isExam;
          const prefix =
            isExam && !/^(thi|kiểm tra|làm bài|nộp|ôn)/i.test(subjectTitle)
              ? currentLang === "en"
                ? "Exam: "
                : "Thi môn: "
              : "";
          const { priority, category } = inferPriorityAndCategory(
            `${subjectTitle} ${activeCard.notes.join(" ")}`,
            isExam
          );
          const finalNotes = activeCard.notes.filter(Boolean);
          if (isExam && !finalNotes.some((n) => /thẻ sv|ôn tập|chuẩn bị/i.test(n))) {
            finalNotes.push(
              currentLang === "en"
                ? "Action: Review notes, bring student ID & stationery 15 mins early."
                : "Cần làm: Ôn tập kỹ, mang thẻ SV & có mặt trước giờ thi 15 phút."
            );
          }
          results.push({
            title: `${prefix}${subjectTitle}`,
            date: activeCard.date || currentSectionDate || fallbackYMD || getTodayYMD(),
            time: activeCard.time || "",
            priority,
            category,
            notes: finalNotes.join(" · ")
          });
        }
        activeCard = null;
      };

      const ensureCard = () => {
        if (!activeCard) {
          activeCard = { subject: "", date: null, time: "", notes: [], isExam: globalIsExamContext };
        }
        return activeCard;
      };

      for (const raw of lines) {
        const stripped = raw
          .trim()
          .replace(/^[-*•☑✓\[\]\s]+/, "")
          .trim();

        if (!stripped) {
          flushCard();
          continue;
        }

        // Handle labeled Key-Value lines common in exam notices/cards (accented & unaccented OCR)
        const kvSubject = stripped.match(/^(?:môn thi|mon thi|môn học|mon hoc|học phần|hoc phan|tên môn|ten mon|nội dung|noi dung|sự kiện|su kien|công việc|cong viec|việc cần làm|viec can lam|subject|course|task)\s*[:\-–]\s*(.+)$/i);
        const kvDate = stripped.match(/^(?:ngày thi|ngay thi|ngày|ngay|date)\s*[:\-–]\s*(.+)$/i);
        const kvTime = stripped.match(/^(?:giờ thi|gio thi|giờ|gio|ca thi|thời gian|thoi gian|time)\s*[:\-–]\s*(.+)$/i);
        const kvNote = stripped.match(/^(?:phòng thi|phong thi|phòng|phong|địa điểm|dia diem|hội trường|hoi truong|hình thức|hinh thuc|ghi chú|ghi chu|lưu ý|luu y|room|location|notes?)\s*[:\-–]\s*(.+)$/i);

        if (kvSubject) {
          if (activeCard && activeCard.subject) flushCard();
          const card = ensureCard();
          const { date: d1, cleaned: c1 } = extractDateFromSegment(kvSubject[1]);
          const { time: t1, rangeNote: r1, cleaned: c2 } = extractTimeFromSegment(c1);
          const { cleaned: c3, notePart: n3 } = extractRoomAndNoteTokens(c2);
          card.subject = c3;
          if (d1) card.date = d1;
          if (t1) card.time = t1;
          if (r1) card.notes.push(r1);
          if (n3) card.notes.push(n3);
          if (/môn thi|học phần/i.test(stripped)) card.isExam = true;
          continue;
        }

        if (kvDate) {
          const card = ensureCard();
          const { date: d1, cleaned: c1 } = extractDateFromSegment(kvDate[1]);
          const { time: t1, rangeNote: r1 } = extractTimeFromSegment(c1);
          if (d1) {
            card.date = d1;
            currentSectionDate = d1;
          }
          if (t1 && !card.time) card.time = t1;
          if (r1) card.notes.push(r1);
          continue;
        }

        if (kvTime) {
          const card = ensureCard();
          const { date: d1, cleaned: c1 } = extractDateFromSegment(kvTime[1]);
          const { time: t1, rangeNote: r1, cleaned: c2 } = extractTimeFromSegment(c1);
          const { cleaned: c3, notePart: n3 } = extractRoomAndNoteTokens(c2);
          if (d1 && !card.date) card.date = d1;
          if (t1) card.time = t1;
          if (r1) card.notes.push(r1);
          if (n3) card.notes.push(n3);
          if (c3 && !/^[-–|,.\s]+$/.test(c3)) card.notes.push(c3);
          continue;
        }

        if (kvNote) {
          if (activeCard) {
            activeCard.notes.push(stripped);
            continue;
          }
          if (results.length) {
            const last = results[results.length - 1];
            last.notes = last.notes ? `${last.notes} · ${stripped}` : stripped;
            continue;
          }
        }

        flushCard();

        // Standard line / exam table row
        let line = stripped.replace(/^\d{1,2}[.)|\s]+(?=[A-Za-zÀ-ỹ0-9])/, "").trim();
        if (!line || isBoilerplateHeaderLine(line)) continue;

        const { date: lineDate, cleaned: afterDate } = extractDateFromSegment(line);
        const { time: lineTime, rangeNote, cleaned: afterTime } = extractTimeFromSegment(afterDate);
        const { cleaned: bodyWithoutRoom, notePart: roomNote } = extractRoomAndNoteTokens(afterTime);
        const cleanTitle = cleanExtractedTitle(bodyWithoutRoom);

        // Date / Time / Room-only line sets context for upcoming subject line without consuming pendingDate
        if (
          (lineDate || lineTime || roomNote) &&
          (!cleanTitle || /^(lịch|lich|công việc|cong viec|ngày|ngay|thứ\s*\d+|chủ nhật|schedule|tasks?)[:\s-]*$/i.test(cleanTitle))
        ) {
          if (lineDate) {
            currentSectionDate = lineDate;
            pendingDate = lineDate;
          }
          if (lineTime) pendingTime = lineTime;
          if (roomNote) pendingNotes.push(roomNote);
          if (rangeNote) pendingNotes.push(rangeNote);
          continue;
        }

        if (!cleanTitle || isBoilerplateHeaderLine(cleanTitle)) continue;

        const targetDate = lineDate || pendingDate || currentSectionDate || fallbackYMD || getTodayYMD();
        const targetTime = lineTime || pendingTime || "";
        const notesList = [...pendingNotes];
        pendingDate = null;
        pendingTime = "";
        pendingNotes = [];

        const isExamRow = globalIsExamContext || /(lịch thi|lich thi|môn thi|mon thi|thi cuối kỳ|thi giữa kỳ|phòng thi|phong thi|exam|midterm|final)/i.test(line);
        const titlePrefix =
          isExamRow && !/^(thi|kiểm tra|làm bài|ôn|nộp)/i.test(cleanTitle)
            ? currentLang === "en"
              ? "Exam: "
              : "Thi môn: "
            : "";

        if (roomNote) notesList.push(roomNote);
        if (rangeNote) notesList.push(rangeNote);
        if (isExamRow) {
          notesList.push(
            currentLang === "en"
              ? "Action: Review notes, bring student ID & arrive 15 mins early."
              : "Cần làm: Ôn tập kỹ, mang thẻ SV & có mặt trước 15 phút."
          );
        }

        const { priority, category } = inferPriorityAndCategory(line, isExamRow);
        results.push({
          title: `${titlePrefix}${cleanTitle}`,
          date: targetDate,
          time: targetTime,
          priority,
          category,
          notes: notesList.join(" · ")
        });
      }

      flushCard();
      return results;
    };

    const handleImportedFile = async (file) => {
      if (!file) return;
      const name = file.name || "";
      const ext = name.includes(".") ? name.split(".").pop().toLowerCase() : "";
      const isImage = (file.type && file.type.startsWith("image/")) || /^(png|jpg|jpeg|webp|bmp|gif)$/.test(ext);
      const fallback = dateInput.value || selectedDateStr || getTodayYMD();

      if (!isImage && importImageThumbBox) {
        importImageThumbBox.hidden = true;
      }

      try {
        let detected = [];
        if (ext === "ics") {
          detected = parseICS(await file.text(), fallback);
        } else if (ext === "json") {
          detected = parseStructuredJSON(await file.text(), fallback);
        } else if (ext === "csv" || ext === "tsv") {
          detected = parseStructuredCSV(await file.text(), ext, fallback);
        } else {
          const extracted = await extractTextFromSourceFile(file, {
            ocrLangs: ["vie", "eng"],
            onProgress: (msg, pct) => setOcrProgress(true, msg, pct)
          });

          if (extracted.isPdf && !extracted.text) {
            setImportStatus(t("import.pdfScannedErr"), true);
            return;
          }

          if (extracted.isImage) {
            if (importImageThumbBox && importImageThumb && extracted.thumbDataUrl) {
              importImageThumb.src = extracted.thumbDataUrl;
              importImageThumbBox.hidden = false;
              if (importImageInfo) {
                importImageInfo.textContent = `${name || "Ảnh dán"} (${extracted.natW}×${extracted.natH}px)`;
              }
            }
            if (importOcrRawText) importOcrRawText.value = extracted.text || "";
            if (ext === "xlsx") {
              detected = parseStructuredCSV(extracted.text, "tsv", fallback);
            } else {
              detected = parseNaturalScheduleText(extracted.text, fallback);
            }
            if (importOcrRawWrap) importOcrRawWrap.open = !detected.length;
          } else if (ext === "xlsx") {
            detected = parseStructuredCSV(extracted.text, "tsv", fallback);
          } else {
            detected = parseNaturalScheduleText(extracted.text, fallback);
          }
        }

        processSchedulePayload(detected, name || (isImage ? "Ảnh chụp" : "Tệp"));
      } catch (err) {
        if (isImage || (err && err.isOcrLoadError)) {
          setImportStatus(t("import.ocrOfflineErr"), true);
        } else {
          setImportStatus(t("import.emptyErr"), true);
        }
      } finally {
        setOcrProgress(false);
        if (taskFileInput) taskFileInput.value = "";
      }
    };

    if (ocrReparseBtn && importOcrRawText) {
      ocrReparseBtn.addEventListener("click", () => {
        const raw = importOcrRawText.value.trim();
        const fallback = dateInput.value || selectedDateStr || getTodayYMD();
        const detected = parseNaturalScheduleText(raw, fallback);
        processSchedulePayload(detected, currentLang === "en" ? "Edited OCR text" : "Chữ đã sửa từ ảnh");
      });
    }

    if (taskPasteImageBtn) {
      taskPasteImageBtn.addEventListener("click", async () => {
        try {
          if (navigator.clipboard && navigator.clipboard.read) {
            const clipItems = await navigator.clipboard.read();
            for (const clipItem of clipItems) {
              const imgType = clipItem.types.find((type) => type.startsWith("image/"));
              if (imgType) {
                const blob = await clipItem.getType(imgType);
                const ext = imgType.split("/")[1] || "png";
                const file = new File([blob], `clipboard-image.${ext}`, { type: imgType });
                await handleImportedFile(file);
                return;
              }
            }
          }
          setImportStatus(t("import.ocrNoImageClip"), true);
        } catch {
          setImportStatus(t("import.ocrNoImageClip"), true);
        }
      });
    }

    // Ctrl+V paste image support directly inside planner / smart import card
    document.addEventListener("paste", (e) => {
      const files = Array.from(e.clipboardData?.files || []);
      const imgFile = files.find((f) => f.type && f.type.startsWith("image/"));
      if (!imgFile) return;
      const inPlanner =
        (smartImportCard && (smartImportCard.contains(document.activeElement) || form.contains(document.activeElement))) ||
        document.activeElement === document.body;
      if (inPlanner) {
        e.preventDefault();
        handleImportedFile(imgFile);
      }
    });

    if (taskFileInput) {
      taskFileInput.addEventListener("change", (e) => {
        const f = e.target.files?.[0];
        if (f) handleImportedFile(f);
      });
    }

    if (taskFileDropzone) {
      ["dragenter", "dragover"].forEach((evt) => {
        taskFileDropzone.addEventListener(evt, (e) => {
          e.preventDefault();
          taskFileDropzone.classList.add("is-dragover");
        });
      });
      ["dragleave", "drop"].forEach((evt) => {
        taskFileDropzone.addEventListener(evt, (e) => {
          e.preventDefault();
          taskFileDropzone.classList.remove("is-dragover");
        });
      });
      taskFileDropzone.addEventListener("drop", (e) => {
        const f = e.dataTransfer?.files?.[0];
        if (f) handleImportedFile(f);
      });
    }

    if (dayImportTrigger && taskFileInput) {
      dayImportTrigger.addEventListener("click", () => {
        dateInput.value = selectedDateStr;
        horizonSelect.value = inferHorizonFromDate(selectedDateStr);
        form.scrollIntoView({ behavior: "smooth", block: "center" });
        taskFileInput.click();
      });
    }

    if (taskPasteToggle && taskPasteBox) {
      taskPasteToggle.addEventListener("click", () => {
        taskPasteBox.hidden = !taskPasteBox.hidden;
        if (!taskPasteBox.hidden && taskPasteRaw) taskPasteRaw.focus();
      });
    }

    if (taskPasteParseBtn && taskPasteRaw) {
      taskPasteParseBtn.addEventListener("click", () => {
        const raw = taskPasteRaw.value.trim();
        const fallback = dateInput.value || selectedDateStr || getTodayYMD();
        const detected = parseNaturalScheduleText(raw, fallback);
        processSchedulePayload(detected, currentLang === "en" ? "Pasted text" : "Văn bản dán");
      });
    }

    if (smartImportClearBtn) {
      smartImportClearBtn.addEventListener("click", () => {
        stagedImportItems = [];
        if (smartImportPreview) smartImportPreview.hidden = true;
        if (importImageThumbBox) importImageThumbBox.hidden = true;
        setImportStatus("");
      });
    }

    if (smartImportApplyBtn) {
      smartImportApplyBtn.addEventListener("click", () => {
        const chosen = stagedImportItems.filter((item) => item.selected !== false && item.title.trim());
        if (!chosen.length) {
          setImportStatus(t("import.emptyErr"), true);
          return;
        }

        let addedCount = 0;
        let updatedCount = 0;
        chosen.forEach((item, idx) => {
          const cleanDate = /^\d{4}-\d{2}-\d{2}$/.test(item.date) ? item.date : getTodayYMD();
          const payload = {
            title: item.title.trim(),
            date: cleanDate,
            time: item.time || "",
            priority: item.priority || "medium",
            category: item.category || "personal",
            horizon: inferHorizonFromDate(cleanDate),
            notes: item.notes || ""
          };

          const targetId =
            item.matchedId ||
            tasks.find((x) => x.date === cleanDate && normalizeTitleKey(x.title) === normalizeTitleKey(payload.title))?.id;

          if (targetId) {
            tasks = tasks.map((x) => (x.id === targetId ? { ...x, ...payload } : x));
            updatedCount += 1;
          } else {
            tasks.unshift({
              id: `imp-${Date.now()}-${idx}-${Math.random().toString(36).slice(2, 6)}`,
              ...payload,
              done: false,
              createdAt: Date.now() + idx
            });
            addedCount += 1;
          }
        });

        const firstParsed = parseYMD(chosen[0].date);
        if (firstParsed) {
          selectedDateStr = chosen[0].date;
          viewYear = firstParsed.getFullYear();
          viewMonth = firstParsed.getMonth();
        }

        saveTasks();
        resetFormMode(true);
        stagedImportItems = [];
        if (smartImportPreview) smartImportPreview.hidden = true;
        if (importImageThumbBox) importImageThumbBox.hidden = true;
        if (taskPasteBox) taskPasteBox.hidden = true;
        if (taskPasteRaw) taskPasteRaw.value = "";
        setImportStatus("");
        setFeedback(
          t("import.appliedMsg")
            .replace("{add}", String(addedCount))
            .replace("{upd}", String(updatedCount))
        );
        renderAll();
      });
    }

    if (todayJumpCalBtn) {
      todayJumpCalBtn.addEventListener("click", () => {
        const now = new Date();
        selectedDateStr = formatDateYMD(now);
        viewYear = now.getFullYear();
        viewMonth = now.getMonth();
        if (!editingId) dateInput.value = selectedDateStr;
        if (todayModal) todayModal.close();
        renderAll();
        const calBook = document.getElementById("calendar-book");
        if (calBook) calBook.scrollIntoView({ behavior: "smooth", block: "center" });
      });
    }

    if (todayQuickForm && todayQuickTitle) {
      todayQuickForm.addEventListener("submit", (e) => {
        e.preventDefault();
        const val = todayQuickTitle.value.trim();
        if (!val) {
          todayQuickTitle.focus();
          return;
        }
        const todayYMD = getTodayYMD();
        tasks.unshift({
          id: `task-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
          title: val,
          horizon: "this-week",
          priority: "high",
          date: todayYMD,
          time: todayQuickTime ? todayQuickTime.value : "",
          category: "personal",
          notes: "",
          done: false,
          createdAt: Date.now()
        });
        saveTasks();
        todayQuickForm.reset();
        selectedDateStr = todayYMD;
        const now = new Date();
        viewYear = now.getFullYear();
        viewMonth = now.getMonth();
        renderAll();
      });
    }

    // Main Add / Edit form submission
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

      const targetParsed = parseYMD(date);
      if (targetParsed) {
        selectedDateStr = date;
        viewYear = targetParsed.getFullYear();
        viewMonth = targetParsed.getMonth();
      }

      saveTasks();
      resetFormMode(true);
      renderAll();
    });

    if (cancelEditBtn) {
      cancelEditBtn.addEventListener("click", () => {
        resetFormMode(true);
        setFeedback("");
      });
    }

    filterButtons.forEach((btn) => {
      btn.addEventListener("click", () => {
        activeFilter = btn.dataset.pfilter || "all";
        filterButtons.forEach((b) => b.classList.toggle("active", b === btn));
        renderTasksList();
      });
    });

    if (searchInput) searchInput.addEventListener("input", renderTasksList);
    if (monthFilter) monthFilter.addEventListener("change", renderTasksList);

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
        renderAll();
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
              horizon: item.horizon || inferHorizonFromDate(item.date),
              priority: item.priority || "medium",
              date: item.date || getTodayYMD(),
              time: item.time || "",
              category: item.category || "personal",
              notes: typeof item.notes === "string" ? item.notes : "",
              done: Boolean(item.done),
              createdAt: Number(item.createdAt || Date.now())
            }));
          tasks = valid;
          saveTasks();
          renderAll();
          setFeedback(t("planner.importedMsg"));
        } catch {
          setFeedback(t("planner.importErr"), true);
        } finally {
          importInput.value = "";
        }
      });
    }

    loadFocus();
    dateInput.value = selectedDateStr;
    horizonSelect.value = inferHorizonFromDate(selectedDateStr);
    renderAll();

    onLanguageChangedCallbacks.push(() => {
      if (formHeading) {
        formHeading.textContent = editingId ? t("planner.editFormTitle") : t("planner.formTitle");
      }
      if (submitBtn) {
        submitBtn.textContent = editingId ? t("planner.updateBtn") : t("planner.addBtn");
      }
      renderAll();
    });
  }

  /* =========================================================
     PERSONAL CASH FLOW & EXPENSE TRACKER
  ========================================================= */
  function initCashFlowManager() {
    const form = document.getElementById("cashflow-form");
    const amountInput = document.getElementById("cf-amount");
    const amountPreview = document.getElementById("cf-amount-preview");
    const titleInput = document.getElementById("cf-title");
    const dateInput = document.getElementById("cf-date");
    const categorySelect = document.getElementById("cf-category");
    const methodSelect = document.getElementById("cf-method");
    const noteInput = document.getElementById("cf-note");
    const submitBtn = document.getElementById("cf-submit-btn");
    const cancelEditBtn = document.getElementById("cf-cancel-edit");
    const formHeading = document.getElementById("cf-form-heading");
    const feedback = document.getElementById("cf-feedback");

    const kpiTodayTotal = document.getElementById("cf-today-total");
    const kpiTodayCount = document.getElementById("cf-today-count");
    const kpiMonthTotal = document.getElementById("cf-month-total");
    const kpiMonthCount = document.getElementById("cf-month-count");
    const kpiAllTotal = document.getElementById("cf-all-total");
    const kpiAllCount = document.getElementById("cf-all-count");
    const kpiBudgetCard = document.querySelector(".kpi-budget");
    const kpiBudgetVal = document.getElementById("cf-budget-remaining");
    const kpiBudgetCaption = document.getElementById("cf-budget-caption");
    const kpiBudgetFill = document.getElementById("cf-budget-bar-fill");
    const setBudgetBtn = document.getElementById("cf-set-budget-btn");

    const filterBtns = Array.from(document.querySelectorAll(".cf-filter-btn"));
    const searchInput = document.getElementById("cf-search");
    const catFilter = document.getElementById("cf-cat-filter");
    const monthFilter = document.getElementById("cf-month-filter");
    const filteredSummary = document.getElementById("cf-filtered-summary");
    const categoryBarsEl = document.getElementById("cf-category-bars");
    const listEl = document.getElementById("cf-list");
    const quickChips = Array.from(document.querySelectorAll(".cf-chip"));
    const exportCsvBtn = document.getElementById("cf-export-csv");
    const exportJsonBtn = document.getElementById("cf-export-json");
    const clearAllBtn = document.getElementById("cf-clear-all");

    if (!form || !amountInput || !titleInput || !dateInput || !listEl) return;

    let expenses = [];
    let monthlyBudget = 0;
    let activeFilter = "all";
    let editingId = null;

    const loadCashflow = () => {
      try {
        const raw = localStorage.getItem(CASHFLOW_STORAGE_KEY);
        const parsed = raw ? JSON.parse(raw) : [];
        expenses = Array.isArray(parsed) ? parsed : [];
      } catch {
        expenses = [];
      }
      try {
        const bRaw = Number(localStorage.getItem(CASHFLOW_BUDGET_KEY) || 0);
        monthlyBudget = Number.isFinite(bRaw) && bRaw > 0 ? Math.round(bRaw) : 0;
      } catch {
        monthlyBudget = 0;
      }
    };

    const saveCashflow = () => {
      try {
        localStorage.setItem(CASHFLOW_STORAGE_KEY, JSON.stringify(expenses));
      } catch {
        // Ignore storage error
      }
    };

    const saveBudget = () => {
      try {
        localStorage.setItem(CASHFLOW_BUDGET_KEY, String(monthlyBudget));
      } catch {
        // Ignore storage error
      }
    };

    const formatMoney = (num) => {
      const val = Math.round(Number(num) || 0);
      const formatted = new Intl.NumberFormat("vi-VN").format(val);
      return currentLang === "en" ? `${formatted} VND` : `${formatted} ₫`;
    };

    const parseMoneyInput = (raw) => {
      let s = String(raw || "").trim().toLowerCase().replace(/\s+/g, "");
      if (!s) return 0;
      if (/^\d+([.,]\d+)?k$/.test(s)) {
        const num = Number(s.slice(0, -1).replace(",", "."));
        return Number.isFinite(num) ? Math.round(num * 1000) : 0;
      }
      if (/^\d+([.,]\d+)?(tr|m)$/.test(s)) {
        const clean = s.replace(/(tr|m)$/, "").replace(",", ".");
        const num = Number(clean);
        return Number.isFinite(num) ? Math.round(num * 1000000) : 0;
      }
      const digitsOnly = s.replace(/[^\d]/g, "");
      const parsed = Number(digitsOnly);
      return Number.isFinite(parsed) ? parsed : 0;
    };

    const getCatLabel = (c) => {
      const map = {
        food: t("cf.catFood"),
        transport: t("cf.catTransport"),
        study: t("cf.catStudy"),
        shopping: t("cf.catShopping"),
        bills: t("cf.catBills"),
        health: t("cf.catHealth"),
        fun: t("cf.catFun"),
        other: t("cf.catOther")
      };
      return map[c] || c;
    };

    const getMethodLabel = (m) => {
      const map = {
        transfer: t("cf.mTransfer"),
        cash: t("cf.mCash"),
        ewallet: t("cf.mEwallet")
      };
      return map[m] || m;
    };

    const updateAmountPreview = () => {
      if (!amountPreview) return;
      amountPreview.textContent = formatMoney(parseMoneyInput(amountInput.value));
    };

    const setFeedback = (msg, isError = false) => {
      if (!feedback) return;
      feedback.textContent = msg;
      feedback.classList.remove("is-success", "is-error");
      if (msg) feedback.classList.add(isError ? "is-error" : "is-success");
    };

    const resetFormMode = (preserveDate = true) => {
      editingId = null;
      const keepDate = preserveDate && dateInput.value ? dateInput.value : formatDateYMD(new Date());
      form.reset();
      dateInput.value = keepDate;
      quickChips.forEach((c) => c.classList.remove("active"));
      updateAmountPreview();
      if (formHeading) formHeading.textContent = t("cf.formTitle");
      if (submitBtn) submitBtn.textContent = t("cf.addBtn");
      if (cancelEditBtn) cancelEditBtn.hidden = true;
    };

    const refreshMonthOptions = () => {
      if (!monthFilter) return;
      const prev = monthFilter.value || "all";
      const set = new Set();
      expenses.forEach((item) => {
        if (item.date && /^\d{4}-\d{2}/.test(item.date)) set.add(item.date.slice(0, 7));
      });
      const sorted = Array.from(set).sort().reverse();
      monthFilter.innerHTML = "";
      const allOpt = document.createElement("option");
      allOpt.value = "all";
      allOpt.textContent = t("planner.allMonths");
      monthFilter.appendChild(allOpt);

      sorted.forEach((ym) => {
        const [yr, mo] = ym.split("-");
        const opt = document.createElement("option");
        opt.value = ym;
        opt.textContent = currentLang === "en" ? `${mo}/${yr}` : `Tháng ${mo}/${yr}`;
        monthFilter.appendChild(opt);
      });
      monthFilter.value = sorted.includes(prev) ? prev : "all";
    };

    const renderKpis = () => {
      const now = new Date();
      const todayYMD = formatDateYMD(now);
      const thisYM = todayYMD.slice(0, 7);

      const todayItems = expenses.filter((x) => x.date === todayYMD);
      const monthItems = expenses.filter((x) => x.date && x.date.startsWith(thisYM));

      const todaySum = todayItems.reduce((acc, x) => acc + (Number(x.amount) || 0), 0);
      const monthSum = monthItems.reduce((acc, x) => acc + (Number(x.amount) || 0), 0);
      const allSum = expenses.reduce((acc, x) => acc + (Number(x.amount) || 0), 0);

      if (kpiTodayTotal) kpiTodayTotal.textContent = formatMoney(todaySum);
      if (kpiTodayCount) {
        kpiTodayCount.textContent =
          currentLang === "en" ? `${todayItems.length} item(s)` : `${todayItems.length} khoản chi`;
      }

      if (kpiMonthTotal) kpiMonthTotal.textContent = formatMoney(monthSum);
      if (kpiMonthCount) {
        kpiMonthCount.textContent =
          currentLang === "en" ? `${monthItems.length} item(s) this month` : `${monthItems.length} khoản trong tháng`;
      }

      if (kpiAllTotal) kpiAllTotal.textContent = formatMoney(allSum);
      if (kpiAllCount) {
        kpiAllCount.textContent =
          currentLang === "en" ? `${expenses.length} total recorded` : `Tổng ${expenses.length} khoản đã ghi`;
      }

      if (kpiBudgetVal && kpiBudgetCaption && kpiBudgetFill) {
        if (!monthlyBudget) {
          if (kpiBudgetCard) kpiBudgetCard.classList.remove("is-over");
          kpiBudgetVal.textContent = currentLang === "en" ? "Not set" : "Chưa đặt";
          kpiBudgetCaption.textContent =
            currentLang === "en" ? 'Click "Set Monthly Budget" to track' : 'Bấm "Đặt hạn mức tháng" để theo dõi';
          kpiBudgetFill.style.width = "0%";
        } else {
          const remaining = monthlyBudget - monthSum;
          const pct = Math.min(100, Math.round((monthSum / monthlyBudget) * 100));
          const isOver = remaining < 0;
          if (kpiBudgetCard) kpiBudgetCard.classList.toggle("is-over", isOver);
          kpiBudgetVal.textContent = isOver
            ? `-${formatMoney(Math.abs(remaining))}`
            : formatMoney(remaining);
          kpiBudgetCaption.textContent = isOver
            ? currentLang === "en"
              ? `Exceeded budget of ${formatMoney(monthlyBudget)}`
              : `Vượt hạn mức ${formatMoney(monthlyBudget)}`
            : currentLang === "en"
              ? `Used ${pct}% of ${formatMoney(monthlyBudget)}`
              : `Đã dùng ${pct}% / ${formatMoney(monthlyBudget)}`;
          kpiBudgetFill.style.width = `${pct}%`;
        }
      }
    };

    const renderCashflowList = () => {
      const now = new Date();
      const todayYMD = formatDateYMD(now);
      const thisYM = todayYMD.slice(0, 7);
      const weekStart = formatDateYMD(addDays(now, -((now.getDay() + 6) % 7)));
      const weekEnd = formatDateYMD(addDays(now, 6 - ((now.getDay() + 6) % 7)));

      const query = (searchInput?.value || "").trim().toLowerCase();
      const catVal = catFilter?.value || "all";
      const monthVal = monthFilter?.value || "all";

      const filtered = expenses
        .filter((item) => {
          if (activeFilter === "today") return item.date === todayYMD;
          if (activeFilter === "week") return item.date >= weekStart && item.date <= weekEnd;
          if (activeFilter === "month") return item.date && item.date.startsWith(thisYM);
          return true;
        })
        .filter((item) => (catVal === "all" ? true : item.category === catVal))
        .filter((item) => (monthVal === "all" ? true : item.date && item.date.startsWith(monthVal)))
        .filter((item) => {
          if (!query) return true;
          const hay = `${item.title} ${item.note || ""} ${getCatLabel(item.category)}`.toLowerCase();
          return hay.includes(query);
        })
        .sort((a, b) => {
          const dCmp = (b.date || "").localeCompare(a.date || "");
          if (dCmp !== 0) return dCmp;
          return (b.createdAt || 0) - (a.createdAt || 0);
        });

      const filteredTotal = filtered.reduce((acc, x) => acc + (Number(x.amount) || 0), 0);
      if (filteredSummary) {
        filteredSummary.textContent =
          currentLang === "en"
            ? `Showing ${filtered.length} expense(s) · Total used: ${formatMoney(filteredTotal)}`
            : `Đang tổng hợp ${filtered.length} khoản · Tổng đã sử dụng: ${formatMoney(filteredTotal)}`;
      }

      if (categoryBarsEl) {
        if (!filtered.length || filteredTotal <= 0) {
          categoryBarsEl.hidden = true;
          categoryBarsEl.innerHTML = "";
        } else {
          categoryBarsEl.hidden = false;
          const totalsByCat = new Map();
          filtered.forEach((item) => {
            const c = item.category || "other";
            totalsByCat.set(c, (totalsByCat.get(c) || 0) + (Number(item.amount) || 0));
          });
          const sortedCats = Array.from(totalsByCat.entries()).sort((a, b) => b[1] - a[1]);
          categoryBarsEl.innerHTML = "";
          sortedCats.slice(0, 5).forEach(([cat, amt]) => {
            const pct = Math.max(1, Math.round((amt / filteredTotal) * 100));
            const row = document.createElement("div");
            row.className = "cf-bar-row";

            const head = document.createElement("div");
            head.className = "cf-bar-head";
            const left = document.createElement("span");
            left.textContent = `${getCatLabel(cat)} (${pct}%)`;
            const right = document.createElement("span");
            right.textContent = formatMoney(amt);
            head.appendChild(left);
            head.appendChild(right);

            const track = document.createElement("div");
            track.className = "cf-bar-track";
            const fill = document.createElement("div");
            fill.className = "cf-bar-fill";
            fill.style.width = `${pct}%`;
            track.appendChild(fill);

            row.appendChild(head);
            row.appendChild(track);
            categoryBarsEl.appendChild(row);
          });
        }
      }

      listEl.innerHTML = "";
      if (!filtered.length) {
        const empty = document.createElement("div");
        empty.className = "planner-empty";
        empty.textContent = t("cf.emptyList");
        listEl.appendChild(empty);
        return;
      }

      filtered.forEach((item) => {
        const card = document.createElement("article");
        card.className = "cf-expense-item";

        const main = document.createElement("div");
        main.className = "cf-expense-main";

        const h4 = document.createElement("h4");
        h4.className = "cf-expense-title";
        h4.textContent = item.title;
        main.appendChild(h4);

        if (item.note) {
          const p = document.createElement("p");
          p.className = "task-notes";
          p.textContent = item.note;
          main.appendChild(p);
        }

        const badges = document.createElement("div");
        badges.className = "task-badges";

        const dBadge = document.createElement("span");
        dBadge.className = "task-badge badge-date";
        const parsedDate = parseYMD(item.date);
        dBadge.textContent = parsedDate
          ? parsedDate.toLocaleDateString(currentLang === "en" ? "en-GB" : "vi-VN", {
              day: "2-digit",
              month: "2-digit",
              year: "numeric"
            })
          : item.date;
        badges.appendChild(dBadge);

        const cBadge = document.createElement("span");
        cBadge.className = "task-badge";
        cBadge.textContent = getCatLabel(item.category);
        badges.appendChild(cBadge);

        const mBadge = document.createElement("span");
        mBadge.className = "task-badge badge-horizon";
        mBadge.textContent = getMethodLabel(item.method);
        badges.appendChild(mBadge);

        main.appendChild(badges);

        const right = document.createElement("div");
        right.className = "cf-expense-right";

        const amtSpan = document.createElement("strong");
        amtSpan.className = "cf-expense-amount";
        amtSpan.textContent = `-${formatMoney(item.amount)}`;

        const actions = document.createElement("div");
        actions.className = "task-actions";

        const editBtn = document.createElement("button");
        editBtn.type = "button";
        editBtn.className = "task-icon-btn";
        editBtn.setAttribute("aria-label", currentLang === "en" ? "Edit expense" : "Sửa khoản chi");
        editBtn.innerHTML =
          '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 20h9"></path><path d="M16.5 3.5a2.121 2.121 0 0 1 3 3L7 19l-4 1 1-4L16.5 3.5z"></path></svg>';
        editBtn.addEventListener("click", () => {
          editingId = item.id;
          amountInput.value = String(item.amount);
          updateAmountPreview();
          titleInput.value = item.title;
          dateInput.value = item.date;
          categorySelect.value = item.category || "other";
          methodSelect.value = item.method || "transfer";
          noteInput.value = item.note || "";
          if (formHeading) formHeading.textContent = t("cf.editFormTitle");
          if (submitBtn) submitBtn.textContent = t("cf.updateBtn");
          if (cancelEditBtn) cancelEditBtn.hidden = false;
          setFeedback("");
          form.scrollIntoView({ behavior: "smooth", block: "center" });
          amountInput.focus();
        });

        const delBtn = document.createElement("button");
        delBtn.type = "button";
        delBtn.className = "task-icon-btn delete";
        delBtn.setAttribute("aria-label", currentLang === "en" ? "Delete expense" : "Xóa khoản chi");
        delBtn.innerHTML =
          '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="3 6 5 6 21 6"></polyline><path d="M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6"></path><path d="M10 11v6"></path><path d="M14 11v6"></path></svg>';
        delBtn.addEventListener("click", () => {
          expenses = expenses.filter((x) => x.id !== item.id);
          if (editingId === item.id) resetFormMode(true);
          saveCashflow();
          renderCashflowAll();
        });

        actions.appendChild(editBtn);
        actions.appendChild(delBtn);
        right.appendChild(amtSpan);
        right.appendChild(actions);

        card.appendChild(main);
        card.appendChild(right);
        listEl.appendChild(card);
      });
    };

    const renderCashflowAll = () => {
      renderKpis();
      refreshMonthOptions();
      renderCashflowList();
    };

    amountInput.addEventListener("input", () => {
      quickChips.forEach((c) => c.classList.remove("active"));
      updateAmountPreview();
    });

    quickChips.forEach((chip) => {
      chip.addEventListener("click", () => {
        const val = Number(chip.dataset.cfAmount || 0);
        if (val > 0) {
          amountInput.value = String(val);
          quickChips.forEach((c) => c.classList.toggle("active", c === chip));
          updateAmountPreview();
          if (!titleInput.value.trim()) titleInput.focus();
        }
      });
    });

    form.addEventListener("submit", (e) => {
      e.preventDefault();
      const amount = parseMoneyInput(amountInput.value);
      const title = titleInput.value.trim();
      const date = dateInput.value;

      if (!amount || amount <= 0 || !title || !date) {
        setFeedback(t("cf.errRequired"), true);
        return;
      }

      const payload = {
        amount,
        title,
        date,
        category: categorySelect.value || "other",
        method: methodSelect.value || "transfer",
        note: noteInput.value.trim()
      };

      if (editingId) {
        expenses = expenses.map((x) => (x.id === editingId ? { ...x, ...payload } : x));
        setFeedback(t("cf.updatedMsg"));
      } else {
        expenses.unshift({
          id: `cf-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
          ...payload,
          createdAt: Date.now()
        });
        setFeedback(t("cf.savedMsg"));
      }

      saveCashflow();
      resetFormMode(true);
      renderCashflowAll();
    });

    if (cancelEditBtn) {
      cancelEditBtn.addEventListener("click", () => {
        resetFormMode(true);
        setFeedback("");
      });
    }

    if (setBudgetBtn) {
      setBudgetBtn.addEventListener("click", () => {
        const nextStr = window.prompt(t("cf.budgetPrompt"), monthlyBudget ? String(monthlyBudget) : "3000000");
        if (nextStr === null) return;
        monthlyBudget = parseMoneyInput(nextStr);
        saveBudget();
        renderKpis();
      });
    }

    filterBtns.forEach((btn) => {
      btn.addEventListener("click", () => {
        activeFilter = btn.dataset.cfilter || "all";
        filterBtns.forEach((b) => b.classList.toggle("active", b === btn));
        renderCashflowList();
      });
    });

    if (searchInput) searchInput.addEventListener("input", renderCashflowList);
    if (catFilter) catFilter.addEventListener("change", renderCashflowList);
    if (monthFilter) monthFilter.addEventListener("change", renderCashflowList);

    if (exportCsvBtn) {
      exportCsvBtn.addEventListener("click", () => {
        const headers = ["Ngày", "Khoản chi", "Số tiền (VNĐ)", "Danh mục", "Hình thức", "Ghi chú"];
        const rows = expenses.map((x) => [
          x.date,
          `"${String(x.title || "").replace(/"/g, '""')}"`,
          x.amount,
          `"${getCatLabel(x.category)}"`,
          `"${getMethodLabel(x.method)}"`,
          `"${String(x.note || "").replace(/"/g, '""')}"`
        ]);
        const csv = "\uFEFF" + [headers.join(","), ...rows.map((r) => r.join(","))].join("\n");
        const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
        const url = URL.createObjectURL(blob);
        const a = document.createElement("a");
        a.href = url;
        a.download = "quockhang-dong-tien.csv";
        document.body.appendChild(a);
        a.click();
        a.remove();
        URL.revokeObjectURL(url);
      });
    }

    if (exportJsonBtn) {
      exportJsonBtn.addEventListener("click", () => {
        const blob = new Blob([JSON.stringify(expenses, null, 2)], { type: "application/json" });
        const url = URL.createObjectURL(blob);
        const a = document.createElement("a");
        a.href = url;
        a.download = "quockhang-dong-tien.json";
        document.body.appendChild(a);
        a.click();
        a.remove();
        URL.revokeObjectURL(url);
      });
    }

    if (clearAllBtn) {
      clearAllBtn.addEventListener("click", () => {
        if (!expenses.length) return;
        if (!window.confirm(t("cf.confirmClear"))) return;
        expenses = [];
        saveCashflow();
        resetFormMode(false);
        renderCashflowAll();
      });
    }

    loadCashflow();
    dateInput.value = formatDateYMD(new Date());
    updateAmountPreview();
    renderCashflowAll();

    onLanguageChangedCallbacks.push(() => {
      if (formHeading) formHeading.textContent = editingId ? t("cf.editFormTitle") : t("cf.formTitle");
      if (submitBtn) submitBtn.textContent = editingId ? t("cf.updateBtn") : t("cf.addBtn");
      updateAmountPreview();
      renderCashflowAll();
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
    const readerFileInput = document.getElementById("reader-file-input");
    const readerPasteImgBtn = document.getElementById("reader-paste-img-btn");
    const readerOcrProgress = document.getElementById("reader-ocr-progress");
    const readerOcrStage = document.getElementById("reader-ocr-stage");
    const readerOcrPct = document.getElementById("reader-ocr-pct");
    const readerOcrFill = document.getElementById("reader-ocr-fill");
    const readerImportStatus = document.getElementById("reader-import-status");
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

    const setReaderProgress = (visible, msg = "", pct = 0) => {
      if (!readerOcrProgress) return;
      readerOcrProgress.hidden = !visible;
      if (!visible) return;
      const safe = Math.max(0, Math.min(100, Math.round(pct)));
      if (readerOcrStage) readerOcrStage.textContent = msg;
      if (readerOcrPct) readerOcrPct.textContent = `${safe}%`;
      if (readerOcrFill) readerOcrFill.style.width = `${safe}%`;
    };

    const setReaderStatus = (msg, isError = false) => {
      if (!readerImportStatus) return;
      if (!msg) {
        readerImportStatus.hidden = true;
        readerImportStatus.textContent = "";
        readerImportStatus.classList.remove("is-error");
        return;
      }
      readerImportStatus.hidden = false;
      readerImportStatus.textContent = msg;
      readerImportStatus.classList.toggle("is-error", isError);
    };

    const handleReaderFile = async (file) => {
      if (!file) return;
      const name = file.name || "Ảnh";
      const ext = name.includes(".") ? name.split(".").pop().toLowerCase() : "";
      const isImage = (file.type && file.type.startsWith("image/")) || /^(png|jpg|jpeg|webp|bmp|gif)$/.test(ext);
      setReaderStatus("");

      try {
        const res = await extractTextFromSourceFile(file, {
          ocrLangs: ["eng"],
          onProgress: (m, pct) => setReaderProgress(true, m, pct)
        });
        const cleanText = String(res.text || "").trim();
        if (!cleanText) {
          setReaderStatus(t("reader.ocrEmpty"), true);
          return;
        }
        stopPlayback();
        inputEl.value = cleanText;
        updateMetrics();
        const words = cleanText.split(/\s+/).filter(Boolean).length;
        setReaderStatus(
          t("reader.ocrLoaded").replace("{words}", String(words)).replace("{name}", name),
          false
        );
      } catch (err) {
        setReaderStatus(isImage || err?.isOcrLoadError ? t("reader.ocrOffline") : t("reader.ocrEmpty"), true);
      } finally {
        setReaderProgress(false);
        if (readerFileInput) readerFileInput.value = "";
      }
    };

    if (readerFileInput) {
      readerFileInput.addEventListener("change", (e) => {
        const f = e.target.files?.[0];
        if (f) handleReaderFile(f);
      });
    }

    if (readerPasteImgBtn) {
      readerPasteImgBtn.addEventListener("click", async () => {
        try {
          if (navigator.clipboard && navigator.clipboard.read) {
            const items = await navigator.clipboard.read();
            for (const clipItem of items) {
              const imgType = clipItem.types.find((type) => type.startsWith("image/"));
              if (imgType) {
                const blob = await clipItem.getType(imgType);
                const file = new File([blob], "clipboard-english.png", { type: imgType });
                await handleReaderFile(file);
                return;
              }
            }
          }
          setReaderStatus(t("import.ocrNoImageClip"), true);
        } catch {
          setReaderStatus(t("import.ocrNoImageClip"), true);
        }
      });
    }

    // Drag-and-drop file or image directly onto reader textarea
    inputEl.addEventListener("dragover", (e) => e.preventDefault());
    inputEl.addEventListener("drop", (e) => {
      const f = e.dataTransfer?.files?.[0];
      if (f) {
        e.preventDefault();
        handleReaderFile(f);
      }
    });

    try {
      const savedText = localStorage.getItem(READER_STORAGE_KEY);
      inputEl.value = savedText !== null ? savedText : SAMPLE_TEXT;
    } catch {
      inputEl.value = SAMPLE_TEXT;
    }

    updateMetrics();
    onLanguageChangedCallbacks.push(() => {
      renderStage(false);
    });
  }

  /* =========================================================
     05. SMART TRANSLATOR (WORDS, DOCS & IMAGES)
  ========================================================= */
  function initTranslator() {
    const srcSelect = document.getElementById("tr-source-lang");
    const dstSelect = document.getElementById("tr-target-lang");
    const swapBtn = document.getElementById("tr-swap-btn");
    const pullReaderBtn = document.getElementById("tr-pull-reader-btn");
    const fileInput = document.getElementById("tr-file-input");
    const pasteBtn = document.getElementById("tr-paste-btn");
    const clearBtn = document.getElementById("tr-clear-btn");
    const inputEl = document.getElementById("tr-input");
    const wordCountEl = document.getElementById("tr-word-count");
    const translateBtn = document.getElementById("tr-translate-btn");
    const speakSrcBtn = document.getElementById("tr-speak-src-btn");
    const speakDstBtn = document.getElementById("tr-speak-dst-btn");
    const copyBtn = document.getElementById("tr-copy-btn");
    const sendReaderBtn = document.getElementById("tr-send-reader-btn");
    const outputBox = document.getElementById("tr-output");
    const matchesBox = document.getElementById("tr-matches-box");
    const statusEl = document.getElementById("tr-status");
    const progressWrap = document.getElementById("tr-progress");
    const progressStage = document.getElementById("tr-progress-stage");
    const progressPct = document.getElementById("tr-progress-pct");
    const progressFill = document.getElementById("tr-progress-fill");

    if (!inputEl || !outputBox || !translateBtn) return;

    let lastTranslation = "";

    const setTrProgress = (visible, msg = "", pct = 0) => {
      if (!progressWrap) return;
      progressWrap.hidden = !visible;
      if (!visible) return;
      const safe = Math.max(0, Math.min(100, Math.round(pct)));
      if (progressStage) progressStage.textContent = msg;
      if (progressPct) progressPct.textContent = `${safe}%`;
      if (progressFill) progressFill.style.width = `${safe}%`;
    };

    const setTrStatus = (msg, isError = false) => {
      if (!statusEl) return;
      if (!msg) {
        statusEl.hidden = true;
        statusEl.textContent = "";
        statusEl.classList.remove("is-error");
        return;
      }
      statusEl.hidden = false;
      statusEl.textContent = msg;
      statusEl.classList.toggle("is-error", isError);
    };

    const updateTrCount = () => {
      const words = inputEl.value.trim() ? inputEl.value.trim().split(/\s+/).length : 0;
      if (wordCountEl) {
        wordCountEl.textContent = currentLang === "en" ? `${words} words` : `${words} từ`;
      }
    };

    const hasViChars = (text) =>
      /[àáạảãâầấậẩẫăằắặẳẵèéẹẻẽêềếệểễìíịỉĩòóọỏõôồốộổỗơờớợởỡùúụủũưừứựửữỳýỵỷỹđ]/i.test(text || "");

    const splitTranslateChunks = (text, maxChars = 380) => {
      const cleaned = String(text || "").replace(/\r\n/g, "\n").trim();
      if (!cleaned) return [];
      const paragraphs = cleaned.split(/\n+/);
      const chunks = [];
      paragraphs.forEach((p, idx) => {
        let rest = p.trim();
        if (!rest) return;
        while (rest.length > maxChars) {
          let cut = rest.lastIndexOf(". ", maxChars);
          if (cut < 80) cut = rest.lastIndexOf(" ", maxChars);
          if (cut < 40) cut = maxChars;
          chunks.push({ text: rest.slice(0, cut + 1).trim(), newPara: false });
          rest = rest.slice(cut + 1).trim();
        }
        if (rest) chunks.push({ text: rest, newPara: idx < paragraphs.length - 1 });
      });
      return chunks;
    };

    const renderMatches = (matches) => {
      if (!matchesBox) return;
      const uniq = Array.from(new Set((matches || []).filter(Boolean))).slice(0, 5);
      if (!uniq.length) {
        matchesBox.hidden = true;
        matchesBox.innerHTML = "";
        return;
      }
      matchesBox.hidden = false;
      matchesBox.innerHTML = "";
      const lbl = document.createElement("span");
      lbl.className = "tr-match-label";
      lbl.textContent = t("tr.matchesLabel");
      matchesBox.appendChild(lbl);
      uniq.forEach((m) => {
        const chip = document.createElement("span");
        chip.className = "tr-match-chip";
        chip.textContent = m;
        matchesBox.appendChild(chip);
      });
    };

    const runTranslation = async () => {
      const raw = inputEl.value.trim();
      if (!raw) {
        setTrStatus(t("tr.emptyErr"), true);
        inputEl.focus();
        return;
      }

      setTrStatus("");
      if (matchesBox) matchesBox.hidden = true;
      const srcVal = srcSelect?.value || "en";
      const sl = srcVal === "auto" ? (hasViChars(raw) ? "vi" : "en") : srcVal;
      let tl = dstSelect?.value || "vi";
      if (srcVal === "auto") {
        tl = sl === "vi" ? "en" : "vi";
        if (dstSelect) dstSelect.value = tl;
      } else if (sl === tl) {
        tl = sl === "en" ? "vi" : "en";
        if (dstSelect) dstSelect.value = tl;
      }

      translateBtn.disabled = true;
      try {
        // Prefer same-origin Vercel serverless endpoint when not running static localhost
        const isLocalhost = /^(localhost|127\.0\.0\.1)$/i.test(window.location.hostname || "");
        if (!isLocalhost) {
          setTrProgress(true, t("tr.translating").replace("{cur}", "1").replace("{tot}", "1"), 45);
          try {
            const apiRes = await fetch("/api/translate", {
              method: "POST",
              headers: { "Content-Type": "application/json" },
              body: JSON.stringify({ text: raw, source: sl, target: tl })
            });
            if (apiRes.ok) {
              const data = await apiRes.json();
              if (data?.translation) {
                lastTranslation = data.translation;
                outputBox.textContent = lastTranslation;
                outputBox.classList.remove("is-placeholder");
                renderMatches(data.matches || []);
                setTrProgress(true, t("tr.doneMsg"), 100);
                setTrStatus(t("tr.doneMsg"), false);
                window.setTimeout(() => setTrProgress(false), 500);
                return;
              }
            }
          } catch {
            // Fall through to CORS-friendly browser API
          }
        }

        // Direct CORS GET via MyMemory API in smart chunks
        const chunks = splitTranslateChunks(raw, 360);
        const outParts = [];
        let collectedMatches = [];
        for (let i = 0; i < chunks.length; i += 1) {
          setTrProgress(
            true,
            t("tr.translating").replace("{cur}", String(i + 1)).replace("{tot}", String(chunks.length)),
            Math.round(((i + 0.4) / chunks.length) * 100)
          );
          const url =
            `https://api.mymemory.translated.net/get?q=${encodeURIComponent(chunks[i].text)}` +
            `&langpair=${encodeURIComponent(`${sl}|${tl}`)}&de=quockhang.dev@example.com`;
          const res = await fetch(url);
          if (!res.ok) throw new Error("Upstream failed");
          const json = await res.json();
          const trText = String(json?.responseData?.translatedText || "").trim();
          outParts.push(trText + (chunks[i].newPara ? "\n\n" : " "));
          if (!collectedMatches.length && Array.isArray(json?.matches)) {
            collectedMatches = json.matches.map((m) => String(m.translation || "").trim());
          }
        }

        lastTranslation = outParts.join("").replace(/[ \t]+\n/g, "\n").trim();
        outputBox.textContent = lastTranslation || t("tr.outputPlaceholder");
        outputBox.classList.toggle("is-placeholder", !lastTranslation);
        renderMatches(collectedMatches);
        setTrStatus(t("tr.doneMsg"), false);
      } catch {
        setTrStatus(t("tr.networkErr"), true);
      } finally {
        setTrProgress(false);
        translateBtn.disabled = false;
      }
    };

    const speakText = (txt, lang) => {
      const clean = String(txt || "").trim();
      if (!clean || !("speechSynthesis" in window)) return;
      window.speechSynthesis.cancel();
      const u = new SpeechSynthesisUtterance(clean.slice(0, 600));
      u.lang = lang === "vi" ? "vi-VN" : "en-US";
      window.speechSynthesis.speak(u);
    };

    const handleTrFile = async (file) => {
      if (!file) return;
      const ext = (file.name || "").split(".").pop().toLowerCase();
      const isImage = (file.type && file.type.startsWith("image/")) || /^(png|jpg|jpeg|webp|bmp|gif)$/.test(ext);
      setTrStatus("");
      try {
        const res = await extractTextFromSourceFile(file, {
          ocrLangs: srcSelect?.value === "vi" ? ["vie", "eng"] : ["eng", "vie"],
          onProgress: (m, pct) => setTrProgress(true, m, pct)
        });
        const txt = String(res.text || "").trim();
        if (!txt) {
          setTrStatus(t("reader.ocrEmpty"), true);
          return;
        }
        inputEl.value = txt;
        updateTrCount();
        await runTranslation();
      } catch (err) {
        setTrStatus(isImage || err?.isOcrLoadError ? t("reader.ocrOffline") : t("reader.ocrEmpty"), true);
      } finally {
        setTrProgress(false);
        if (fileInput) fileInput.value = "";
      }
    };

    inputEl.addEventListener("input", updateTrCount);
    translateBtn.addEventListener("click", runTranslation);

    if (swapBtn && srcSelect && dstSelect) {
      swapBtn.addEventListener("click", () => {
        const curSrc = srcSelect.value === "auto" ? "en" : srcSelect.value;
        const curDst = dstSelect.value;
        srcSelect.value = curDst;
        dstSelect.value = curSrc;
        if (lastTranslation) {
          inputEl.value = lastTranslation;
          lastTranslation = "";
          outputBox.textContent = t("tr.outputPlaceholder");
          outputBox.classList.add("is-placeholder");
          updateTrCount();
        }
      });
    }

    if (pullReaderBtn) {
      pullReaderBtn.addEventListener("click", () => {
        const readerVal = document.getElementById("reader-input")?.value.trim() || "";
        if (!readerVal) {
          setTrStatus(t("tr.emptyErr"), true);
          return;
        }
        inputEl.value = readerVal;
        if (srcSelect) srcSelect.value = "en";
        if (dstSelect) dstSelect.value = "vi";
        updateTrCount();
        runTranslation();
      });
    }

    if (fileInput) {
      fileInput.addEventListener("change", (e) => {
        const f = e.target.files?.[0];
        if (f) handleTrFile(f);
      });
    }

    if (pasteBtn) {
      pasteBtn.addEventListener("click", async () => {
        try {
          const clipText = await navigator.clipboard.readText();
          if (clipText) {
            inputEl.value = clipText;
            updateTrCount();
          }
        } catch {
          setTrStatus(t("reader.pasteDenied"), true);
          inputEl.focus();
        }
      });
    }

    if (clearBtn) {
      clearBtn.addEventListener("click", () => {
        inputEl.value = "";
        lastTranslation = "";
        outputBox.textContent = t("tr.outputPlaceholder");
        outputBox.classList.add("is-placeholder");
        if (matchesBox) matchesBox.hidden = true;
        setTrStatus("");
        updateTrCount();
      });
    }

    if (copyBtn) {
      copyBtn.addEventListener("click", async () => {
        if (!lastTranslation) return;
        try {
          await navigator.clipboard.writeText(lastTranslation);
          copyBtn.textContent = t("contact.copied");
          window.setTimeout(() => {
            copyBtn.textContent = t("contact.copy");
          }, 1800);
        } catch {
          setTrStatus(t("contact.copyError"), true);
        }
      });
    }

    if (speakSrcBtn) {
      speakSrcBtn.addEventListener("click", () => {
        const lang = srcSelect?.value === "vi" || (srcSelect?.value === "auto" && hasViChars(inputEl.value)) ? "vi" : "en";
        speakText(inputEl.value, lang);
      });
    }

    if (speakDstBtn) {
      speakDstBtn.addEventListener("click", () => {
        speakText(lastTranslation, dstSelect?.value || "vi");
      });
    }

    if (sendReaderBtn) {
      sendReaderBtn.addEventListener("click", () => {
        const targetText =
          dstSelect?.value === "en" && lastTranslation ? lastTranslation : inputEl.value.trim();
        const readerBox = document.getElementById("reader-input");
        if (!readerBox || !targetText) return;
        readerBox.value = targetText;
        readerBox.dispatchEvent(new Event("input", { bubbles: true }));
        document.getElementById("english-reader")?.scrollIntoView({ behavior: "smooth", block: "start" });
      });
    }

    outputBox.classList.add("is-placeholder");
    updateTrCount();
    onLanguageChangedCallbacks.push(() => {
      updateTrCount();
      if (!lastTranslation) outputBox.textContent = t("tr.outputPlaceholder");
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
      if (document.documentElement.getAttribute("data-device") === "mobile" || window.innerWidth <= 820) {
        return;
      }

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
        if (document.documentElement.getAttribute("data-device") === "mobile" || window.innerWidth <= 820) {
          return;
        }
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

  function initPortfolioModals() {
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
    initDeviceMode();
    initThemeToggle();
    initLanguageSwitch();
    initHeaderAndNav();
    initMobileDrawer();
    initSchedulePlanner();
    initCashFlowManager();
    initEnglishReader();
    initTranslator();
    initStickyDeckAndParallax();
    initProjectFilters();
    initPortfolioModals();
    initCopyEmail();
    initContactForm();
    initFooterYear();
  });
})();
