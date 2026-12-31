(() => {
  const THEME_STORAGE_KEY = "quockhang-theme-v1";
  const LANG_STORAGE_KEY = "portfolio-lang";
  const PLANNER_STORAGE_KEY_V1 = "quockhang-planner-tasks-v1";
  const PLANNER_STORAGE_KEY = "quockhang-planner-tasks-v2";
  const FOCUS_STORAGE_KEY = "quockhang-planner-focus-v1";
  const CASHFLOW_STORAGE_KEY = "quockhang-cashflow-v1";
  const CASHFLOW_BUDGET_KEY = "quockhang-cashflow-budget-v1";
  const SYNC_META_STORAGE_KEY = "quockhang-sync-meta-v1";
  const DEFAULT_SYNC_ROOM = "quockhang-workspace";
  const CLOUD_SYNC_FALLBACK_ENDPOINT = "https://quockhang-portfolio.vercel.app/api/sync";

  const TRANSLATIONS = {
    vi: {
      skip: "Chuyển đến nội dung chính",
      "nav.home": "TRANG CHỦ",
      "nav.planner": "LỊCH BIỂU",
      "nav.cashflow": "DÒNG TIỀN",
      "nav.utilities": "TIỆN ÍCH",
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
      "hero.liveMood": "Sài Gòn · Thủ công từng dòng code",
      "hero.greeting1": "Xin chào,",
      "hero.greeting2": "tôi là",
      "hero.handnote": "✦ Làm web bằng gu riêng — gọn gàng, có chiều sâu & dùng thật hằng ngày",
      "hero.floatCraft": "UI Có Hồn · 3D Mượt",
      "hero.floatFlow": "Lịch · Dòng tiền · Ảnh .JPG",
      "hero.bio":
        "Sinh viên Công nghệ Thông tin & Web Developer tại TP. Hồ Chí Minh. Yêu thích xây dựng giao diện xanh đại dương nổi bật, quản lý quyển lịch cá nhân thông minh và theo dõi dòng tiền mỗi ngày.",
      "hero.ctaPlanner": "Mở quyển lịch",
      "hero.ctaToday": "Việc hôm nay",
      "hero.ctaCashflow": "Quản lý dòng tiền",
      "hero.ctaUtilities": "Đổi ảnh .JPG",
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
      "import.modeUpdate": "Cập nhật",
      "import.emptyErr": "Chưa tìm thấy việc hợp lệ có đầy đủ ngày/giờ thực tế. Bạn có thể mở 'Xem / sửa chữ đọc được từ ảnh' để kiểm tra rồi bấm 'Phân tích lại chữ này'!",
      "import.allDupSkipped": "Đã đối chiếu {dup} mục — tất cả đều trùng hoàn toàn với lịch hiện có nên đã bỏ qua.",
      "import.ocrOfflineErr": "Không thể khởi chạy bộ nhận dạng OCR ({detail}). Hãy tải lại trang (F5) hoặc bấm 'Dán chữ' để nhập nhanh.",
      "import.ocrNoImageClip": "Trong clipboard hiện chưa có ảnh — hãy chụp ảnh màn hình / sao chép ảnh rồi bấm Ctrl+V vào khung này!",
      "import.pdfScannedErr": "Tệp PDF này là ảnh scan hoặc mã hóa phông chữ đặc biệt — hãy chụp màn hình gửi lên bằng mục Ảnh hoặc lưu dạng .txt/.docx/.csv.",
      "import.appliedMsg": "Đã thêm mới {add} việc và cập nhật {upd} việc vào lịch!",
      "import.filledOneMsg": "Đã tự động nhận diện thông tin và điền ngày, giờ, nội dung công việc lên biểu mẫu!",
      "cf.eyebrow": "// TÀI CHÍNH CÁ NHÂN",
      "cf.title": "Quản Lý Dòng Tiền Thu & Chi",
      "cf.subtitle":
        "Ghi lại tiền nhận vào (lương, trợ cấp, thưởng...) và từng khoản đã chi trong ngày hoặc tháng — tự động tính tổng thu, tổng chi, số dư còn lại và đồng bộ hai chiều.",
      "cf.setBudgetBtn": "Đặt hạn mức tháng",
      "cf.kpiIncome": "Tổng tiền đã nhận (Tiền vào)",
      "cf.kpiExpense": "Tổng tiền đã chi (Tiền ra)",
      "cf.kpiNet": "Số dư hiện có (Thu − Chi)",
      "cf.kpiBudget": "Hạn mức & Còn lại tháng này",
      "cf.typeIncome": "+ Tiền nhận vào",
      "cf.typeExpense": "− Tiền đã chi",
      "cf.formTitle": "Ghi khoản chi tiêu mới",
      "cf.formTitleIncome": "Ghi khoản tiền nhận vào",
      "cf.editFormTitle": "Chỉnh sửa khoản chi",
      "cf.editFormTitleIncome": "Chỉnh sửa khoản tiền nhận",
      "cf.labelAmount": "Số tiền đã chi (VNĐ) *",
      "cf.labelAmountIncome": "Số tiền nhận vào (VNĐ) *",
      "cf.amountPlaceholder": "Ví dụ: 50000, 150.000 hoặc 50k",
      "cf.amountPlaceholderIncome": "Ví dụ: 500000, 2.000.000 hoặc 2tr",
      "cf.labelTitle": "Chi cho việc gì *",
      "cf.labelTitleIncome": "Nhận tiền từ nguồn nào *",
      "cf.titlePlaceholder": "Ví dụ: Cơm trưa, Đổ xăng, Mua giáo trình...",
      "cf.titlePlaceholderIncome": "Ví dụ: Lương tháng, Học bổng, Gia đình gửi, Freelance...",
      "cf.labelDate": "Ngày chi *",
      "cf.labelDateIncome": "Ngày nhận *",
      "cf.labelCategory": "Danh mục",
      "cf.labelMethod": "Hình thức",
      "cf.labelNote": "Ghi chú (tuỳ chọn)",
      "cf.notePlaceholder": "Ví dụ: Tiền mặt, Momo...",
      "cf.addBtn": "+ Ghi khoản đã chi",
      "cf.addBtnIncome": "+ Ghi khoản tiền nhận vào",
      "cf.updateBtn": "Cập nhật khoản chi",
      "cf.updateBtnIncome": "Cập nhật khoản nhận",
      "cf.catSalary": "Lương / Trợ cấp",
      "cf.catFreelance": "Làm thêm / Freelance",
      "cf.catBonus": "Thưởng / Học bổng",
      "cf.catFamily": "Gia đình gửi",
      "cf.catRefund": "Hoàn tiền / Bán đồ",
      "cf.catOtherIn": "Thu khác",
      "cf.catFood": "Ăn uống",
      "cf.catTransport": "Di chuyển / Xăng",
      "cf.catStudy": "Học tập / Công việc",
      "cf.catShopping": "Mua sắm",
      "cf.catBills": "Hóa đơn / Nhà ở",
      "cf.catHealth": "Sức khỏe",
      "cf.catFun": "Giải trí",
      "cf.catOther": "Chi khác",
      "cf.mTransfer": "Chuyển khoản / QR",
      "cf.mCash": "Tiền mặt",
      "cf.mEwallet": "Ví điện tử",
      "cf.fAll": "Tất cả",
      "cf.fIncome": "Tiền vào (+)",
      "cf.fExpense": "Tiền chi (−)",
      "cf.fToday": "Hôm nay",
      "cf.fWeek": "Tuần này",
      "cf.fMonth": "Tháng này",
      "cf.allCats": "Mọi danh mục",
      "cf.exportCsv": "Xuất CSV (Excel)",
      "cf.clearAll": "Xóa dữ liệu dòng tiền",
      "cf.searchPlaceholder": "Tìm khoản thu / chi...",
      "cf.errRequired": "Vui lòng nhập số tiền hợp lệ (> 0), nội dung và ngày giao dịch.",
      "cf.savedMsg": "Đã ghi nhận khoản chi vào dòng tiền.",
      "cf.savedMsgIncome": "Đã ghi nhận khoản tiền nhận vào.",
      "cf.updatedMsg": "Đã cập nhật khoản chi.",
      "cf.updatedMsgIncome": "Đã cập nhật khoản tiền nhận.",
      "cf.emptyList": "Chưa có giao dịch nào trong mục này. Chọn Tiền nhận vào hoặc Tiền đã chi ở khung bên cạnh để bắt đầu!",
      "cf.budgetPrompt": "Nhập hạn mức chi tiêu tháng này (VNĐ, nhập 0 để bỏ hạn mức):",
      "cf.confirmClear": "Bạn có chắc muốn xóa toàn bộ dữ liệu thu & chi đã lưu?",
      "dock.home": "Trang chủ",
      "dock.calendar": "Lịch",
      "dock.today": "Hôm nay",
      "dock.cashflow": "Dòng tiền",
      "dock.utilities": "Ảnh .JPG",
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
      "sync.title": "Đồng bộ Điện thoại ⇄ Laptop",
      "sync.connecting": "Đang kết nối đồng bộ...",
      "sync.roomPrefix": "Mã phòng:",
      "sync.syncNow": "Đồng bộ ngay",
      "sync.copyPhoneLink": "Copy link ĐT",
      "sync.statusSynced": "Đã tự động đồng bộ hai chiều · lúc {time}",
      "sync.statusSyncing": "Đang đồng bộ dữ liệu hai chiều...",
      "sync.statusLocalOnly": "Đã lưu trên máy này (bật Vercel Cloud Storage để đồng bộ ĐT ⇄ Laptop)",
      "sync.statusNeedsDeploy": "Chưa tìm thấy /api/sync trên web — hãy up thêm thư mục api/ + package.json lên Vercel",
      "sync.statusOffline": "Chưa có mạng — tạm lưu trên thiết bị, sẽ tự đồng bộ khi có mạng",
      "sync.statusError": "Chưa kết nối được máy chủ đồng bộ — dữ liệu vẫn an toàn trên máy",
      "sync.roomPrompt": "Nhập mã phòng đồng bộ chung giữa Điện thoại và Laptop (viết liền không dấu, ví dụ: quockhang-workspace):",
      "sync.copiedLink": "Đã sao chép link đồng bộ! Mở link này trên điện thoại để đồng bộ dữ liệu tức thì.",
      "sync.roomSwitched": "Đã chuyển sang mã phòng \"{room}\" — đang đồng bộ...",
      "util.eyebrow": "// TIỆN ÍCH XỬ LÝ ẢNH",
      "util.title": "Chuyển Đổi Ảnh Hàng Loạt Sang .JPG",
      "util.subtitle":
        "Tải lên nhiều ảnh hoặc chọn hàng loạt cùng lúc (tối đa 100 MB / lần) từ mọi định dạng (HEIC/HEIF iPhone, TIFF, RAW, TGA, PNG, WEBP, BMP, GIF, SVG, AVIF, ICO...). Hệ thống tự chuyển sang .JPG chuẩn trên trình duyệt và tải về tất cả chỉ với 1 nút bấm.",
      "util.limitBadge": "TỐI ĐA 100 MB / LẦN · NHIỀU ẢNH CÙNG LÚC",
      "util.dropTitle": "Chọn hoặc kéo thả hàng loạt ảnh vào đây",
      "util.dropHint": "Hỗ trợ mọi đuôi ảnh (HEIC/HEIF iPhone, TIFF, PNG, WEBP, JPG, BMP, GIF, SVG, AVIF, TGA, ICO, RAW...) · Tổng tối đa 100 MB/lần",
      "util.pickBtn": "+ Chọn nhiều ảnh (≤ 100 MB)",
      "util.qualityLabel": "Chất lượng ảnh .JPG",
      "util.bgLabel": "Nền cho ảnh trong suốt (PNG/WEBP/SVG/TIFF)",
      "util.bgWhite": "Trắng tinh (Mặc định)",
      "util.bgLight": "Trắng ngà / Xám nhạt",
      "util.bgDark": "Tối (Slate Đậm)",
      "util.bgBlack": "Đen tuyền",
      "util.reconvertBtn": "Chuyển lại hàng loạt",
      "util.clearBtn": "Xóa tất cả",
      "util.downloadAllZip": "↓ Tải về toàn bộ .JPG (.ZIP)",
      "util.downloadEach": "Tải rời từng ảnh .JPG",
      "util.downloadOne": "Tải .jpg",
      "util.overLimitErr": "Tổng dung lượng vượt quá giới hạn 100 MB/lần (đang là {total} MB). Hãy bỏ bớt ảnh hoặc chọn tệp nhẹ hơn.",
      "util.noValidImages": "Không tìm thấy tệp ảnh hợp lệ để chuyển sang .JPG.",
      "util.convertedDone": "Đã chuyển xong {ok}/{total} ảnh sang .JPG!",
      "util.partialErr": "Đã chuyển {ok}/{total} ảnh sang .JPG ({fail} tệp không hỗ trợ giải mã trên trình duyệt này).",
      "util.zipping": "Đang đóng gói tệp .ZIP để tải về toàn bộ...",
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
      "nav.utilities": "UTILITIES",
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
      "hero.liveMood": "Saigon Studio · Crafted by Hand",
      "hero.greeting1": "Hello,",
      "hero.greeting2": "I am",
      "hero.handnote": "✦ Designed with human warmth, tactile depth & everyday utility",
      "hero.floatCraft": "Human UI · Fluid 3D",
      "hero.floatFlow": "Calendar · Cash · .JPG",
      "hero.bio":
        "IT Student & Web Developer based in Ho Chi Minh City. Focused on vibrant Ocean Blue Light & Dark UI, an interactive physical desk calendar, and daily cash flow tracking.",
      "hero.ctaPlanner": "Open Calendar",
      "hero.ctaToday": "Today's Tasks",
      "hero.ctaCashflow": "Cash Flow",
      "hero.ctaUtilities": "Batch → .JPG",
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
      "import.modeUpdate": "Update",
      "import.emptyErr": "No valid tasks with real date/time were found. Inspect or edit the extracted text above and click Re-analyze!",
      "import.allDupSkipped": "Checked {dup} item(s) — all are exact duplicates already in your calendar and were skipped.",
      "import.ocrOfflineErr": "Could not start OCR engine ({detail}). Please refresh (F5) or click 'Paste text'.",
      "import.ocrNoImageClip": "No image found in clipboard — copy/screenshot an image and press Ctrl+V here!",
      "import.pdfScannedErr": "This PDF looks scanned — please upload a screenshot image above or export as .txt/.docx/.csv.",
      "import.appliedMsg": "Added {add} new task(s) and updated {upd} existing task(s)!",
      "import.filledOneMsg": "Auto-detected date, time & task details and populated the form!",
      "cf.eyebrow": "// PERSONAL FINANCE",
      "cf.title": "Income & Expense Cash Flow",
      "cf.subtitle":
        "Log money received (salary, allowance, freelance...) and expenses by day or month — automatically computes total inflow, outflow, net balance, and two-way sync.",
      "cf.setBudgetBtn": "Set Monthly Budget",
      "cf.kpiIncome": "Total Received (Income)",
      "cf.kpiExpense": "Total Spent (Expense)",
      "cf.kpiNet": "Net Balance (In − Out)",
      "cf.kpiBudget": "Monthly Budget & Left",
      "cf.typeIncome": "+ Money Received",
      "cf.typeExpense": "− Money Spent",
      "cf.formTitle": "Log New Expense",
      "cf.formTitleIncome": "Log Money Received",
      "cf.editFormTitle": "Edit Expense",
      "cf.editFormTitleIncome": "Edit Income Entry",
      "cf.labelAmount": "Amount Spent (VND) *",
      "cf.labelAmountIncome": "Amount Received (VND) *",
      "cf.amountPlaceholder": "e.g. 50000, 150.000, or 50k",
      "cf.amountPlaceholderIncome": "e.g. 500000, 2.000.000, or 2tr",
      "cf.labelTitle": "Expense Description *",
      "cf.labelTitleIncome": "Income Source *",
      "cf.titlePlaceholder": "e.g. Lunch, Fuel, Textbook...",
      "cf.titlePlaceholderIncome": "e.g. Salary, Scholarship, Family support, Freelance...",
      "cf.labelDate": "Date *",
      "cf.labelDateIncome": "Received Date *",
      "cf.labelCategory": "Category",
      "cf.labelMethod": "Method",
      "cf.labelNote": "Note (optional)",
      "cf.notePlaceholder": "e.g. Cash, store name...",
      "cf.addBtn": "+ Add Expense",
      "cf.addBtnIncome": "+ Add Income",
      "cf.updateBtn": "Update Expense",
      "cf.updateBtnIncome": "Update Income",
      "cf.catSalary": "Salary / Allowance",
      "cf.catFreelance": "Part-time / Freelance",
      "cf.catBonus": "Bonus / Scholarship",
      "cf.catFamily": "Family Support",
      "cf.catRefund": "Refund / Resale",
      "cf.catOtherIn": "Other Income",
      "cf.catFood": "Food & Drinks",
      "cf.catTransport": "Transport / Fuel",
      "cf.catStudy": "Study / Work",
      "cf.catShopping": "Shopping",
      "cf.catBills": "Bills / Housing",
      "cf.catHealth": "Health",
      "cf.catFun": "Entertainment",
      "cf.catOther": "Other Expense",
      "cf.mTransfer": "Bank Transfer / QR",
      "cf.mCash": "Cash",
      "cf.mEwallet": "E-Wallet",
      "cf.fAll": "All",
      "cf.fIncome": "Income (+)",
      "cf.fExpense": "Expense (−)",
      "cf.fToday": "Today",
      "cf.fWeek": "This Week",
      "cf.fMonth": "This Month",
      "cf.allCats": "All Categories",
      "cf.exportCsv": "Export CSV (Excel)",
      "cf.clearAll": "Clear Cash Flow",
      "cf.searchPlaceholder": "Search income / expenses...",
      "cf.errRequired": "Please enter a valid amount (> 0), description, and date.",
      "cf.savedMsg": "Expense recorded in your cash flow.",
      "cf.savedMsgIncome": "Income recorded in your cash flow.",
      "cf.updatedMsg": "Expense updated.",
      "cf.updatedMsgIncome": "Income entry updated.",
      "cf.emptyList": "No transactions here yet. Pick Money Received or Money Spent on the left to start tracking!",
      "cf.budgetPrompt": "Enter monthly spending budget (VND, enter 0 to remove limit):",
      "cf.confirmClear": "Are you sure you want to clear all recorded income & expense entries?",
      "dock.home": "Home",
      "dock.calendar": "Calendar",
      "dock.today": "Today",
      "dock.cashflow": "Cash Flow",
      "dock.utilities": "To .JPG",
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
      "sync.title": "Phone ⇄ Laptop Sync",
      "sync.connecting": "Connecting to sync...",
      "sync.roomPrefix": "Room:",
      "sync.syncNow": "Sync now",
      "sync.copyPhoneLink": "Copy phone link",
      "sync.statusSynced": "Two-way auto-synced · at {time}",
      "sync.statusSyncing": "Syncing data across devices...",
      "sync.statusLocalOnly": "Saved locally (connect Vercel Cloud Storage to enable Phone ⇄ Laptop sync)",
      "sync.statusNeedsDeploy": "Missing /api/sync on server — upload the api/ folder + package.json to Vercel",
      "sync.statusOffline": "Offline — saved locally, will auto-sync when back online",
      "sync.statusError": "Sync server unreachable right now — data remains saved locally",
      "sync.roomPrompt": "Enter shared sync room code for Phone & Laptop (letters, numbers, dashes):",
      "sync.copiedLink": "Sync link copied! Open it on your phone to access the exact same data.",
      "sync.roomSwitched": "Switched sync room to \"{room}\" — syncing...",
      "util.eyebrow": "// BATCH IMAGE UTILITIES",
      "util.title": "Batch Convert Images to .JPG",
      "util.subtitle":
        "Upload multiple images at once (up to 100 MB per batch) in any format (HEIC/HEIF, TIFF, RAW, TGA, PNG, WEBP, BMP, GIF, SVG, AVIF, ICO...). Converts everything to standard .JPG locally with one-click download all.",
      "util.limitBadge": "UP TO 100 MB / BATCH · MULTI-IMAGE",
      "util.dropTitle": "Drop or select multiple images here",
      "util.dropHint": "Supports all image extensions (HEIC/HEIF, TIFF, PNG, WEBP, JPG, BMP, GIF, SVG, AVIF, TGA, ICO, RAW...) · Max 100 MB per batch",
      "util.pickBtn": "+ Select Images (≤ 100 MB)",
      "util.qualityLabel": ".JPG Quality",
      "util.bgLabel": "Background for transparent images (PNG/WEBP/SVG/TIFF)",
      "util.bgWhite": "Pure White (Default)",
      "util.bgLight": "Soft Ivory / Light Gray",
      "util.bgDark": "Dark Slate",
      "util.bgBlack": "Pure Black",
      "util.reconvertBtn": "Re-convert all",
      "util.clearBtn": "Clear all",
      "util.downloadAllZip": "↓ Download All .JPG (.ZIP)",
      "util.downloadEach": "Download individually",
      "util.downloadOne": "Download .jpg",
      "util.overLimitErr": "Batch size exceeds 100 MB per upload ({total} MB). Please select fewer files.",
      "util.noValidImages": "No valid image files found to convert to .JPG.",
      "util.convertedDone": "Converted {ok}/{total} image(s) to .JPG!",
      "util.partialErr": "Converted {ok}/{total} image(s) ({fail} file(s) could not be decoded by this browser).",
      "util.zipping": "Packaging all .JPG files into .ZIP...",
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

  function normalizeSyncRoom(raw) {
    const cleaned = String(raw || "")
      .trim()
      .toLowerCase()
      .replace(/[^a-z0-9_-]+/g, "-")
      .replace(/^-+|-+$/g, "")
      .slice(0, 48);
    return cleaned.length >= 2 ? cleaned : DEFAULT_SYNC_ROOM;
  }

  const workspaceSync = (() => {
    const plannerListeners = [];
    const cashflowListeners = [];

    let pushTimer = null;
    let pollTimer = null;
    let isSyncing = false;
    let pendingPush = false;
    let initialPullDone = false;
    let lastStatusMode = "syncing";
    let lastStatusCustom = "";
    let preferredSyncEndpoint = (() => {
      try {
        const proto = String(window.location?.protocol || "").toLowerCase();
        if (proto === "file:") return CLOUD_SYNC_FALLBACK_ENDPOINT;
      } catch {}
      return "/api/sync";
    })();
    let syncChannel = null;
    try {
      if (typeof window.BroadcastChannel === "function") {
        syncChannel = new window.BroadcastChannel("quockhang-sync-v1");
      }
    } catch {}

    const sanitizeDeletedMapClient = (raw) => {
      if (!raw || typeof raw !== "object" || Array.isArray(raw)) return {};
      const out = [];
      for (const [k, v] of Object.entries(raw)) {
        const id = String(k || "").trim();
        const ts = Number(v);
        if (id && Number.isFinite(ts) && ts > 0) out.push([id, Math.round(ts)]);
      }
      out.sort((a, b) => b[1] - a[1]);
      return Object.fromEntries(out.slice(0, 500));
    };

    const loadMeta = () => {
      const base = {
        room: DEFAULT_SYNC_ROOM,
        deletedTasks: {},
        deletedExpenses: {},
        focusUpdatedAt: 0,
        budgetUpdatedAt: 0,
        lastSyncedAt: 0
      };
      try {
        const raw = localStorage.getItem(SYNC_META_STORAGE_KEY);
        if (raw) {
          const parsed = JSON.parse(raw);
          if (parsed && typeof parsed === "object") {
            base.room = normalizeSyncRoom(parsed.room);
            base.deletedTasks = sanitizeDeletedMapClient(parsed.deletedTasks);
            base.deletedExpenses = sanitizeDeletedMapClient(parsed.deletedExpenses);
            base.focusUpdatedAt = Math.max(0, Math.round(Number(parsed.focusUpdatedAt) || 0));
            base.budgetUpdatedAt = Math.max(0, Math.round(Number(parsed.budgetUpdatedAt) || 0));
            base.lastSyncedAt = Math.max(0, Math.round(Number(parsed.lastSyncedAt) || 0));
          }
        }
      } catch {
        // Ignore storage read errors
      }
      try {
        const search = window.location?.search || "";
        if (search) {
          const roomParam = new URLSearchParams(search).get("sync");
          if (roomParam && roomParam.trim().length >= 2) {
            base.room = normalizeSyncRoom(roomParam);
            localStorage.setItem(SYNC_META_STORAGE_KEY, JSON.stringify(base));
          }
        }
      } catch {
        // Ignore URL parsing errors
      }
      return base;
    };

    let meta = loadMeta();

    const saveMeta = () => {
      try {
        localStorage.setItem(SYNC_META_STORAGE_KEY, JSON.stringify(meta));
      } catch {
        // Ignore storage errors
      }
    };

    const formatClock = (ts) => {
      const d = new Date(ts || Date.now());
      return `${String(d.getHours()).padStart(2, "0")}:${String(d.getMinutes()).padStart(2, "0")}:${String(d.getSeconds()).padStart(2, "0")}`;
    };

    const updateSyncBarUI = (mode = lastStatusMode, customMsg = "") => {
      lastStatusMode = mode;
      lastStatusCustom = customMsg;
      const bar = document.getElementById("workspace-sync-bar");
      const statusTextEl = document.getElementById("sync-status-text");
      const roomLabelEl = document.getElementById("sync-room-label");
      if (roomLabelEl) roomLabelEl.textContent = meta.room;
      if (bar) bar.setAttribute("data-sync", mode);
      if (!statusTextEl) return;
      if (customMsg) {
        statusTextEl.textContent = customMsg;
        return;
      }
      if (mode === "synced") {
        statusTextEl.textContent = t("sync.statusSynced").replace("{time}", formatClock(meta.lastSyncedAt || Date.now()));
      } else if (mode === "syncing") {
        statusTextEl.textContent = t("sync.statusSyncing");
      } else if (mode === "local") {
        statusTextEl.textContent = navigator?.onLine === false ? t("sync.statusOffline") : t("sync.statusLocalOnly");
      } else if (mode === "needs_deploy") {
        statusTextEl.textContent = t("sync.statusNeedsDeploy");
      } else {
        statusTextEl.textContent = t("sync.statusError");
      }
    };

    const collectLocalState = () => {
      let tasksArr = [];
      let expensesArr = [];
      let focusGoal = "";
      let monthlyBudget = 0;

      try {
        const rawT = localStorage.getItem(PLANNER_STORAGE_KEY);
        const parsedT = rawT ? JSON.parse(rawT) : [];
        if (Array.isArray(parsedT)) {
          tasksArr = parsedT.map((x) => {
            const id = String(x?.id || "");
            const isSeed = id.startsWith("seed-");
            const created = Number(x?.createdAt) || (isSeed ? 1700000000000 : Date.now());
            const updated = Number(x?.updatedAt) || (isSeed ? (x?.done ? created : 0) : created);
            return { ...x, createdAt: created, updatedAt: updated };
          });
        }
      } catch {}

      try {
        focusGoal = localStorage.getItem(FOCUS_STORAGE_KEY) || "";
        if (focusGoal && !meta.focusUpdatedAt) {
          meta.focusUpdatedAt = 1;
        }
      } catch {}

      try {
        const rawE = localStorage.getItem(CASHFLOW_STORAGE_KEY);
        const parsedE = rawE ? JSON.parse(rawE) : [];
        if (Array.isArray(parsedE)) {
          expensesArr = parsedE.map((x) => {
            const created = Number(x?.createdAt) || Date.now();
            return { ...x, createdAt: created, updatedAt: Number(x?.updatedAt) || created };
          });
        }
      } catch {}

      try {
        const b = Math.round(Number(localStorage.getItem(CASHFLOW_BUDGET_KEY) || 0));
        monthlyBudget = Number.isFinite(b) && b > 0 ? b : 0;
        if (monthlyBudget > 0 && !meta.budgetUpdatedAt) {
          meta.budgetUpdatedAt = 1;
        }
      } catch {}

      return {
        version: 1,
        updatedAt: Date.now(),
        tasks: tasksArr,
        deletedTasks: meta.deletedTasks,
        focusGoal,
        focusUpdatedAt: meta.focusUpdatedAt,
        expenses: expensesArr,
        deletedExpenses: meta.deletedExpenses,
        monthlyBudget,
        budgetUpdatedAt: meta.budgetUpdatedAt
      };
    };

    const itemFreshnessClient = (item) => {
      if (!item) return 0;
      const upd = Number(item.updatedAt) || 0;
      const cre = item.id?.startsWith("seed-") ? 0 : Number(item.createdAt) || 0;
      return Math.max(upd, cre);
    };

    const mergeCollectionsClient = (listA, delA, listB, delB) => {
      const mapA = new Map((listA || []).map((x) => [x.id, x]));
      const mapB = new Map((listB || []).map((x) => [x.id, x]));
      const ids = new Set([
        ...mapA.keys(),
        ...mapB.keys(),
        ...Object.keys(delA || {}),
        ...Object.keys(delB || {})
      ]);
      const items = [];
      const deleted = {};
      for (const id of ids) {
        const a = mapA.get(id) || null;
        const b = mapB.get(id) || null;
        const tA = itemFreshnessClient(a);
        const tB = itemFreshnessClient(b);
        const best = !a ? b : !b ? a : tB > tA ? b : a;
        const bestTime = Math.max(tA, tB);
        const delTime = Math.max(Number(delA?.[id]) || 0, Number(delB?.[id]) || 0);
        if (delTime > 0 && (!best || delTime >= bestTime)) {
          deleted[id] = delTime;
        } else if (best) {
          items.push(best);
        }
      }
      items.sort((a, b) => (Number(b.createdAt) || 0) - (Number(a.createdAt) || 0));
      return { items, deleted: sanitizeDeletedMapClient(deleted) };
    };

    const mergeStatesClient = (localState, remoteState) => {
      if (!remoteState) return localState;
      const tasksMerged = mergeCollectionsClient(
        localState.tasks,
        localState.deletedTasks,
        remoteState.tasks,
        remoteState.deletedTasks
      );
      const expensesMerged = mergeCollectionsClient(
        localState.expenses,
        localState.deletedExpenses,
        remoteState.expenses,
        remoteState.deletedExpenses
      );

      let focusGoal = localState.focusGoal;
      let focusUpdatedAt = localState.focusUpdatedAt;
      const rFocusTs = Number(remoteState.focusUpdatedAt) || 0;
      if (rFocusTs > focusUpdatedAt || (rFocusTs === focusUpdatedAt && !focusGoal && remoteState.focusGoal)) {
        focusGoal = remoteState.focusGoal || "";
        focusUpdatedAt = rFocusTs;
      }

      let monthlyBudget = localState.monthlyBudget;
      let budgetUpdatedAt = localState.budgetUpdatedAt;
      const rBudgetTs = Number(remoteState.budgetUpdatedAt) || 0;
      if (rBudgetTs > budgetUpdatedAt) {
        monthlyBudget = Math.max(0, Math.round(Number(remoteState.monthlyBudget) || 0));
        budgetUpdatedAt = rBudgetTs;
      }

      return {
        version: 1,
        updatedAt: Math.max(Number(localState.updatedAt) || 0, Number(remoteState.updatedAt) || 0, Date.now()),
        tasks: tasksMerged.items,
        deletedTasks: tasksMerged.deleted,
        focusGoal,
        focusUpdatedAt,
        expenses: expensesMerged.items,
        deletedExpenses: expensesMerged.deleted,
        monthlyBudget,
        budgetUpdatedAt
      };
    };

    const applyStateAndRefresh = (merged, { fromBroadcast = false } = {}) => {
      if (!merged) return;
      try {
        localStorage.setItem(PLANNER_STORAGE_KEY, JSON.stringify(merged.tasks || []));
        if (merged.focusUpdatedAt > 0 && merged.focusGoal) {
          localStorage.setItem(FOCUS_STORAGE_KEY, merged.focusGoal);
        }
        localStorage.setItem(CASHFLOW_STORAGE_KEY, JSON.stringify(merged.expenses || []));
        if (merged.budgetUpdatedAt > 0) {
          localStorage.setItem(CASHFLOW_BUDGET_KEY, String(merged.monthlyBudget || 0));
        }
      } catch {
        // Ignore storage errors
      }

      meta.deletedTasks = sanitizeDeletedMapClient(merged.deletedTasks);
      meta.deletedExpenses = sanitizeDeletedMapClient(merged.deletedExpenses);
      meta.focusUpdatedAt = Math.max(0, Math.round(Number(merged.focusUpdatedAt) || 0));
      meta.budgetUpdatedAt = Math.max(0, Math.round(Number(merged.budgetUpdatedAt) || 0));
      meta.lastSyncedAt = Date.now();
      saveMeta();

      if (!fromBroadcast && syncChannel) {
        try {
          syncChannel.postMessage({ room: meta.room, state: merged });
        } catch {}
      }

      plannerListeners.forEach((fn) => {
        try {
          fn({
            tasks: Array.isArray(merged.tasks) ? merged.tasks : [],
            focusGoal: merged.focusGoal || "",
            hasFocus: meta.focusUpdatedAt > 0 && Boolean(merged.focusGoal)
          });
        } catch {}
      });

      cashflowListeners.forEach((fn) => {
        try {
          fn({
            expenses: Array.isArray(merged.expenses) ? merged.expenses : [],
            monthlyBudget: Math.max(0, Math.round(Number(merged.monthlyBudget) || 0)),
            hasBudget: meta.budgetUpdatedAt > 0
          });
        } catch {}
      });
    };

    const canUseCloudEndpoint = () => {
      try {
        return typeof fetch === "function" && /^(https?|file):$/i.test(window.location?.protocol || "");
      } catch {
        return false;
      }
    };

    const isFallbackOrigin = () => {
      try {
        const origin = String(window.location?.origin || "").toLowerCase();
        return origin && origin === new URL(CLOUD_SYNC_FALLBACK_ENDPOINT).origin.toLowerCase();
      } catch {
        return false;
      }
    };

    const parseJsonResponseSafe = async (res) => {
      const text = await res.text();
      if (!text) return null;
      const trimmed = text.trim();
      const ch0 = trimmed.charCodeAt(0);
      if (ch0 !== 123 && ch0 !== 91) return null;
      return JSON.parse(trimmed);
    };

    const fetchSyncJson = async (method, { query = "", payload = null } = {}) => {
      const candidates = [];
      if (preferredSyncEndpoint === "/api/sync") {
        candidates.push("/api/sync");
        if (!isFallbackOrigin()) {
          candidates.push(CLOUD_SYNC_FALLBACK_ENDPOINT);
        }
      } else {
        candidates.push(preferredSyncEndpoint);
      }

      let lastErr = null;
      let saw404OrMissingApi = false;
      for (const endpoint of candidates) {
        const url = method === "GET" && query ? `${endpoint}?${query}` : endpoint;
        const init =
          method === "POST"
            ? {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify(payload || {}),
                cache: "no-store"
              }
            : { method: "GET", cache: "no-store" };
        try {
          const res = await fetch(url, init);
          if (res.status === 404 || res.status === 405 || res.status === 501) {
            saw404OrMissingApi = true;
            continue;
          }
          if (!res.ok) {
            lastErr = new Error(`HTTP ${res.status}`);
            continue;
          }
          const json = await parseJsonResponseSafe(res);
          if (!json || typeof json !== "object") {
            saw404OrMissingApi = true;
            continue;
          }
          preferredSyncEndpoint = endpoint;
          return json;
        } catch (err) {
          lastErr = err;
        }
      }
      if (saw404OrMissingApi && !lastErr) {
        const missingErr = new Error("MISSING_API_SYNC");
        missingErr.code = "MISSING_API_SYNC";
        throw missingErr;
      }
      throw lastErr || new Error("Sync endpoint unavailable");
    };

    const syncNow = async ({ pushLocal = false, reason = "poll" } = {}) => {
      if (!canUseCloudEndpoint()) {
        updateSyncBarUI("local");
        return null;
      }
      if (navigator?.onLine === false) {
        updateSyncBarUI("local");
        return null;
      }
      if (isSyncing) {
        if (pushLocal) pendingPush = true;
        return null;
      }

      isSyncing = true;
      if (reason === "manual" || !initialPullDone) {
        updateSyncBarUI("syncing");
      }

      try {
        let shouldPush = pushLocal || pendingPush;
        pendingPush = false;

        if (!initialPullDone && !shouldPush) {
          const getJson = await fetchSyncJson("GET", {
            query: `room=${encodeURIComponent(meta.room)}&_=${Date.now()}`
          });
          if (!getJson?.configured) {
            initialPullDone = true;
            updateSyncBarUI("local");
            return getJson;
          }
          initialPullDone = true;
          const localState = collectLocalState();
          if (getJson.empty || !getJson.state) {
            shouldPush = true;
          } else {
            const remoteJsonStr = JSON.stringify(getJson.state);
            const merged = mergeStatesClient(localState, getJson.state);
            applyStateAndRefresh(merged);
            const localHasNewer =
              JSON.stringify(merged.tasks) !== JSON.stringify(getJson.state.tasks || []) ||
              JSON.stringify(merged.expenses) !== JSON.stringify(getJson.state.expenses || []) ||
              merged.focusUpdatedAt > (getJson.state.focusUpdatedAt || 0) ||
              merged.budgetUpdatedAt > (getJson.state.budgetUpdatedAt || 0) ||
              Object.keys(merged.deletedTasks).length > Object.keys(getJson.state.deletedTasks || {}).length ||
              Object.keys(merged.deletedExpenses).length > Object.keys(getJson.state.deletedExpenses || {}).length;
            if (!localHasNewer && remoteJsonStr) {
              updateSyncBarUI("synced");
              return getJson;
            }
            shouldPush = true;
          }
        }

        if (shouldPush) {
          const localState = collectLocalState();
          const postJson = await fetchSyncJson("POST", {
            payload: { room: meta.room, state: localState }
          });
          initialPullDone = true;
          if (!postJson?.configured) {
            updateSyncBarUI("local");
            return postJson;
          }
          if (postJson.state) {
            applyStateAndRefresh(postJson.state);
          }
          updateSyncBarUI("synced");
          return postJson;
        }

        const pollJson = await fetchSyncJson("GET", {
          query: `room=${encodeURIComponent(meta.room)}&_=${Date.now()}`
        });
        if (!pollJson?.configured) {
          updateSyncBarUI("local");
          return pollJson;
        }
        if (pollJson.state) {
          const merged = mergeStatesClient(collectLocalState(), pollJson.state);
          applyStateAndRefresh(merged);
        }
        meta.lastSyncedAt = Date.now();
        saveMeta();
        updateSyncBarUI("synced");
        return pollJson;
      } catch (err) {
        updateSyncBarUI(err?.code === "MISSING_API_SYNC" ? "needs_deploy" : "error");
        return null;
      } finally {
        isSyncing = false;
        if (pendingPush) {
          window.setTimeout(() => {
            syncNow({ pushLocal: true, reason: "pending" });
          }, 120);
        }
      }
    };

    const schedulePush = (reason = "edit") => {
      pendingPush = true;
      if (pushTimer) window.clearTimeout(pushTimer);
      pushTimer = window.setTimeout(() => {
        pushTimer = null;
        syncNow({ pushLocal: true, reason });
      }, 450);
    };

    const flushPushBeacon = () => {
      if (!pendingPush && !pushTimer) return;
      if (!canUseCloudEndpoint() || navigator?.onLine === false) return;
      if (pushTimer) {
        window.clearTimeout(pushTimer);
        pushTimer = null;
      }
      pendingPush = false;
      try {
        fetch(preferredSyncEndpoint, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ room: meta.room, state: collectLocalState() }),
          keepalive: true
        }).catch(() => {});
      } catch {}
    };

    const markTasksDeleted = (ids) => {
      const now = Date.now();
      let changed = false;
      (ids || []).forEach((id) => {
        const clean = String(id || "").trim();
        if (clean) {
          meta.deletedTasks[clean] = now;
          changed = true;
        }
      });
      if (changed) {
        meta.deletedTasks = sanitizeDeletedMapClient(meta.deletedTasks);
        saveMeta();
      }
    };

    const markExpensesDeleted = (ids) => {
      const now = Date.now();
      let changed = false;
      (ids || []).forEach((id) => {
        const clean = String(id || "").trim();
        if (clean) {
          meta.deletedExpenses[clean] = now;
          changed = true;
        }
      });
      if (changed) {
        meta.deletedExpenses = sanitizeDeletedMapClient(meta.deletedExpenses);
        saveMeta();
      }
    };

    const setFocusUpdatedAt = (ts = Date.now()) => {
      meta.focusUpdatedAt = Math.max(meta.focusUpdatedAt + 1, Math.round(ts));
      saveMeta();
    };

    const setBudgetUpdatedAt = (ts = Date.now()) => {
      meta.budgetUpdatedAt = Math.max(meta.budgetUpdatedAt + 1, Math.round(ts));
      saveMeta();
    };

    const bindUI = () => {
      const roomBtn = document.getElementById("sync-room-btn");
      const nowBtn = document.getElementById("sync-now-btn");
      const copyBtn = document.getElementById("sync-copy-link-btn");

      updateSyncBarUI(lastStatusMode, lastStatusCustom);

      if (nowBtn) {
        nowBtn.addEventListener("click", () => {
          syncNow({ pushLocal: true, reason: "manual" });
        });
      }

      if (roomBtn) {
        roomBtn.addEventListener("click", () => {
          const next = window.prompt(t("sync.roomPrompt"), meta.room);
          if (!next || !next.trim()) return;
          const clean = normalizeSyncRoom(next);
          if (clean === meta.room) {
            syncNow({ pushLocal: true, reason: "manual" });
            return;
          }
          meta.room = clean;
          initialPullDone = false;
          saveMeta();
          updateSyncBarUI("syncing", t("sync.roomSwitched").replace("{room}", clean));
          syncNow({ pushLocal: false, reason: "room-switch" });
        });
      }

      if (copyBtn) {
        copyBtn.addEventListener("click", async () => {
          const base = /^https?:$/i.test(window.location?.protocol || "")
            ? `${window.location.origin}${window.location.pathname}`
            : "https://quockhang-portfolio.vercel.app/";
          const link = `${base}?sync=${encodeURIComponent(meta.room)}#planner`;
          let copied = false;
          try {
            if (navigator.clipboard && typeof navigator.clipboard.writeText === "function") {
              await navigator.clipboard.writeText(link);
              copied = true;
            }
          } catch {}
          if (!copied) {
            try {
              const ta = document.createElement("textarea");
              ta.value = link;
              ta.style.position = "fixed";
              ta.style.opacity = "0";
              document.body.appendChild(ta);
              ta.select();
              copied = document.execCommand("copy");
              ta.remove();
            } catch {}
          }
          updateSyncBarUI(lastStatusMode, copied ? t("sync.copiedLink") : link);
        });
      }

      onLanguageChangedCallbacks.push(() => {
        updateSyncBarUI(lastStatusMode);
      });
    };

    const start = () => {
      bindUI();
      if (!canUseCloudEndpoint()) {
        updateSyncBarUI("local");
        return;
      }

      syncNow({ pushLocal: false, reason: "boot" });

      if (pollTimer) window.clearInterval(pollTimer);
      pollTimer = window.setInterval(() => {
        if (document.visibilityState === "visible") {
          syncNow({ pushLocal: pendingPush, reason: "poll" });
        }
      }, 8000);

      document.addEventListener("visibilitychange", () => {
        if (document.visibilityState === "hidden") {
          flushPushBeacon();
        } else if (document.visibilityState === "visible") {
          syncNow({ pushLocal: pendingPush, reason: "visibility" });
        }
      });

      window.addEventListener("focus", () => {
        syncNow({ pushLocal: pendingPush, reason: "focus" });
      });

      window.addEventListener("online", () => {
        syncNow({ pushLocal: true, reason: "online" });
      });

      window.addEventListener("pagehide", flushPushBeacon);

      if (syncChannel) {
        syncChannel.addEventListener("message", (evt) => {
          const data = evt?.data;
          if (data && data.room === meta.room && data.state) {
            const merged = mergeStatesClient(collectLocalState(), data.state);
            applyStateAndRefresh(merged, { fromBroadcast: true });
          }
        });
      }

      window.addEventListener("storage", (e) => {
        if (
          e.key === PLANNER_STORAGE_KEY ||
          e.key === FOCUS_STORAGE_KEY ||
          e.key === CASHFLOW_STORAGE_KEY ||
          e.key === CASHFLOW_BUDGET_KEY
        ) {
          meta = loadMeta();
          applyStateAndRefresh(collectLocalState(), { fromBroadcast: true });
        }
      });
    };

    return {
      start,
      syncNow,
      schedulePush,
      markTasksDeleted,
      markExpensesDeleted,
      setFocusUpdatedAt,
      setBudgetUpdatedAt,
      getMeta: () => meta,
      onPlannerUpdate: (fn) => plannerListeners.push(fn),
      onCashflowUpdate: (fn) => cashflowListeners.push(fn)
    };
  })();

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
      ["today-quick-title", "today.quickPlaceholder"],
      ["task-paste-raw", "import.pastePlaceholder"],
      ["cf-amount", "cf.amountPlaceholder"],
      ["cf-title", "cf.titlePlaceholder"],
      ["cf-note", "cf.notePlaceholder"],
      ["cf-search", "cf.searchPlaceholder"]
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

  function resolveLocalAssetUrl(relPath) {
    try {
      return new URL(relPath, window.location.href).href;
    } catch {
      return relPath;
    }
  }

  function loadExternalScript(src, { timeoutMs = 20000, useCors = false } = {}) {
    return new Promise((resolve, reject) => {
      const s = document.createElement("script");
      s.src = src;
      s.async = true;
      if (useCors) s.crossOrigin = "anonymous";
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

  let pdfJsScriptPromise = null;
  let mammothScriptPromise = null;
  let xlsxScriptPromise = null;
  let heicScriptPromise = null;
  let pakoScriptPromise = null;
  let tiffScriptPromise = null;

  async function loadScriptLibrary(checkFn, sources, errorMsg) {
    if (checkFn()) return checkFn();
    for (const item of sources) {
      try {
        await loadExternalScript(item.url, item);
        if (checkFn()) return checkFn();
      } catch {
        // Try next source
      }
    }
    throw new Error(errorMsg);
  }

  async function ensurePdfJsLoaded() {
    if (window.pdfjsLib && typeof window.pdfjsLib.getDocument === "function") {
      return window.pdfjsLib;
    }
    if (!pdfJsScriptPromise) {
      pdfJsScriptPromise = loadScriptLibrary(
        () => (window.pdfjsLib && typeof window.pdfjsLib.getDocument === "function" ? window.pdfjsLib : null),
        [
          { url: resolveLocalAssetUrl("vendor/docs/pdf.min.js"), useCors: false, timeoutMs: 12000 },
          { url: "https://cdn.jsdelivr.net/npm/pdfjs-dist@3.11.174/build/pdf.min.js", useCors: true, timeoutMs: 20000 }
        ],
        "PDF.js library unavailable"
      )
        .then((lib) => {
          if (lib && lib.GlobalWorkerOptions && !lib.GlobalWorkerOptions.workerSrc) {
            const loadedLocal = Array.from(document.scripts || []).some((s) => (s.src || "").includes("vendor/docs/pdf.min.js"));
            lib.GlobalWorkerOptions.workerSrc = loadedLocal
              ? resolveLocalAssetUrl("vendor/docs/pdf.worker.min.js")
              : "https://cdn.jsdelivr.net/npm/pdfjs-dist@3.11.174/build/pdf.worker.min.js";
          }
          return lib;
        })
        .catch((err) => {
          pdfJsScriptPromise = null;
          throw err;
        });
    }
    return pdfJsScriptPromise;
  }

  async function ensureMammothLoaded() {
    if (window.mammoth && typeof window.mammoth.convertToHtml === "function") {
      return window.mammoth;
    }
    if (!mammothScriptPromise) {
      mammothScriptPromise = loadScriptLibrary(
        () => (window.mammoth && typeof window.mammoth.convertToHtml === "function" ? window.mammoth : null),
        [
          { url: resolveLocalAssetUrl("vendor/docs/mammoth.browser.min.js"), useCors: false, timeoutMs: 12000 },
          { url: "https://cdn.jsdelivr.net/npm/mammoth@1.8.0/mammoth.browser.min.js", useCors: true, timeoutMs: 20000 }
        ],
        "Mammoth library unavailable"
      ).catch((err) => {
        mammothScriptPromise = null;
        throw err;
      });
    }
    return mammothScriptPromise;
  }

  async function ensureXlsxLoaded() {
    if (window.XLSX && typeof window.XLSX.read === "function") {
      return window.XLSX;
    }
    if (!xlsxScriptPromise) {
      xlsxScriptPromise = loadScriptLibrary(
        () => (window.XLSX && typeof window.XLSX.read === "function" ? window.XLSX : null),
        [
          { url: resolveLocalAssetUrl("vendor/docs/xlsx.full.min.js"), useCors: false, timeoutMs: 12000 },
          { url: "https://cdn.jsdelivr.net/npm/xlsx@0.18.5/dist/xlsx.full.min.js", useCors: true, timeoutMs: 20000 }
        ],
        "SheetJS (XLSX) library unavailable"
      ).catch((err) => {
        xlsxScriptPromise = null;
        throw err;
      });
    }
    return xlsxScriptPromise;
  }

  async function ensureHeicDecoderLoaded() {
    if (typeof window.heic2any === "function") {
      return window.heic2any;
    }
    if (!heicScriptPromise) {
      heicScriptPromise = loadScriptLibrary(
        () => (typeof window.heic2any === "function" ? window.heic2any : null),
        [
          { url: resolveLocalAssetUrl("vendor/img/heic2any.min.js"), useCors: false, timeoutMs: 18000 },
          { url: "https://cdn.jsdelivr.net/npm/heic2any@0.0.4/dist/heic2any.min.js", useCors: true, timeoutMs: 25000 }
        ],
        "HEIC/HEIF decoder library unavailable"
      ).catch((err) => {
        heicScriptPromise = null;
        throw err;
      });
    }
    return heicScriptPromise;
  }

  async function ensureTiffDecoderLoaded() {
    if (window.UTIF && typeof window.UTIF.decode === "function") {
      return window.UTIF;
    }
    if (!pakoScriptPromise && !(window.pako && typeof window.pako.inflate === "function")) {
      pakoScriptPromise = loadScriptLibrary(
        () => (window.pako && typeof window.pako.inflate === "function" ? window.pako : null),
        [
          { url: resolveLocalAssetUrl("vendor/img/pako_inflate.min.js"), useCors: false, timeoutMs: 10000 },
          { url: "https://cdn.jsdelivr.net/npm/pako@2.1.0/dist/pako_inflate.min.js", useCors: true, timeoutMs: 15000 }
        ],
        "Pako inflate optional"
      ).catch(() => null);
    }
    if (pakoScriptPromise) {
      await pakoScriptPromise.catch(() => null);
    }
    if (!tiffScriptPromise) {
      tiffScriptPromise = loadScriptLibrary(
        () => (window.UTIF && typeof window.UTIF.decode === "function" ? window.UTIF : null),
        [
          { url: resolveLocalAssetUrl("vendor/img/UTIF.js"), useCors: false, timeoutMs: 12000 },
          { url: "https://cdn.jsdelivr.net/npm/utif@3.1.0/UTIF.min.js", useCors: true, timeoutMs: 20000 }
        ],
        "TIFF/UTIF decoder library unavailable"
      ).catch((err) => {
        tiffScriptPromise = null;
        throw err;
      });
    }
    return tiffScriptPromise;
  }

  async function readFileAsUtf8(file) {
    const bytes = new Uint8Array(await file.arrayBuffer());
    return new TextDecoder("utf-8", { fatal: false }).decode(bytes).replace(/^\uFEFF/, "").normalize("NFC");
  }

  async function ensureTesseractLoaded() {
    if (window.Tesseract && typeof window.Tesseract.createWorker === "function") {
      return window.Tesseract;
    }
    if (!tesseractScriptPromise) {
      tesseractScriptPromise = (async () => {
        const sources = [
          { url: resolveLocalAssetUrl("vendor/ocr/tesseract.min.js"), useCors: false, timeoutMs: 12000 },
          { url: "https://cdn.jsdelivr.net/npm/tesseract.js@5/dist/tesseract.min.js", useCors: true, timeoutMs: 20000 },
          { url: "https://unpkg.com/tesseract.js@5/dist/tesseract.min.js", useCors: true, timeoutMs: 20000 }
        ];
        for (const item of sources) {
          try {
            await loadExternalScript(item.url, item);
            if (window.Tesseract && typeof window.Tesseract.createWorker === "function") {
              return window.Tesseract;
            }
          } catch {
            // Try next source
          }
        }
        tesseractScriptPromise = null;
        const err = new Error("OCR script unavailable");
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
        const localWorkerPath = resolveLocalAssetUrl("vendor/ocr/worker.min.js");
        const localCoreDir = resolveLocalAssetUrl("vendor/ocr");
        const localLangDir = resolveLocalAssetUrl("vendor/ocr/lang");

        const attempts = [
          {
            // Preferred: 100% same-origin offline-ready OCR bundle
            workerPath: localWorkerPath,
            corePath: localCoreDir,
            langPath: localLangDir,
            workerBlobURL: false
          },
          {
            // Local worker wrapped in Blob if direct same-origin worker blocked by strict browser settings
            workerPath: localWorkerPath,
            corePath: localCoreDir,
            langPath: localLangDir,
            workerBlobURL: true
          },
          {
            // Fallback to jsDelivr CDN if vendor files were not deployed yet
            workerPath: "https://cdn.jsdelivr.net/npm/tesseract.js@5/dist/worker.min.js",
            corePath: "https://cdn.jsdelivr.net/npm/tesseract.js-core@5",
            langPath: "https://cdn.jsdelivr.net/npm/@tesseract.js-data/{lang}/4.0.0_best_int",
            workerBlobURL: true
          },
          {
            // Default built-in Tesseract.js v5 CDN resolution
            workerBlobURL: true
          }
        ];

        let lastErr = null;
        for (const opts of attempts) {
          try {
            // Note: {lang} placeholder only works cleanly in projectnaptha/default, so strip langPath if contains {lang}
            const cleanOpts = { ...opts };
            if (cleanOpts.langPath && cleanOpts.langPath.includes("{lang}")) {
              delete cleanOpts.langPath;
            }
            const worker = await Tesseract.createWorker(langSpec, 1, {
              ...cleanOpts,
              logger: (m) => {
                if (typeof onLog === "function" && m) onLog(m);
              }
            });
            await worker.setParameters({
              preserve_interword_spaces: "1",
              user_defined_dpi: "300"
            });
            return worker;
          } catch (e) {
            lastErr = e;
          }
        }

        // Single-language local fallback if multi-lang init failed
        if (key !== "eng") {
          try {
            const workerEn = await Tesseract.createWorker("eng", 1, {
              workerPath: localWorkerPath,
              corePath: localCoreDir,
              langPath: localLangDir,
              workerBlobURL: false,
              logger: (m) => {
                if (typeof onLog === "function" && m) onLog(m);
              }
            });
            await workerEn.setParameters({
              preserve_interword_spaces: "1",
              user_defined_dpi: "300"
            });
            return workerEn;
          } catch (e2) {
            lastErr = e2;
          }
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

  function reconstructLinesFromOcrData(data) {
    const rawText = String(data?.text || "").trim();
    const words = Array.isArray(data?.words) ? data.words : [];
    if (!words.length) return rawText;

    const cleanWords = words
      .map((w) => {
        const txt = String(w.text || "").trim();
        const box = w.bbox || {};
        const x0 = Number(box.x0 || 0);
        const y0 = Number(box.y0 || 0);
        const x1 = Number(box.x1 || x0 + 10);
        const y1 = Number(box.y1 || y0 + 14);
        const h = Math.max(4, y1 - y0);
        return {
          text: txt,
          conf: Number(w.confidence || 0),
          x0,
          y0,
          x1,
          y1,
          h,
          yc: (y0 + y1) / 2
        };
      })
      .filter((w) => {
        if (!w.text) return false;
        // Strip pure table grid line artifacts like "|", "||", "_", "—" with low confidence
        if (/^[|\[\]_—=+\\/`~]+$/.test(w.text) && w.conf < 78) return false;
        return true;
      });

    if (!cleanWords.length) return rawText;

    const heights = cleanWords.map((w) => w.h).sort((a, b) => a - b);
    const medianH = heights[Math.floor(heights.length / 2)] || 18;
    const rowTolerance = Math.max(8, medianH * 0.62);

    const sortedByY = cleanWords.slice().sort((a, b) => a.yc - b.yc || a.x0 - b.x0);
    const rows = [];

    sortedByY.forEach((word) => {
      const targetRow = rows.find((r) => Math.abs(word.yc - r.avgY) <= rowTolerance);
      if (targetRow) {
        targetRow.items.push(word);
        const count = targetRow.items.length;
        targetRow.avgY = (targetRow.avgY * (count - 1) + word.yc) / count;
      } else {
        rows.push({ avgY: word.yc, items: [word] });
      }
    });

    const sortedRows = rows.slice().sort((a, b) => a.avgY - b.avgY);
    const columnGapThreshold = Math.max(18, medianH * 1.45);

    // Helper: group horizontally adjacent words on a single row into cell spans
    const splitRowIntoCells = (row) => {
      const items = row.items.slice().sort((a, b) => a.x0 - b.x0);
      const cells = [];
      let cur = null;
      items.forEach((w) => {
        if (!cur) {
          cur = { x0: w.x0, x1: w.x1, text: w.text };
          return;
        }
        const gap = w.x0 - cur.x1;
        if (gap >= columnGapThreshold) {
          cells.push(cur);
          cur = { x0: w.x0, x1: w.x1, text: w.text };
        } else {
          cur.x1 = Math.max(cur.x1, w.x1);
          cur.text += ` ${w.text}`;
        }
      });
      if (cur) cells.push(cur);
      return cells.map((c) => ({ ...c, xc: (c.x0 + c.x1) / 2, text: c.text.trim() })).filter((c) => c.text);
    };

    // Detect weekly/timetable column grid (e.g. "Thứ 2 | Thứ 3 | Thứ 4 | ...") in top rows
    const headerTokenRe = /(?:thứ\s*(?:[2-7]|hai|ba|tư|tu|năm|nam|sáu|sau|bảy|bay)|thu\s*(?:[2-7]|hai|ba|tu|nam|sau|bay)|chủ nhật|chu nhat|\bt[2-7]\b|\bcn\b|monday|tuesday|wednesday|thursday|friday|saturday|sunday)/i;
    let headerRowIdx = -1;
    let headerCols = [];
    for (let r = 0; r < Math.min(4, sortedRows.length); r += 1) {
      const cells = splitRowIntoCells(sortedRows[r]);
      const dayCells = cells.filter((c) => headerTokenRe.test(c.text));
      if (dayCells.length >= 3) {
        headerRowIdx = r;
        headerCols = dayCells;
        break;
      }
    }

    if (headerRowIdx >= 0 && headerCols.length >= 3) {
      const colBuckets = headerCols.map((col, idx) => ({
        idx,
        header: col.text,
        xc: col.xc,
        words: []
      }));

      // Merge a date row right underneath the weekday header row if it carries dates for each column
      let bodyStartIdx = headerRowIdx + 1;
      if (bodyStartIdx < sortedRows.length) {
        const nextCells = splitRowIntoCells(sortedRows[bodyStartIdx]);
        const dateCells = nextCells.filter((c) => /\d{1,2}\s*[/.-]\s*\d{1,2}/.test(c.text));
        if (dateCells.length >= 3) {
          dateCells.forEach((dc) => {
            let bestCol = colBuckets[0];
            let bestDist = Infinity;
            colBuckets.forEach((cb) => {
              const d = Math.abs(dc.xc - cb.xc);
              if (d < bestDist) {
                bestDist = d;
                bestCol = cb;
              }
            });
            if (bestCol) bestCol.header = `${bestCol.header} ${dc.text}`;
          });
          bodyStartIdx += 1;
        }
      }

      const firstColLeftEdge = headerCols[0].x0 - medianH * 1.2;
      for (let r = bodyStartIdx; r < sortedRows.length; r += 1) {
        sortedRows[r].items.forEach((w) => {
          const wxc = (w.x0 + w.x1) / 2;
          if (wxc < firstColLeftEdge && /^(ca|sáng|sang|chiều|chieu|tối|toi|tiết|tiet)$/i.test(w.text)) {
            return;
          }
          let bestCol = colBuckets[0];
          let bestDist = Infinity;
          colBuckets.forEach((cb) => {
            const d = Math.abs(wxc - cb.xc);
            if (d < bestDist) {
              bestDist = d;
              bestCol = cb;
            }
          });
          if (bestCol) bestCol.words.push(w);
        });
      }

      const colOutput = [];
      colBuckets.forEach((cb) => {
        if (!cb.words.length) return;
        const wSorted = cb.words.slice().sort((a, b) => a.yc - b.yc || a.x0 - b.x0);
        const colRows = [];
        wSorted.forEach((w) => {
          const last = colRows[colRows.length - 1];
          if (last && Math.abs(w.yc - last.avgY) <= rowTolerance) {
            last.items.push(w);
            last.avgY = (last.avgY * (last.items.length - 1) + w.yc) / last.items.length;
          } else {
            colRows.push({ avgY: w.yc, items: [w] });
          }
        });

        let curBlock = [];
        const cellGapY = medianH * 2.1;
        const flushColBlock = () => {
          if (!curBlock.length) return;
          const body = curBlock.join(" ").replace(/\s{2,}/g, " ").trim();
          if (body) colOutput.push(`${cb.header} | ${body}`);
          curBlock = [];
        };

        for (let k = 0; k < colRows.length; k += 1) {
          const lineTxt = colRows[k].items
            .slice()
            .sort((a, b) => a.x0 - b.x0)
            .map((w) => w.text)
            .join(" ")
            .trim();
          if (!lineTxt) continue;
          if (k > 0 && colRows[k].avgY - colRows[k - 1].avgY > cellGapY) {
            flushColBlock();
          }
          curBlock.push(lineTxt);
        }
        flushColBlock();
      });

      if (colOutput.length) {
        return colOutput.join("\n");
      }
    }

    const reconstructedLines = sortedRows
      .map((row) => {
        const items = row.items.slice().sort((a, b) => a.x0 - b.x0);
        let out = "";
        for (let i = 0; i < items.length; i += 1) {
          const cur = items[i];
          if (i > 0) {
            const prev = items[i - 1];
            const gap = cur.x0 - prev.x1;
            out += gap >= columnGapThreshold ? " | " : " ";
          }
          out += cur.text;
        }
        return out.replace(/\s*\|\s*\|+\s*/g, " | ").trim();
      })
      .filter(Boolean);

    return (reconstructedLines.join("\n") || rawText).normalize("NFC");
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
          const isWideTable = natW >= natH * 1.25;
          let scale = 1;
          if (natW < 1000) {
            scale = Math.min(3.0, Math.max(2.1, 2400 / Math.max(natW, 1)));
          } else if (natW < 2200) {
            scale = Math.min(2.4, (isWideTable ? 3400 : 2800) / Math.max(natW, 1));
          }
          if (maxDim * scale > 4000) {
            scale = 4000 / maxDim;
          }
          const w = Math.max(1, Math.round(natW * scale));
          const h = Math.max(1, Math.round(natH * scale));

          const tScale = Math.min(1, 144 / Math.max(natW, natH));
          const tCanvas = document.createElement("canvas");
          tCanvas.width = Math.max(1, Math.round(natW * tScale));
          tCanvas.height = Math.max(1, Math.round(natH * tScale));
          tCanvas.getContext("2d").drawImage(img, 0, 0, tCanvas.width, tCanvas.height);
          const thumbDataUrl = tCanvas.toDataURL("image/jpeg", 0.82);

          // Base upscaled RGB -> grayscale -> light speckle denoising -> subtle sharpening
          const baseCanvas = document.createElement("canvas");
          baseCanvas.width = w;
          baseCanvas.height = h;
          const baseCtx = baseCanvas.getContext("2d", { willReadFrequently: true });
          baseCtx.fillStyle = "#ffffff";
          baseCtx.fillRect(0, 0, w, h);
          baseCtx.imageSmoothingEnabled = true;
          baseCtx.imageSmoothingQuality = "high";
          baseCtx.drawImage(img, 0, 0, w, h);

          const baseImgData = baseCtx.getImageData(0, 0, w, h);
          const srcRgba = baseImgData.data;
          const total = w * h;
          const rawLum = new Uint8Array(total);
          const denoisedLum = new Uint8Array(total);
          const hist = new Uint32Array(256);

          for (let i = 0, p = 0; i < srcRgba.length; i += 4, p += 1) {
            rawLum[p] = Math.round(0.299 * srcRgba[i] + 0.587 * srcRgba[i + 1] + 0.114 * srcRgba[i + 2]);
          }

          // Light 4-neighbor outlier denoiser removes isolated JPEG mosquito speckles without blurring diacritics
          for (let y = 0; y < h; y += 1) {
            const rowOff = y * w;
            for (let x = 0; x < w; x += 1) {
              const p = rowOff + x;
              let v = rawLum[p];
              if (x > 0 && y > 0 && x < w - 1 && y < h - 1) {
                const a = rawLum[p - 1];
                const b = rawLum[p + 1];
                const c = rawLum[p - w];
                const d = rawLum[p + w];
                const min4 = Math.min(a, b, c, d);
                const max4 = Math.max(a, b, c, d);
                const med4 = (a + b + c + d - min4 - max4) * 0.5;
                if (max4 - min4 <= 26 && Math.abs(v - med4) > 28) {
                  v = Math.round(med4);
                }
              }
              denoisedLum[p] = v;
              hist[v] += 1;
            }
          }

          // Gentle unsharp pass keeps small Vietnamese hooks and accent marks crisp
          const sharpLum = new Uint8Array(total);
          for (let y = 0; y < h; y += 1) {
            const rowOff = y * w;
            for (let x = 0; x < w; x += 1) {
              const p = rowOff + x;
              if (x === 0 || y === 0 || x === w - 1 || y === h - 1) {
                sharpLum[p] = denoisedLum[p];
              } else {
                const blur4 = (denoisedLum[p - 1] + denoisedLum[p + 1] + denoisedLum[p - w] + denoisedLum[p + w]) * 0.25;
                let sVal = Math.round(denoisedLum[p] + 0.36 * (denoisedLum[p] - blur4));
                if (sVal < 0) sVal = 0;
                else if (sVal > 255) sVal = 255;
                sharpLum[p] = sVal;
              }
            }
          }

          const buildNaturalGrayCanvas = (invertNatural = false) => {
            const c = document.createElement("canvas");
            c.width = w;
            c.height = h;
            const ctx = c.getContext("2d", { willReadFrequently: true });
            const out = ctx.createImageData(w, h);
            const d = out.data;
            for (let i = 0, p = 0; i < d.length; i += 4, p += 1) {
              const v = invertNatural ? 255 - sharpLum[p] : sharpLum[p];
              d[i] = v;
              d[i + 1] = v;
              d[i + 2] = v;
              d[i + 3] = 255;
            }
            ctx.putImageData(out, 0, 0);
            return c;
          };

          const lowCut = Math.floor(total * 0.02);
          const highCut = Math.floor(total * 0.97);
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

          const isDarkBg = medianL < 120;
          // Detect dark header strips (e.g. white text on blue header bar) inside predominantly light tables
          const darkRows = new Uint8Array(h);
          let darkRowCount = 0;
          const xStep = Math.max(1, Math.floor(w / 180));
          for (let y = 0; y < h; y += 1) {
            let sampled = 0;
            let darkPx = 0;
            const rowOff = y * w;
            for (let x = 0; x < w; x += xStep) {
              sampled += 1;
              if (sharpLum[rowOff + x] < 130) darkPx += 1;
            }
            if (sampled > 0 && darkPx / sampled >= 0.66) {
              darkRows[y] = 1;
              darkRowCount += 1;
            }
          }
          const hasMixedDarkHeaders = !isDarkBg && darkRowCount > 0 && darkRowCount / h <= 0.45;

          const buildCanvas = (forceInvert = false) => {
            const canvas = document.createElement("canvas");
            canvas.width = w;
            canvas.height = h;
            const ctx = canvas.getContext("2d", { willReadFrequently: true });
            const outImg = ctx.createImageData(w, h);
            const data = outImg.data;
            const autoInvert = isDarkBg ? !forceInvert : forceInvert;
            const range = Math.max(24, maxL - minL);
            const workLum = new Uint8Array(total);

            for (let y = 0; y < h; y += 1) {
              const invertRow = !forceInvert && hasMixedDarkHeaders && darkRows[y] === 1;
              const rowOff = y * w;
              for (let x = 0; x < w; x += 1) {
                const p = rowOff + x;
                let norm = Math.round(((sharpLum[p] - minL) * 255) / range);
                if (norm < 0) norm = 0;
                else if (norm > 255) norm = 255;
                if (invertRow ? !autoInvert : autoInvert) norm = 255 - norm;
                // Smooth white-clip while preserving anti-aliased thin character strokes
                workLum[p] = norm > 218 ? 255 : norm;
              }
            }

            // Suppress thin continuous horizontal & vertical table grid rules on light tables
            if (!forceInvert && !isDarkBg && w >= 60 && h >= 60) {
              const colSampleStep = Math.max(1, Math.floor(h / 180));
              for (let y = 2; y < h - 2; y += 1) {
                let darkRun = 0;
                let samples = 0;
                const rowOff = y * w;
                for (let x = 0; x < w; x += xStep) {
                  samples += 1;
                  if (workLum[rowOff + x] < 210) darkRun += 1;
                }
                if (samples > 0 && darkRun / samples >= 0.72) {
                  for (let x = 0; x < w; x += 1) {
                    const p = rowOff + x;
                    if (workLum[p - w * 2] > 218 && workLum[p + w * 2] > 218) {
                      workLum[p] = 255;
                    }
                  }
                }
              }

              for (let x = 2; x < w - 2; x += 1) {
                let darkRun = 0;
                let samples = 0;
                for (let y = 0; y < h; y += colSampleStep) {
                  samples += 1;
                  if (workLum[y * w + x] < 210) darkRun += 1;
                }
                if (samples > 0 && darkRun / samples >= 0.7) {
                  for (let y = 0; y < h; y += 1) {
                    const p = y * w + x;
                    if (workLum[p - 2] > 218 && workLum[p + 2] > 218) {
                      workLum[p] = 255;
                    }
                  }
                }
              }
            }

            for (let i = 0, p = 0; i < data.length; i += 4, p += 1) {
              const v = workLum[p];
              data[i] = v;
              data[i + 1] = v;
              data[i + 2] = v;
              data[i + 3] = 255;
            }
            ctx.putImageData(outImg, 0, 0);
            return canvas;
          };

          const naturalCanvas = buildNaturalGrayCanvas(isDarkBg);
          const primaryCanvas = buildCanvas(false);
          const invertedCanvas = buildCanvas(true);
          URL.revokeObjectURL(url);
          resolve({
            thumbDataUrl,
            natW,
            natH,
            isDarkBg,
            isWideTable,
            naturalCanvas,
            primaryCanvas,
            invertedCanvas
          });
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

  async function extractTextFromDocxBuffer(arrayBuffer) {
    const mammothLib = await ensureMammothLoaded();
    const lines = [];
    try {
      const htmlRes = await mammothLib.convertToHtml({ arrayBuffer });
      const htmlDoc = new DOMParser().parseFromString(String(htmlRes?.value || ""), "text/html");
      const blocks = Array.from(htmlDoc.body ? htmlDoc.body.children : []);
      const pushTextBlock = (node) => {
        const tag = (node.tagName || "").toLowerCase();
        if (tag === "table") {
          Array.from(node.querySelectorAll("tr")).forEach((tr) => {
            const cells = Array.from(tr.querySelectorAll("th, td")).map((cell) =>
              (cell.textContent || "").replace(/\s+/g, " ").trim()
            );
            const rowLine = cells.filter(Boolean).join(" | ");
            if (rowLine) lines.push(rowLine);
          });
        } else if (tag === "ul" || tag === "ol") {
          Array.from(node.querySelectorAll("li")).forEach((li) => {
            const t = (li.textContent || "").replace(/\s+/g, " ").trim();
            if (t) lines.push(t);
          });
        } else {
          const t = (node.textContent || "").replace(/\s+/g, " ").trim();
          if (t) lines.push(t);
        }
      };
      blocks.forEach(pushTextBlock);
    } catch {
      // Fallback below via extractRawText
    }
    if (!lines.length) {
      const rawRes = await mammothLib.extractRawText({ arrayBuffer });
      return String(rawRes?.value || "").normalize("NFC").trim();
    }
    return lines.join("\n").normalize("NFC").trim();
  }

  async function extractSpreadsheetRowsWithXlsx(file, ext) {
    const XLSX = await ensureXlsxLoaded();
    let wb;
    if (ext === "csv" || ext === "tsv") {
      const utf8Str = await readFileAsUtf8(file);
      wb = XLSX.read(utf8Str, {
        type: "string",
        raw: true,
        FS: ext === "tsv" ? "\t" : undefined
      });
    } else {
      const buf = await file.arrayBuffer();
      wb = XLSX.read(new Uint8Array(buf), {
        type: "array",
        cellDates: false
      });
    }

    const formatCellValue = (cellObj) => {
      if (!cellObj) return "";
      if (cellObj.t === "n" && typeof cellObj.v === "number" && XLSX.SSF && typeof XLSX.SSF.parse_date_code === "function") {
        const fmt = String(cellObj.z || "");
        const isDateFmt = fmt && fmt !== "General" && (XLSX.SSF.is_date(fmt) || /[dmyhs]/i.test(fmt));
        const looksSerialDate = cellObj.v >= 35000 && cellObj.v <= 70000 && !/^(0|#|,)/.test(fmt);
        if (isDateFmt || looksSerialDate) {
          const parsed = XLSX.SSF.parse_date_code(cellObj.v);
          if (parsed) {
            if (cellObj.v < 1 && cellObj.v > 0) {
              return `${String(parsed.H || 0).padStart(2, "0")}:${String(parsed.M || 0).padStart(2, "0")}`;
            }
            if (parsed.y >= 1990 && parsed.m >= 1 && parsed.m <= 12 && parsed.d >= 1 && parsed.d <= 31) {
              const dmy = `${String(parsed.d).padStart(2, "0")}/${String(parsed.m).padStart(2, "0")}/${parsed.y}`;
              if (parsed.H || parsed.M) {
                return `${dmy} ${String(parsed.H).padStart(2, "0")}:${String(parsed.M).padStart(2, "0")}`;
              }
              return dmy;
            }
          }
        }
      }
      if (cellObj.t === "n" && cellObj.v >= 0 && cellObj.v < 1 && /[hHmM]/.test(String(cellObj.z || ""))) {
        const totalMins = Math.round(cellObj.v * 24 * 60);
        return `${String(Math.floor(totalMins / 60) % 24).padStart(2, "0")}:${String(totalMins % 60).padStart(2, "0")}`;
      }
      const rawVal = cellObj.t === "s" ? cellObj.v : cellObj.w !== undefined ? cellObj.w : cellObj.v;
      return String(rawVal ?? "")
        .replace(/\r?\n+/g, " ")
        .replace(/\s{2,}/g, " ")
        .trim()
        .normalize("NFC");
    };

    const allRows = [];
    (wb.SheetNames || []).forEach((sheetName) => {
      const ws = wb.Sheets[sheetName];
      if (!ws || !ws["!ref"] || !XLSX.utils?.decode_range) return;
      const range = XLSX.utils.decode_range(ws["!ref"]);
      for (let r = range.s.r; r <= range.e.r; r += 1) {
        const rowCells = [];
        for (let c = range.s.c; c <= range.e.c; c += 1) {
          const addr = XLSX.utils.encode_cell({ r, c });
          rowCells.push(formatCellValue(ws[addr]));
        }
        if (rowCells.some(Boolean)) {
          allRows.push(rowCells);
        }
      }
    });

    const text = allRows.map((r) => r.filter(Boolean).join(" | ")).join("\n").normalize("NFC");
    return { rows: allRows, text };
  }

  async function extractTextFromPdfBuffer(arrayBuffer, onProgress) {
    const pdfjsLib = await ensurePdfJsLoaded();
    const docOpts = {
      data: new Uint8Array(arrayBuffer),
      cMapUrl: "https://cdn.jsdelivr.net/npm/pdfjs-dist@3.11.174/cmaps/",
      cMapPacked: true,
      standardFontDataUrl: "https://cdn.jsdelivr.net/npm/pdfjs-dist@3.11.174/standard_fonts/",
      useSystemFonts: true
    };
    let pdf;
    try {
      pdf = await pdfjsLib.getDocument(docOpts).promise;
    } catch {
      pdf = await pdfjsLib.getDocument({ ...docOpts, disableWorker: true }).promise;
    }

    const pageTexts = [];
    for (let pageNum = 1; pageNum <= pdf.numPages; pageNum += 1) {
      if (onProgress) {
        onProgress(
          currentLang === "en"
            ? `Extracting PDF page ${pageNum}/${pdf.numPages}...`
            : `Đang trích xuất trang PDF ${pageNum}/${pdf.numPages}...`,
          Math.round(15 + (pageNum / Math.max(pdf.numPages, 1)) * 80)
        );
      }
      const page = await pdf.getPage(pageNum);
      const tc = await page.getTextContent();
      const rawItems = (tc.items || [])
        .map((it) => {
          const rawStr = String(it.str || "").normalize("NFC");
          const tr = Array.isArray(it.transform) ? it.transform : [1, 0, 0, 12, 0, 0];
          const x = Number(tr[4] || 0);
          const y = Number(tr[5] || 0);
          const h = Math.max(4, Math.abs(Number(tr[3] || it.height || 11)));
          const w = Math.max(0, Number(it.width || 0));
          return {
            rawStr,
            str: rawStr.trim(),
            hasLeadingSpace: /^\s/.test(rawStr),
            hasTrailingSpace: /\s$/.test(rawStr),
            x,
            y,
            w,
            h,
            hasEOL: Boolean(it.hasEOL)
          };
        })
        .filter((it) => it.str !== "");

      if (!rawItems.length) continue;

      const heights = rawItems.map((it) => it.h).sort((a, b) => a - b);
      const medH = heights[Math.floor(heights.length / 2)] || 11;
      const yTol = Math.max(3.5, medH * 0.48);
      const colGap = Math.max(12, medH * 1.15);

      const rows = [];
      rawItems
        .slice()
        .sort((a, b) => b.y - a.y || a.x - b.x)
        .forEach((item) => {
          const target = rows.find((r) => Math.abs(item.y - r.avgY) <= yTol);
          if (target) {
            target.items.push(item);
            target.avgY = (target.avgY * (target.items.length - 1) + item.y) / target.items.length;
          } else {
            rows.push({ avgY: item.y, items: [item] });
          }
        });

      const pageLines = rows
        .sort((a, b) => b.avgY - a.avgY)
        .map((row) => {
          const items = row.items.slice().sort((a, b) => a.x - b.x);
          let line = "";
          for (let i = 0; i < items.length; i += 1) {
            const cur = items[i];
            const cleanPiece = cur.str;
            if (!cleanPiece) continue;
            if (line) {
              const prev = items[i - 1];
              const gap = cur.x - (prev.x + prev.w);
              if (gap >= colGap) {
                line += " | ";
              } else if (gap >= Math.max(1.6, medH * 0.18) || prev.hasTrailingSpace || cur.hasLeadingSpace) {
                line += " ";
              }
            }
            line += cleanPiece;
          }
          return line.replace(/\s*\|\s*\|+\s*/g, " | ").trim();
        })
        .filter(Boolean);

      if (pageLines.length) {
        pageTexts.push(pageLines.join("\n"));
      }
    }

    return pageTexts.join("\n").normalize("NFC").trim();
  }

  function scoreOcrCandidate(text, conf) {
    const clean = String(text || "").normalize("NFC").trim();
    if (!clean) return -999;
    const words = clean.match(/\p{L}{2,}/gu) || [];
    const viAccents = clean.match(/[àáạảãâầấậẩẫăằắặẳẵèéẹẻẽêềếệểễìíịỉĩòóọỏõôồốộổỗơờớợởỡùúụủũưừứựửữỳýỵỷỹđ]/gi) || [];
    const schedHits = clean.match(/\b\d{1,2}[:hg/.-]\d{2}\b|\b(thứ\s*[2-7]|chủ nhật|tiết|phòng|môn|thi)\b/gi) || [];
    const junkChars = clean.match(/[~_{}\[\]\\^\uFFFD]/g) || [];
    return (
      Number(conf || 0) * 0.7 +
      Math.min(words.length, 140) * 1.15 +
      Math.min(viAccents.length, 90) * 0.5 +
      Math.min(schedHits.length, 25) * 2.5 -
      Math.min(junkChars.length, 70) * 1.8
    );
  }

  async function extractTextFromSourceFile(file, { ocrLangs = ["vie", "eng"], onProgress } = {}) {
    const name = file.name || "";
    const ext = name.includes(".") ? name.split(".").pop().toLowerCase() : "";
    const isImage = (file.type && file.type.startsWith("image/")) || /^(png|jpg|jpeg|webp|bmp|gif)$/.test(ext);

    if (isImage) {
      if (onProgress) {
        onProgress(
          currentLang === "en" ? "Preprocessing photo for multi-font OCR..." : "Đang phóng nét & khử nhiễu chữ đa font...",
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
              22 + m.progress * 60
            );
          } else if (m.status) {
            onProgress(
              currentLang === "en" ? "Loading OCR language model..." : "Đang tải mô hình nhận diện chữ...",
              16
            );
          }
        });

        const runPass = async (canvas, psm) => {
          await worker.setParameters({
            tessedit_pageseg_mode: psm,
            preserve_interword_spaces: "1",
            user_defined_dpi: "300"
          });
          const res = await worker.recognize(canvas);
          const raw = String(res?.data?.text || "").normalize("NFC").trim();
          const reconstructed = reconstructLinesFromOcrData(res?.data);
          const picked = reconstructed.split("\n").length >= raw.split("\n").length ? reconstructed : raw;
          const conf = Number(res?.data?.confidence || 0);
          return { text: picked, conf, score: scoreOcrCandidate(picked, conf) };
        };

        let bestPass = await runPass(prepared.primaryCanvas, "3");

        // Second pass on natural high-DPI sharpened grayscale (already inverted for dark-mode screenshots)
        if (bestPass.conf < 76 || bestPass.text.length < 30) {
          if (onProgress) {
            onProgress(
              currentLang === "en" ? "Refining multi-font accuracy (pass 2)..." : "Đang quét tinh chữ đa font (lượt 2)...",
              85
            );
          }
          const natPsm = !prepared.isDarkBg && prepared.isWideTable ? "11" : "6";
          const natPass = await runPass(prepared.naturalCanvas, natPsm);
          if (natPass.score > bestPass.score + 4) {
            bestPass = natPass;
          }
        }

        // Third pass on inverted canvas for white-on-dark slides/screenshots
        if (bestPass.conf < 54 || bestPass.text.length < 18) {
          if (onProgress) {
            onProgress(
              currentLang === "en" ? "Running contrast-inverted pass..." : "Đang quét lại chế độ đảo tương phản...",
              93
            );
          }
          const invPass = await runPass(prepared.invertedCanvas, "3");
          if (invPass.score > bestPass.score + 4) {
            bestPass = invPass;
          }
        }
        return bestPass.text;
      });
      if (onProgress) {
        onProgress(currentLang === "en" ? "OCR completed!" : "Nhận diện ảnh hoàn tất!", 100);
      }
      return {
        isImage: true,
        ext,
        text: String(text || "").normalize("NFC"),
        thumbDataUrl: prepared.thumbDataUrl,
        natW: prepared.natW,
        natH: prepared.natH
      };
    }

    if (ext === "docx") {
      if (onProgress) onProgress(currentLang === "en" ? "Reading Word document (mammoth)..." : "Đang trích xuất tài liệu Word (.docx)...", 40);
      return { isImage: false, ext, text: await extractTextFromDocxBuffer(await file.arrayBuffer()) };
    }
    if (ext === "xlsx" || ext === "xls" || ext === "csv" || ext === "tsv") {
      if (onProgress) onProgress(currentLang === "en" ? "Reading spreadsheet (SheetJS)..." : "Đang trích xuất bảng tính (SheetJS)...", 45);
      const res = await extractSpreadsheetRowsWithXlsx(file, ext);
      return { isImage: false, ext, isSpreadsheet: true, rows: res.rows, text: res.text };
    }
    if (ext === "pdf") {
      if (onProgress) onProgress(currentLang === "en" ? "Loading PDF.js parser..." : "Đang nạp trình đọc PDF chuyên dụng...", 12);
      const text = await extractTextFromPdfBuffer(await file.arrayBuffer(), onProgress);
      return {
        isImage: false,
        ext,
        text,
        isPdf: true
      };
    }
    if (ext === "html" || ext === "htm" || ext === "xml") {
      const rawHtml = await readFileAsUtf8(file);
      const doc = new DOMParser().parseFromString(rawHtml, "text/html");
      const out = doc.body ? doc.body.innerText || doc.body.textContent || "" : rawHtml;
      return {
        isImage: false,
        ext,
        text: out.normalize("NFC")
      };
    }
    return { isImage: false, ext, text: await readFileAsUtf8(file) };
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
          title: "Ôn luyện Tiếng Anh 30 phút (Từ vựng & Nghe nói)",
          horizon: "this-week",
          priority: "high",
          date: formatDateYMD(now),
          time: "09:00",
          category: "english",
          notes: "Ghi chú lại các từ mới trọng tâm trong ngày.",
          done: false,
          createdAt: 1700000000000,
          updatedAt: 0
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
          createdAt: 1700000000001,
          updatedAt: 0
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
          createdAt: 1700000000002,
          updatedAt: 0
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
          createdAt: 1700000000003,
          updatedAt: 0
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
          createdAt: 1700000000004,
          updatedAt: 0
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

    const saveTasks = ({ skipSync = false } = {}) => {
      try {
        localStorage.setItem(PLANNER_STORAGE_KEY, JSON.stringify(tasks));
      } catch {
        // Ignore storage errors
      }
      if (!skipSync) workspaceSync.schedulePush("tasks");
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

    const formatYMDToDMY = (ymd) => {
      if (!ymd || !/^\d{4}-\d{2}-\d{2}$/.test(ymd)) return "";
      const [y, m, d] = ymd.split("-");
      return `${d}/${m}/${y}`;
    };

    const parseStrictDMYInput = (str) => {
      const clean = String(str || "").trim();
      const iso = clean.match(/^(\d{4})[-/.](\d{1,2})[-/.](\d{1,2})$/);
      if (iso) return makeValidYMD(iso[1], iso[2], iso[3]);
      const dmy = clean.match(/^(\d{1,2})[-/.](\d{1,2})[-/.](\d{2,4})$/);
      if (dmy) {
        const yr = dmy[3].length === 2 ? Number(`20${dmy[3]}`) : Number(dmy[3]);
        return makeValidYMD(yr, dmy[2], dmy[1]);
      }
      return null;
    };

    const formatTimePeriodLabel = (timeStr) => {
      const m = String(timeStr || "").trim().match(/^(\d{2}):(\d{2})$/);
      if (!m) return "";
      const hh = Number(m[1]);
      const mm = Number(m[2]);
      if (hh > 23 || mm > 59) return "";
      const hhStr = `${String(hh).padStart(2, "0")}:${String(mm).padStart(2, "0")}`;
      if (currentLang === "en") {
        const h12 = hh % 12 === 0 ? 12 : hh % 12;
        const ap = hh < 12 ? "AM" : "PM";
        return `${hhStr} (${h12}:${String(mm).padStart(2, "0")} ${ap})`;
      }
      let period = "Tối";
      if (hh < 5) period = "Đêm";
      else if (hh < 11) period = "Sáng";
      else if (hh < 13) period = "Trưa";
      else if (hh < 18) period = "Chiều";
      return `${hhStr} (${period})`;
    };

    const updateFormDateTimeHints = () => {
      const dHint = document.getElementById("task-date-dmy-hint");
      const tHint = document.getElementById("task-time-24h-hint");
      if (dHint) {
        const dmy = formatYMDToDMY(dateInput?.value);
        dHint.textContent = dmy ? `DD/MM/YYYY: ${dmy}` : "";
      }
      if (tHint) {
        const label = formatTimePeriodLabel(timeInput?.value);
        tHint.textContent = label || "";
      }
    };

    const formatDisplayDate = (ymd, timeStr) => {
      const dt = parseYMD(ymd);
      if (!dt) return formatTimePeriodLabel(timeStr) || timeStr || "";
      const dd = String(dt.getDate()).padStart(2, "0");
      const mm = String(dt.getMonth() + 1).padStart(2, "0");
      const yyyy = dt.getFullYear();
      const dowNamesVi = ["CN", "Th 2", "Th 3", "Th 4", "Th 5", "Th 6", "Th 7"];
      const dowNamesEn = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
      const wd = (currentLang === "en" ? dowNamesEn : dowNamesVi)[dt.getDay()];
      const dmyFormatted = `${wd}, ${dd}/${mm}/${yyyy}`;
      const timeLabel = formatTimePeriodLabel(timeStr);
      return timeLabel ? `${dmyFormatted} · ${timeLabel}` : dmyFormatted;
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
      updateFormDateTimeHints();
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
      updateFormDateTimeHints();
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
        item.updatedAt = Date.now();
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
        workspaceSync.markTasksDeleted([item.id]);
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
        updateFormDateTimeHints();
        renderAll();
      });
    });

    const triggerCalendarFlip = (direction) => {
      if (document.documentElement.getAttribute("data-device") === "mobile") return;
      const pane = document.querySelector(".calendar-month-pane");
      if (pane && pane.classList) {
        pane.classList.remove("is-flipping-next", "is-flipping-prev", "is-flipping-today");
        void pane.offsetWidth;
        const cls =
          direction === "prev"
            ? "is-flipping-prev"
            : direction === "today"
              ? "is-flipping-today"
              : "is-flipping-next";
        pane.classList.add(cls);
      }
      const tearoff = document.querySelector(".day-sheet-tearoff");
      if (tearoff && tearoff.classList) {
        tearoff.classList.remove("is-turning");
        void tearoff.offsetWidth;
        tearoff.classList.add("is-turning");
      }
    };

    // Calendar navigation
    if (calPrevBtn) {
      calPrevBtn.addEventListener("click", () => {
        viewMonth -= 1;
        if (viewMonth < 0) {
          viewMonth = 11;
          viewYear -= 1;
        }
        renderCalendarMonth();
        triggerCalendarFlip("prev");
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
        triggerCalendarFlip("next");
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
        triggerCalendarFlip("today");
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
    let lastUploadedFileName = "";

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

    const inferYearForMonthDay = (month, day, preferredYear = null) => {
      if (preferredYear && preferredYear >= 2020 && preferredYear <= 2035) {
        const prefYmd = makeValidYMD(preferredYear, month, day);
        if (prefYmd) return prefYmd;
      }
      const now = new Date();
      const thisYear = now.getFullYear();
      let candidateYear = thisYear;
      const candThis = new Date(thisYear, month - 1, day);
      const todayMidnight = new Date(thisYear, now.getMonth(), now.getDate());
      // Roll over cleanly to next year across Dec -> Jan/Feb/Mar or when date is already >60 days behind today
      if ((now.getMonth() >= 10 && month <= 3) || todayMidnight - candThis > 60 * 86400000) {
        candidateYear = thisYear + 1;
      }
      return makeValidYMD(candidateYear, month, day) || makeValidYMD(candidateYear + 1, 2, 28);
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
        .normalize("NFC")
        .replace(/\r\n/g, "\n")
        // Strip table border artifacts glued to words
        .replace(/^[|\[\]—_]+\s*/gm, "")
        .replace(/\s*[|\[\]—_]+$/gm, "")
        .replace(/([A-Za-zÀ-ỹ])\|+/g, "$1 ")
        .replace(/\|+([A-Za-zÀ-ỹ])/g, " $1")
        // Normalize spaced date separators like "28 / 12 / 2026"
        .replace(/(\d{1,2})\s*([/.-])\s*(\d{1,2})\s*\2\s*(\d{2,4})/g, "$1$2$3$2$4")
        .replace(/(\d{1,2})\s*([/.-])\s*(\d{1,2})/g, "$1$2$3")
        // Fix common OCR confusion in time/date digit runs (O->0, l/I->1 adjacent to digits)
        .replace(/(\d)([Oo])(\d)/g, "$10$3")
        .replace(/(\d)([lI|])(\d)/g, "$11$3")
        .replace(/(\d{1,2})\s*:\s*([0-5]\d)/g, "$1:$2");

    const isSameOrFileNameNoise = (text, fileName = lastUploadedFileName) => {
      const norm = normalizeTitleKey(text);
      if (!norm) return true;
      if (
        /^(?:ban in|in trang|print|about blank|microsoft print to pdf|document\d*|untitled|scanned by camscanner|camscanner)$/i.test(
          norm
        )
      ) {
        return true;
      }
      if (/\.(?:pdf|png|jpe?g|webp|bmp|gif|docx?|xlsx?|csv|tsv|txt|ics)$/i.test(String(text || "").trim())) {
        return true;
      }
      if (/^(?:img|dsc|pxl|zalo|screenshot|clipboard|scan)[_\-\s0-9]*$/i.test(norm)) {
        return true;
      }
      if (fileName) {
        const stem = fileName.includes(".") ? fileName.slice(0, fileName.lastIndexOf(".")) : fileName;
        const fullKey = normalizeTitleKey(fileName);
        const stemKey = normalizeTitleKey(stem);
        if ((fullKey && norm === fullKey) || (stemKey && stemKey.length >= 2 && norm === stemKey)) {
          return true;
        }
      }
      return false;
    };

    const isNoiseOrPrintArtifactLine = (rawLine, fileName = lastUploadedFileName) => {
      const trimmed = String(rawLine || "").normalize("NFC").trim();
      if (!trimmed || trimmed.length < 3) return true;
      if (/^[-_=+|*.\s/\\~`^]+$/.test(trimmed)) return true;

      // URLs & web portal footers
      if (/(?:https?:\/\/|www\.|file:\/\/\/|about:blank)/i.test(trimmed)) return true;
      if (/\b[a-z0-9-]+\.(?:edu\.vn|gov\.vn|com\.vn|org\.vn|net|com|org|app|io)\/\S+/i.test(trimmed)) return true;

      // Standalone page counters like "1/1", "1/2", "Trang 1/2", "Page 1 of 3"
      if (/^(?:trang|page|tr\.?|p\.?)\s*\d+(?:\s*(?:\/|of|trên)\s*\d+)?$/i.test(trimmed)) return true;
      if (/^\d{1,3}\s*\/\s*\d{1,3}$/.test(trimmed)) return true;

      // Browser print header line: "25/12/2026, 16:30 | Bản in" or timestamp + filename
      if (
        /^\d{1,2}[/.-]\d{1,2}[/.-]\d{2,4}(?:[,\s]+\d{1,2}:\d{2}(?:\s*(?:am|pm|sa|ch))?)?(?:\s*[|\-–]\s*(?:bản in|ban in|print|trang\s*\d.*|page\s*\d.*))?$/i.test(
          trimmed
        ) &&
        /(?:bản in|ban in|print|trang\s*\d|page\s*\d)/i.test(trimmed)
      ) {
        return true;
      }

      // Line matching uploaded filename ("Bản in", "Bản in.pdf", "IMG_1234.jpg", ...)
      const pipeCols = trimmed.split("|").map((s) => s.trim()).filter(Boolean);
      if (pipeCols.length && pipeCols.every((c) => isSameOrFileNameNoise(c, fileName) || /^\d{1,2}\/\d{1,2}\/\d{2,4}(?:,?\s*\d{1,2}:\d{2})?$/.test(c))) {
        return true;
      }
      if (isSameOrFileNameNoise(trimmed, fileName)) return true;

      // City + official sign-off date footer (e.g. "TP. Hồ Chí Minh, ngày 25 tháng 12 năm 2026")
      if (
        /(?:tp\.?\s*hcm|tp\.?\s*hồ chí minh|hồ chí minh|hà nội|đà nẵng|cần thơ|bình dương|đồng nai|huế).{0,25}ngày\s+\d{1,2}/i.test(
          trimmed
        )
      ) {
        return true;
      }

      return false;
    };

    const normalizePeriodWord = (tok) => {
      const n = normalizeTitleKey(tok);
      if (/^(sang|am)$/.test(n)) return "morning";
      if (/^trua$/.test(n)) return "noon";
      if (/^(chieu|ch)$/.test(n)) return "afternoon";
      if (/^(toi|pm)$/.test(n)) return "evening";
      if (/^(dem|khuya)$/.test(n)) return "night";
      return "";
    };

    const to24Hour = (hourNum, periodKey) => {
      let hh = Number(hourNum);
      if (!Number.isFinite(hh)) return hh;
      if (periodKey === "morning") {
        if (hh === 12) hh = 0;
      } else if (periodKey === "noon") {
        if (hh >= 1 && hh <= 4) hh += 12;
      } else if (periodKey === "afternoon" || periodKey === "evening") {
        if (hh >= 1 && hh <= 11) hh += 12;
      } else if (periodKey === "night") {
        if (hh === 12) hh = 0;
        else if (hh >= 7 && hh <= 11) hh += 12;
      }
      return hh;
    };

    const extractDateFromSegment = (text, preferredYear = null) => {
      let working = ` ${normalizeOcrTextNoise(text)} `;
      // Strip URLs & explicit page-number counters first so "1/1" or URL paths never parse as dates
      working = working
        .replace(/https?:\/\/\S+|www\.\S+/gi, " ")
        .replace(/(?:^|\s|\|)(?:trang|page|tr\.?|p\.?)\s*\d+\s*\/\s*\d+(?=$|\s|\|)/gi, " ")
        .replace(/(?:^|\s|\|)\d{1,2}\s*\/\s*\d{1,2}\s*$/i, (m) => (/^[\s|]*1\s*\/\s*1\s*$/.test(m) ? " " : m));

      let foundDate = null;
      let usedExplicitDateToken = false;

      // 1. YYYY-MM-DD or YYYY/MM/DD (ISO unambiguous)
      const isoMatch = working.match(/(?:^|[\s([,;:|])(\d{4})[-/.](\d{1,2})[-/.](\d{1,2})(?=$|[\s)\],.;:|])/);
      if (isoMatch) {
        foundDate = makeValidYMD(isoMatch[1], isoMatch[2], isoMatch[3]);
        if (foundDate) {
          usedExplicitDateToken = true;
          working = working.replace(isoMatch[0], " ");
        }
      }

      // 2. DD/MM/YYYY or DD-MM-YYYY or DD.MM.YYYY (Strictly DAY first, MONTH second!)
      if (!foundDate) {
        const dmyFull = working.match(
          /(?:^|[\s([,;:|])(?:(?:vào|vào ngày|ngày|ngay)\s*)?(\d{1,2})[-/.](\d{1,2})[-/.](\d{2,4})(?=$|[\s)\],.;:|])/i
        );
        if (dmyFull) {
          const yr = dmyFull[3].length === 2 ? Number(`20${dmyFull[3]}`) : Number(dmyFull[3]);
          foundDate = makeValidYMD(yr, dmyFull[2], dmyFull[1]);
          if (foundDate) {
            usedExplicitDateToken = true;
            working = working.replace(dmyFull[0], " ");
          }
        }
      }

      // 3. "ngày DD tháng MM (năm YYYY)"
      if (!foundDate) {
        const vnFull = working.match(
          /(?:(?:vào|vào ngày|ngày|ngay)\s*)?(\d{1,2})\s+(?:tháng|thang)\s+(\d{1,2})(?:\s*(?:năm|nam|,)?\s*(\d{4}))?/i
        );
        if (vnFull) {
          const y = vnFull[3] ? Number(vnFull[3]) : null;
          foundDate = y
            ? makeValidYMD(y, vnFull[2], vnFull[1])
            : inferYearForMonthDay(Number(vnFull[2]), Number(vnFull[1]), preferredYear);
          if (foundDate) {
            usedExplicitDateToken = true;
            working = working.replace(vnFull[0], " ");
          }
        }
      }

      // 4. Short DD/MM or DD-MM (Strictly DAY/MONTH; skip unprefixed bare 1/1 page counter)
      if (!foundDate) {
        const dmyShort = working.match(
          /(?:^|[\s([,;:|])(?:(?:vào|vào ngày|ngày|ngay)\s*)?(\d{1,2})[/-](\d{1,2})(?=$|[\s)\],.:;|!?])/i
        );
        if (dmyShort) {
          const rawToken = dmyShort[0].trim();
          const isUnprefixed11 = /^1[/-]1$/.test(rawToken);
          if (!isUnprefixed11) {
            foundDate = inferYearForMonthDay(Number(dmyShort[2]), Number(dmyShort[1]), preferredYear);
            if (foundDate) {
              usedExplicitDateToken = true;
              working = working.replace(dmyShort[0], " ");
            }
          }
        }
      }

      // Strip leftover weekday tag (digits 2..7 OR words Hai..Bảy / Chủ nhật) if explicit DD/MM date already resolved the day
      let periodHint = "";
      if (usedExplicitDateToken) {
        working = working.replace(
          /(?:^|[\s([,;:|])(?:(?:buổi|buoi)\s+)?(?:(sáng|sang|trưa|trua|chiều|chieu|tối|toi)\s+)?(?:(?:thứ|thu)\s*(?:[2-7]|hai|ba|tư|tu|năm|nam|sáu|sau|bảy|bay)|chủ nhật|chu nhat|\bt[2-7]\b|\bcn\b)(?=$|[\s)\],.:;|!?])/gi,
          (_, pTok) => {
            if (pTok && !periodHint) periodHint = pTok.trim();
            return " ";
          }
        );
      }

      // 5. Relative keywords & weekday names (Unicode-safe boundaries, using today as anchor)
      if (!foundDate) {
        const now = new Date();
        const uBoundaryEnd = "(?=$|[\\s)\\],.;:|!?])";
        const uBoundaryStart = "(?:^|[\\s(\\[,;:|])";
        const periodPrefixRe = "(?:(?:buổi|buoi)\\s+)?(?:(sáng|sang|trưa|trua|chiều|chieu|tối|toi|đêm|dem)\\s+)?";

        const relToday = working.match(new RegExp(`${uBoundaryStart}${periodPrefixRe}(hôm nay|hom nay|today)${uBoundaryEnd}`, "i"));
        const relTomorrow = working.match(new RegExp(`${uBoundaryStart}${periodPrefixRe}(ngày mai|ngay mai|mai|tomorrow)${uBoundaryEnd}`, "i"));
        const relDayAfter = working.match(new RegExp(`${uBoundaryStart}${periodPrefixRe}(ngày mốt|ngay mot)${uBoundaryEnd}`, "i"));
        const relNextWeek = working.match(
          new RegExp(`${uBoundaryStart}(?:(?:thứ|thu)\\s*([2-7]|hai|ba|tư|tu|năm|nam|sáu|sau|bảy|bay)|(chủ nhật|chu nhat|cn))?\\s*(tuần tới|tuan toi|tuần sau|tuan sau|next week)${uBoundaryEnd}`, "i")
        );

        const parseVnDowWord = (tok) => {
          const w = normalizeTitleKey(tok);
          if (w === "2" || w === "hai") return 1;
          if (w === "3" || w === "ba") return 2;
          if (w === "4" || w === "tu") return 3;
          if (w === "5" || w === "nam") return 4;
          if (w === "6" || w === "sau") return 5;
          if (w === "7" || w === "bay") return 6;
          return -1;
        };

        if (relToday) {
          foundDate = formatDateYMD(now);
          if (relToday[1]) periodHint = relToday[1].trim();
          working = working.replace(relToday[0], " ");
        } else if (relTomorrow) {
          foundDate = formatDateYMD(addDays(now, 1));
          if (relTomorrow[1]) periodHint = relTomorrow[1].trim();
          working = working.replace(relTomorrow[0], " ");
        } else if (relDayAfter) {
          foundDate = formatDateYMD(addDays(now, 2));
          if (relDayAfter[1]) periodHint = relDayAfter[1].trim();
          working = working.replace(relDayAfter[0], " ");
        } else if (relNextWeek) {
          if (relNextWeek[1] || relNextWeek[2]) {
            const desiredDow = relNextWeek[1] ? parseVnDowWord(relNextWeek[1]) : 0;
            const curMon = addDays(now, -((now.getDay() + 6) % 7));
            const nextMon = addDays(curMon, 7);
            const offset = desiredDow === 0 ? 6 : desiredDow - 1;
            foundDate = formatDateYMD(addDays(nextMon, offset));
          } else {
            foundDate = formatDateYMD(addDays(now, 7));
          }
          working = working.replace(relNextWeek[0], " ");
        } else {
          const wdMatch = working.match(
            /(?:^|[\s([,;:|])(?:(?:buổi|buoi)\s+)?(?:(sáng|sang|trưa|trua|chiều|chieu|tối|toi)\s+)?(?:(?:thứ|thu)\s*([2-7]|hai|ba|tư|tu|năm|nam|sáu|sau|bảy|bay)|t([2-7])|(chủ nhật|chu nhat|cn|monday|tuesday|wednesday|thursday|friday|saturday|sunday))(?=$|[\s)\],.;:|!?])/i
          );
          if (wdMatch) {
            if (wdMatch[1]) periodHint = wdMatch[1].trim();
            let desiredDow = -1;
            if (wdMatch[2] || wdMatch[3]) {
              desiredDow = parseVnDowWord(wdMatch[2] || wdMatch[3]);
            } else {
              const tok = wdMatch[4].toLowerCase();
              if (/chủ nhật|chu nhat|cn|sunday/.test(tok)) desiredDow = 0;
              else if (tok === "monday") desiredDow = 1;
              else if (tok === "tuesday") desiredDow = 2;
              else if (tok === "wednesday") desiredDow = 3;
              else if (tok === "thursday") desiredDow = 4;
              else if (tok === "friday") desiredDow = 5;
              else if (tok === "saturday") desiredDow = 6;
            }
            if (desiredDow >= 0) {
              // Nearest upcoming weekday within [today .. today + 6 days]
              const diffDays = (desiredDow - now.getDay() + 7) % 7;
              foundDate = formatDateYMD(addDays(now, diffDays));
              working = working.replace(wdMatch[0], " ");
            }
          }
        }
      }

      return { date: foundDate, periodHint, cleaned: working.trim() };
    };

    const extractTimeFromSegment = (text, inheritedPeriod = "") => {
      let working = ` ${normalizeOcrTextNoise(text)} `;
      let foundTime = "";
      let rangeNote = "";
      let deadlineNote = "";

      const deadlinePrefixRe = "(?:trước|trc|hạn(?:\\s+chót)?(?:\\s+trước)?|before|by)";
      const optionalPrefixRe = `(?:(?:${deadlinePrefixRe}|lúc|vào(?:\\s+lúc)?|từ|hồi|at|from)\\s+)?`;
      const leadPeriodRe = "(?:(?:buổi|buoi)\\s+)?(sáng|sang|trưa|trua|chiều|chieu|tối|toi|đêm|dem|khuya)?\\s*";
      const trailPeriodRe = "(?:\\s*(am|pm|sáng|sang|trưa|trua|chiều|chieu|tối|toi|đêm|dem|khuya))?";

      // 1. Time ranges: "07:30 - 09:00", "7h30 - 9h", "2h - 4h chiều"
      const rangeRe = new RegExp(
        `(?:^|[\\s([,;:|@])(?:${optionalPrefixRe})${leadPeriodRe}(\\d{1,2})\\s*[:hg]\\s*(\\d{2})?${trailPeriodRe}\\s*[-–~đến]+\\s*(\\d{1,2})\\s*[:hg]\\s*(\\d{2})?${trailPeriodRe}(?=$|[\\s)\\],.;:|!?])`,
        "i"
      );
      const rangeMatch = working.match(rangeRe);
      if (rangeMatch) {
        const prefixText = rangeMatch[0];
        if (new RegExp(`^\\s*[\\s([,;:|@]?${deadlinePrefixRe}\\s`, "i").test(prefixText)) {
          deadlineNote = "Hạn chót";
        }
        const sharedPeriod =
          normalizePeriodWord(rangeMatch[8]) ||
          normalizePeriodWord(rangeMatch[4]) ||
          normalizePeriodWord(rangeMatch[1]) ||
          normalizePeriodWord(inheritedPeriod);
        let sH = to24Hour(Number(rangeMatch[2]), normalizePeriodWord(rangeMatch[4]) || sharedPeriod);
        const sM = Number(rangeMatch[3] || 0);
        let eH = to24Hour(Number(rangeMatch[5]), normalizePeriodWord(rangeMatch[8]) || sharedPeriod);
        const eM = Number(rangeMatch[6] || 0);
        if (sH >= 0 && sH <= 23 && sM <= 59 && eH >= 0 && eH <= 23 && eM <= 59) {
          foundTime = `${String(sH).padStart(2, "0")}:${String(sM).padStart(2, "0")}`;
          const endStr = `${String(eH).padStart(2, "0")}:${String(eM).padStart(2, "0")}`;
          rangeNote = `${foundTime} - ${endStr}`;
          working = working.replace(rangeMatch[0], " ");
        }
      }

      // 2. HH:mm (with optional preceding deadline/buổi or trailing AM/PM/buổi)
      if (!foundTime) {
        const colonRe = new RegExp(
          `(?:^|[\\s([,;:|@])(?:(${deadlinePrefixRe}|lúc|vào(?:\\s+lúc)?|từ|hồi|at|by)\\s+)?${leadPeriodRe}(\\d{1,2}):(\\d{2})${trailPeriodRe}(?=$|[\\s)\\],.;:|!?])`,
          "i"
        );
        const hmColon = working.match(colonRe);
        if (hmColon) {
          const prefixKw = (hmColon[1] || "").trim();
          const periodKey =
            normalizePeriodWord(hmColon[5]) ||
            normalizePeriodWord(hmColon[2]) ||
            normalizePeriodWord(inheritedPeriod);
          const hh = to24Hour(Number(hmColon[3]), periodKey);
          const mm = Number(hmColon[4]);
          if (hh >= 0 && hh <= 23 && mm >= 0 && mm <= 59) {
            foundTime = `${String(hh).padStart(2, "0")}:${String(mm).padStart(2, "0")}`;
            if (/trước|trc|hạn|before|by/i.test(prefixKw)) {
              deadlineNote = `Hạn trước ${foundTime}`;
            }
            working = working.replace(hmColon[0], " ");
          }
        }
      }

      // 3. Vietnamese hour notations: "19h", "8h30 sáng", "7g30", "2h chiều", "14h"
      if (!foundTime) {
        const vnRe = new RegExp(
          `(?:^|[\\s([,;:|@])(?:(${deadlinePrefixRe}|lúc|vào(?:\\s+lúc)?|từ|hồi|at|by)\\s+)?${leadPeriodRe}(\\d{1,2})\\s*[hg]\\s*(\\d{2})?${trailPeriodRe}(?=$|[\\s)\\],.;:|!?])`,
          "i"
        );
        const vnHour = working.match(vnRe);
        if (vnHour) {
          const prefixKw = (vnHour[1] || "").trim();
          const periodKey =
            normalizePeriodWord(vnHour[5]) ||
            normalizePeriodWord(vnHour[2]) ||
            normalizePeriodWord(inheritedPeriod);
          const hh = to24Hour(Number(vnHour[3]), periodKey);
          const mm = vnHour[4] ? Number(vnHour[4]) : 0;
          if (hh >= 0 && hh <= 23 && mm >= 0 && mm <= 59) {
            foundTime = `${String(hh).padStart(2, "0")}:${String(mm).padStart(2, "0")}`;
            if (/trước|trc|hạn|before|by/i.test(prefixKw)) {
              deadlineNote = `Hạn trước ${foundTime}`;
            }
            working = working.replace(vnHour[0], " ");
          }
        }
      }

      return { time: foundTime, rangeNote, deadlineNote, cleaned: working.trim() };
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

    const cleanExtractedTitle = (str) => {
      let s = String(str || "")
        .normalize("NFC")
        .replace(/https?:\/\/\S+|www\.\S+/gi, " ")
        .replace(/\(\s*(?:ưu tiên\s*(?:cao|trung bình|thấp)|uu tien\s*(?:cao|trung binh|thap)|high|medium|low|urgent|important)\s*\)/gi, " ")
        .replace(/\(\s*[-–—|,./:\s]*\)/g, " ")
        .replace(/\[\s*[-–—|,./:\s]*\]/g, " ")
        .replace(/^(?:môn thi|mon thi|môn học|mon hoc|học phần|hoc phan|môn|mon|nội dung|noi dung|công việc|cong viec|sự kiện|su kien)\s*[:\-–]\s*/i, "")
        .replace(/^[\s\-–—|:;•*,./]+/, "")
        .replace(/[\s\-–—|:;•*,./]+$/, "")
        // Strip dangling prepositions left over after removing date/time tokens
        .replace(/(?:^|\s)(?:trước|trc|lúc|vào|vào lúc|từ|hồi|đến|tại|ngày|ở|before|by|at|on|from)(?=$|\s)/gi, (match, offset, full) => {
          const trimMatch = match.trim();
          const atStart = offset === 0;
          const atEnd = offset + match.length === full.length;
          if (atStart || atEnd) return " ";
          return match;
        });

      // Repeat once in case multiple connectors stacked at start/end (e.g. "vào lúc")
      s = s
        .replace(/^[\s\-–—|:;•*,./]+/, "")
        .replace(/[\s\-–—|:;•*,./]+$/, "")
        .replace(/^(?:trước|trc|lúc|vào|từ|hồi|đến|tại|ngày|before|by|at|on|from)\s+/i, "")
        .replace(/\s+(?:trước|trc|lúc|vào|từ|hồi|đến|tại|ngày|before|by|at|on|from)$/i, "")
        .trim();

      // Remove unmatched dangling parentheses/brackets (e.g. "Họp nhóm (" or "Đi khám)")
      const openParens = (s.match(/\(/g) || []).length;
      const closeParens = (s.match(/\)/g) || []).length;
      if (openParens > closeParens) s = s.replace(/\((?=[^()]*$)/, "");
      if (closeParens > openParens) s = s.replace(/^\s*\)|\)([^()]*)$/, "$1");

      s = s
        .replace(/^[\s\-–—|:;•*,./]+/, "")
        .replace(/[\s\-–—|:;•*,./]+$/, "")
        .replace(/\s{2,}/g, " ")
        .trim();

      if (s && /^[a-zàáạảãâầấậẩẫăằắặẳẵèéẹẻẽêềếệểễìíịỉĩòóọỏõôồốộổỗơờớợởỡùúụủũưừứựửữỳýỵỷỹđ]/.test(s)) {
        s = s.charAt(0).toUpperCase() + s.slice(1);
      }
      return s;
    };

    const extractRoomAndNoteTokens = (text, examContext = false) => {
      let working = String(text || "").normalize("NFC");
      const extraNotes = [];

      const roomMatch = working.match(
        /(?:phòng thi|phong thi|phòng học|phong hoc|phòng|phong|địa điểm|dia diem|hội trường|hoi truong|cơ sở|co so|p\.|room)\s*[:.]?\s*([A-Za-zÀ-ỹ0-9.\-/_]+(?:\s+[A-Za-zÀ-ỹ0-9.\-/_]+){0,2})(?=$|[\s,;|(\n])/i
      );
      if (roomMatch) {
        extraNotes.push(roomMatch[0].trim());
        working = working.replace(roomMatch[0], " ");
      }

      const periodMatch = working.match(/(?:\(\s*)?(?:tiết|tiet|ca học|ca hoc|ca thi|ca)\s*[:.]?\s*\d{1,2}(?:\s*[-–~đến]+\s*\d{1,2})?(?:\s*\))?/i);
      if (periodMatch) {
        extraNotes.push(periodMatch[0].replace(/[()]/g, "").trim());
        working = working.replace(periodMatch[0], " ");
      }

      const sessionMatch = working.match(
        /(?:^|[\s|,;(])(?:buổi\s*[:\-–]?\s*)?(sáng|trưa|chiều|tối|ca\s*sáng|ca\s*chiều|ca\s*tối|ca\s*[1-4])(?=$|[\s|,;.)])/i
      );
      if (sessionMatch && (examContext || working.includes("|") || /buổi|ca/i.test(sessionMatch[0]))) {
        const sTxt = sessionMatch[1].trim();
        extraNotes.push(/^ca/i.test(sTxt) ? sTxt : `Buổi: ${sTxt.charAt(0).toUpperCase()}${sTxt.slice(1).toLowerCase()}`);
        working = working.replace(sessionMatch[0], " ");
      }

      const examFormMatch = working.match(
        /(?:^|[\s|,(])(?:hình thức\s*[:\-–]?\s*)?(tự luận|tu luan|trắc nghiệm|trac nghiem|vấn đáp|van dap|thực hành|thuc hanh|thi máy|thi may|thi viết|thi viet|trực tuyến|truc tuyen|online|tiểu luận|tieu luan|bài tập lớn|bai tap lon|đồ án|do an)(?=$|[\s|,.)])/i
      );
      if (examFormMatch && (examContext || working.includes("|") || /hình thức/i.test(examFormMatch[0]))) {
        extraNotes.push(examFormMatch[1].trim());
        working = working.replace(examFormMatch[0], " ");
      }

      // Extract pipe-delimited table tokens (STT | Mã HP | Tên môn | Nhóm | Ngày | Giờ | Buổi | Phòng | Hình thức)
      if (working.includes("|")) {
        const pipeParts = working.split("|").map((seg) => seg.trim()).filter(Boolean);
        const keptParts = [];
        pipeParts.forEach((seg, idx) => {
          const isNumericOnly = /^\d{1,4}$/.test(seg);
          const isDuration = /^\d{2,3}\s*(?:phút|phut|p|mins?)$/i.test(seg);
          const isExplicitRoomPrefix = /^(?:PM\d{1,3}|P[A-Z]?\d{2,4}|GĐ\s*\d+|G\d{2,3}|HT\s*\S+|Hội trường\s*\S+|Lab\s*\d+|Zoom|MS\s*Teams|Google\s*Meet)$/i.test(seg);
          const isCourseCode =
            !isExplicitRoomPrefix &&
            idx <= 1 &&
            (/^[A-Za-z]{2,6}[-]?\d{2,5}[A-Za-z]?$/i.test(seg) || /^\d{5,9}$/.test(seg)) &&
            !/^20[23]\d$/.test(seg);
          const isGroupCode = /^(?:nhóm\s*|tổ\s*|n)?0?\d{1,2}$/i.test(seg) && !isNumericOnly;
          const isStandaloneRoom =
            !roomMatch &&
            pipeParts.length >= 2 &&
            (isExplicitRoomPrefix ||
              (!isCourseCode && /^(?:[A-Z]{1,3}[-.]?\d{2,4}[A-Z]?|\d{3,4}[A-Z]?)$/i.test(seg)));

          if (isNumericOnly) {
            if (idx > 0 && [30, 45, 50, 60, 75, 90, 100, 120, 150, 180].includes(Number(seg))) {
              extraNotes.push(`${seg} phút`);
            }
          } else if (isDuration) {
            extraNotes.push(seg);
          } else if (isStandaloneRoom) {
            extraNotes.push(`Phòng: ${seg}`);
          } else if (isCourseCode) {
            extraNotes.push(`Mã HP: ${seg.toUpperCase()}`);
          } else if (isGroupCode) {
            extraNotes.push(`Nhóm ${seg.replace(/^n(?:hóm)?\s*/i, "")}`);
          } else {
            keptParts.push(seg);
          }
        });
        working = keptParts.join(" · ");
      } else if (examContext) {
        // Handle space-separated OCR exam rows without pipes: leading course code & trailing room code
        const inlineCode = working.match(/^(?:\d{1,3}\s+)?([A-Za-z]{2,6}[-]?\d{2,5}[A-Za-z]?|\d{5,9})\s+(?=\p{L})/u);
        if (inlineCode) {
          extraNotes.push(`Mã HP: ${inlineCode[1].toUpperCase()}`);
          working = working.slice(inlineCode[0].length);
        }
        if (!roomMatch) {
          const inlineRoom = working.match(/(?:^|\s)(PM\d{1,3}|GĐ\s*\d+|[A-Z]{1,3}[-.]?\d{2,4}[A-Z]?|Lab\s*\d+)(?=$|\s|,)/);
          if (inlineRoom && !/^20\d{2}$/.test(inlineRoom[1])) {
            extraNotes.push(`Phòng: ${inlineRoom[1].trim()}`);
            working = working.replace(inlineRoom[0], " ");
          }
        }
      }

      return {
        cleaned: cleanExtractedTitle(working),
        notePart: Array.from(new Set(extraNotes.filter(Boolean))).join(" · ")
      };
    };

    const isBoilerplateHeaderLine = (text, fileName = lastUploadedFileName) => {
      if (isNoiseOrPrintArtifactLine(text, fileName)) return true;
      const n = normalizeTitleKey(text);
      if (!n || n.length < 3) return true;
      if (
        /^(stt|ma hp|ma mon|ma lop|nhom|to|tc|so tc|tin chi|ten mon|ten hoc phan|mon thi|ngay thi|gio thi|ca thi|buoi thi|phong thi|dia diem|hinh thuc|ghi chu|thong bao|lich thi.*|thoi khoa bieu.*|lich hoc.*|cong hoa xa hoi.*|doc lap tu do.*|phong dao tao|phong khao thi|ban giam hieu|hieu truong|truong phong|nguoi lap|nguoi lap bieu|ky ten|chu ky|xac nhan|phe duyet|trang \d.*|page \d.*|tong so.*|tong cong.*|ca sang|ca chieu|ca toi|sang|chieu|toi|het|end)$/i.test(
          n
        )
      ) {
        return true;
      }
      // Institutional banners, metadata, and footers (reject when line contains no valid date/time OR is explicitly a document title)
      const hasDateOrTimeDigits = /\d{1,2}\s*[/.-]\s*\d{1,2}|\d{1,2}\s*[:hg]\s*\d{2}/.test(String(text || ""));
      if (
        /^(?:truong dai hoc|hoc vien|cao dang|bo mon|thong bao ve viec|lich thi ket thuc|lich thi hoc ky|danh sach thi|danh sach sinh vien)/i.test(
          n
        ) &&
        !hasDateOrTimeDigits
      ) {
        return true;
      }
      if (
        !hasDateOrTimeDigits &&
        /^(?:khoa |hoc ky|nam hoc|dot thi|bac dao tao|he dao tao|chuyen nganh|ho ten|ho va ten|mssv|ma sinh vien|ngay sinh|luu y chung|chu y chung|noi nhan|ky va ghi ro ho ten)/i.test(
          n
        )
      ) {
        return true;
      }
      // Multi-column table headers lacking actual date numbers
      if (
        !hasDateOrTimeDigits &&
        ((/\b(ngay thi|gio thi|ca thi|phong thi|hinh thuc|ten mon|ten hoc phan)\b/.test(n) &&
          /\b(mon|ten|hoc phan|phong|stt|ma|ghi chu|ngay|gio)\b/.test(n)) ||
          (/\bthu 2\b/.test(n) && /\bthu 3\b/.test(n)) ||
          (/\bdate\b/.test(n) && /\btime\b/.test(n) && /\bsubject|course|title\b/.test(n)))
      ) {
        return true;
      }
      return false;
    };

    const hasMeaningfulSubjectTitle = (title, fileName = lastUploadedFileName) => {
      if (!title || isSameOrFileNameNoise(title, fileName)) return false;
      if (/(?:https?:\/\/|www\.)/i.test(title)) return false;
      const letters = (title || "").match(/\p{L}/gu) || [];
      const multiLetterWords = (title || "").match(/\p{L}{2,}/gu) || [];
      return letters.length >= 3 && multiLetterWords.length >= 1;
    };

    const stripSocialDecorations = (rawLine) => {
      let s = String(rawLine || "").normalize("NFC");
      try {
        s = s.replace(/[\p{Extended_Pictographic}\u2600-\u27BF\uFE0F\u200D]/gu, " ");
      } catch {
        // Older regex engine fallback
      }
      return s
        .replace(/#[\p{L}\p{N}_-]+/gu, " ")
        .replace(/(?:^|\s)(?:xem thêm|ẩn bớt|see more|see less)(?=$|\s|[.!])/gi, " ")
        .replace(/^[\s©®™•▪▸►➤°*~=<>/\\|\[\]…]+/, "")
        .replace(/[\s©®™•▪▸►➤°*~=<>/\\|\[\]…]+$/, "")
        // Strip single-char icon OCR artifacts immediately preceding known post field labels or event headlines
        .replace(/^(?:[A-Za-z0-9&@?!]+)\s+(?=(?:thời gian|thoi gian|địa điểm|dia diem|thành phần|thanh phan|đối tượng|doi tuong|trang phục|trang phuc|yêu cầu|yeu cau|lưu ý|luu y|hội nghị|hoi nghi|chương trình|chuong trinh|tập huấn|tap huan|lễ\s+\p{L}|cuộc thi|workshop|hội thảo|thông báo|đại hội)\b)/iu, "")
        .replace(/\s{2,}/g, " ")
        .trim();
    };

    const isSocialPostAgeLine = (rawLine) => {
      const cleaned = stripSocialDecorations(rawLine)
        .replace(/[·•.]/g, " ")
        .replace(/\s{2,}/g, " ")
        .trim();
      if (!cleaned) return false;
      return /^(?:vừa xong|just now|\d+\s*(?:phút|phut|giờ|gio|ngày|ngay|tuần|tuan|tháng|thang|năm|nam)(?:\s*trước|\s*truoc)?|\d+\s*[mhdwy]|hôm qua(?:\s+lúc\s+\d{1,2}[:hg]\d{2})?)$/i.test(
        cleaned
      );
    };

    const formatVietnameseHeadlineCase = (raw) => {
      const cleaned = stripSocialDecorations(raw).replace(/\s{2,}/g, " ").trim();
      if (!cleaned) return "";
      const letters = cleaned.match(/\p{L}/gu) || [];
      const upperLetters = cleaned.match(/\p{Lu}/gu) || [];
      // Only re-case when the headline was written predominantly in ALL CAPS
      if (!letters.length || upperLetters.length / letters.length < 0.72) {
        return cleaned.charAt(0).toUpperCase() + cleaned.slice(1);
      }

      const commonUpperWords = new Set([
        "VÀ", "CỦA", "CHO", "VỀ", "VỚI", "TẠI", "TRONG", "TRÊN", "DƯỚI", "ĐẾN", "TỪ", "LÀ", "CÁC",
        "NĂM", "THÁNG", "NGÀY", "LẦN", "THỨ", "KỲ", "KHÓA", "MÙA", "HỌC", "SINH", "VIÊN",
        "HỘI", "NGHỊ", "THẢO", "TỔNG", "SƠ", "KẾT", "CÔNG", "TÁC", "PHONG", "TRÀO",
        "ĐOÀN", "ĐẢNG", "TRƯỜNG", "KHOA", "VIỆN", "BAN", "BỘ", "LỚP", "TRUNG", "TÂM",
        "KỸ", "THUẬT", "NGHỆ", "KHOA", "HỌC", "XÃ", "TỰ", "NHIÊN", "NHÂN", "VĂN",
        "TẬP", "HUẤN", "CHƯƠNG", "TRÌNH", "CUỘC", "THI", "LỄ", "KHAI", "MẠC", "BẾ",
        "GIẢNG", "TỐT", "NGHIỆP", "ĐẠI", "GIAO", "LƯU", "SỰ", "KIỆN", "HOẠT", "ĐỘNG",
        "THÔNG", "BÁO", "HỌP", "QUẢN", "LÝ", "PHÁT", "TRIỂN", "SÁNG", "TẠO", "THANH", "NIÊN"
      ]);
      const orgCapWords = new Set([
        "đoàn", "hội", "đảng", "trường", "khoa", "viện", "tỉnh", "thành", "quốc", "việt", "nam"
      ]);
      const eventLeadPairRe = /^(hội nghị|hội thảo|tập huấn|chương trình|cuộc thi|ngày hội|đại hội|sinh hoạt|thông báo|buổi lễ|lễ)$/i;

      const tokens = cleaned.split(/(\s+|[-–:/()]+)/);
      const wordEntries = [];
      tokens.forEach((tok, tIdx) => {
        if (tok && /\p{L}/u.test(tok)) {
          wordEntries.push({ tok, tIdx, lower: tok.toLowerCase(), upper: tok.toUpperCase() });
        }
      });

      const out = tokens.slice();
      wordEntries.forEach((entry, wIdx) => {
        const { tok, tIdx, lower, upper } = entry;
        const nextEntry = wordEntries[wIdx + 1];
        const prevEntry = wordEntries[wIdx - 1];
        const prevSep = tIdx > 0 ? tokens[tIdx - 1] : "";

        // Keep short non-dictionary acronyms & codes (NTU, IT, CNTT, AI, K66, HCM, STEM) uppercase
        const isMixedCode = /^[A-ZĐ]{1,4}\d{1,4}[A-Z]?$/i.test(tok);
        const isAcronym =
          /^[A-ZĐ]{2,6}$/.test(upper) &&
          !commonUpperWords.has(upper) &&
          (/^[^AEIOUYĂÂÊÔƠƯ]+$/i.test(upper) || /^(NTU|UIT|HCM|HN|AI|UI|UX|HR|PR|IT|BK|UEH|FTU|FPT|IUH|TDT|KHTN|KHXH|VNU|GPA|TOEIC|IELTS|STEM|CLB|HSV|BCH|TNXP)$/i.test(upper));

        if (isMixedCode || isAcronym) {
          out[tIdx] = upper;
          return;
        }

        const capWord = lower.charAt(0).toUpperCase() + lower.slice(1);
        const afterDash = tIdx >= 2 && /[-:/]/.test(tokens[tIdx - 1] + (tokens[tIdx - 2] || ""));
        const afterEventPrefix =
          prevEntry &&
          ((eventLeadPairRe.test(prevEntry.lower)) ||
            (wIdx >= 2 && eventLeadPairRe.test(`${wordEntries[wIdx - 2].lower} ${prevEntry.lower}`)));
        const isOrgCap = orgCapWords.has(lower);
        const isProperPair =
          (lower === "kỹ" && nextEntry?.lower === "thuật") ||
          (lower === "công" && nextEntry?.lower === "nghệ") ||
          (lower === "thông" && nextEntry?.lower === "tin") ||
          (lower === "kinh" && nextEntry?.lower === "tế") ||
          (lower === "bách" && nextEntry?.lower === "khoa");

        if (wIdx === 0 || isOrgCap || isProperPair || afterEventPrefix || (afterDash && lower !== "lại") || prevSep.includes("(")) {
          out[tIdx] = capWord;
        } else {
          out[tIdx] = lower;
        }
      });

      return out.join("").replace(/\s{2,}/g, " ").trim();
    };

    const parseAnnouncementPost = (rawNormalizedText, preferredDocYear, fileName) => {
      // Multi-card exam notices belong to the card/table parser
      if (/^(?:môn thi|mon thi|môn học|mon hoc|học phần|hoc phan)\s*[:\-–]/im.test(rawNormalizedText)) {
        return null;
      }
      // Split both by newlines and inline spaced " / " delimiters (avoiding 26/12/2026 or Áo Đoàn/áo Hội)
      const expandedLines = [];
      String(rawNormalizedText || "")
        .split("\n")
        .forEach((rawLine) => {
          const hasInlinePostSlashes =
            /\s+\/\s+/.test(rawLine) &&
            /(?:thời gian|địa điểm|thành phần|trang phục|yêu cầu|lưu ý|hội nghị|chương trình|1 ngày|\d+\s*giờ trước)/i.test(
              rawLine
            );
          if (hasInlinePostSlashes) {
            rawLine.split(/\s+\/\s+/).forEach((part) => expandedLines.push(part));
          } else {
            expandedLines.push(rawLine);
          }
        });

      const rawCleanedLines = expandedLines
        .map((raw) => ({ raw, cleaned: stripSocialDecorations(raw) }))
        .filter((item) => item.cleaned.length > 0 || isSocialPostAgeLine(item.raw));

      if (!rawCleanedLines.length) return null;

      // Identify social author / fanpage lines (line immediately followed by "1 ngày", "2 giờ trước", "Vừa xong")
      const skipIndices = new Set();
      rawCleanedLines.forEach((item, idx) => {
        if (isSocialPostAgeLine(item.raw) || isSocialPostAgeLine(item.cleaned)) {
          skipIndices.add(idx);
          if (idx > 0) skipIndices.add(idx - 1);
        }
        if (isNoiseOrPrintArtifactLine(item.raw, fileName) || isBoilerplateHeaderLine(item.cleaned, fileName)) {
          skipIndices.add(idx);
        }
      });

      const labelReTime = /^(?:thời gian|thoi gian|ngày|ngay|lúc|luc|thời điểm|khai mạc|bắt đầu|hạn chót|hạn|deadline)\s*[:\-–]\s*(.+)$/i;
      const labelRePlace = /^(?:địa điểm|dia diem|nơi tổ chức|nơi diễn ra|phòng|phong|tại|tai|hội trường|hoi truong|location|venue|room)\s*[:\-–]\s*(.+)$/i;
      const labelReAttend = /^(?:thành phần(?:\s+tham dự|\s+tham gia)?|thanh phan(?:\s+tham du|\s+tham gia)?|đối tượng(?:\s+tham gia)?|doi tuong)\s*[:\-–]\s*(.+)$/i;
      const labelReOutfit = /^(?:trang phục|trang phuc|dress\s*code)\s*[:\-–]\s*(.+)$/i;
      const labelReExtra = /^(?:yêu cầu|yeu cau|lưu ý|luu y|hình thức|hinh thuc|nội dung|noi dung|link(?:\s+đăng ký|\s+tham gia)?|ghi chú|ghi chu)\s*[:\-–]\s*(.+)$/i;
      const labelReTitle = /^(?:chương trình|chuong trinh|sự kiện|su kien|hội nghị|hoi nghi|tên chương trình|chủ đề|tên sự kiện)\s*[:\-–]\s*(.+)$/i;

      let timeFieldCount = 0;
      let metaFieldCount = 0;
      let hasExamPipeRows = 0;
      let eventDate = null;
      const seenEventDates = new Set();
      let eventTime = "";
      let eventPeriodHint = "";
      let explicitTitleFromLabel = "";
      const noteSegments = [];
      let placeText = "";
      let attendText = "";
      let outfitText = "";
      const extraNotes = [];
      const candidateHeadlines = [];

      const stripEndDot = (v) => String(v || "").trim().replace(/\.+$/, "").trim();

      rawCleanedLines.forEach((item, idx) => {
        if (skipIndices.has(idx)) return;
        const line = item.cleaned;
        if (line.includes("|") && /\d{1,2}[/-]\d{1,2}/.test(line)) {
          hasExamPipeRows += 1;
        }

        const mTitle = line.match(labelReTitle);
        if (mTitle && !explicitTitleFromLabel) {
          explicitTitleFromLabel = stripEndDot(mTitle[1]);
          return;
        }

        const mTime = line.match(labelReTime);
        if (mTime) {
          timeFieldCount += 1;
          const val = mTime[1];
          const { date, periodHint, cleaned: afterD } = extractDateFromSegment(val, preferredDocYear);
          const { time, rangeNote, deadlineNote, cleaned: afterT } = extractTimeFromSegment(afterD, periodHint);
          if (date) {
            seenEventDates.add(date);
            if (!eventDate) eventDate = date;
          }
          if (time && !eventTime) eventTime = time;
          if (periodHint && !eventPeriodHint) eventPeriodHint = periodHint;
          if (rangeNote) extraNotes.push(rangeNote);
          if (deadlineNote) extraNotes.push(deadlineNote);
          const leftoverPlace = afterT.match(/tại\s+(.+)/i);
          if (leftoverPlace && !placeText) {
            placeText = stripEndDot(leftoverPlace[1]);
          }
          return;
        }

        const mPlace = line.match(labelRePlace);
        if (mPlace) {
          metaFieldCount += 1;
          const v = stripEndDot(mPlace[1]);
          if (v && !placeText) placeText = v;
          return;
        }

        const mAttend = line.match(labelReAttend);
        if (mAttend) {
          metaFieldCount += 1;
          const v = stripEndDot(mAttend[1]);
          if (v) attendText = v;
          return;
        }

        const mOutfit = line.match(labelReOutfit);
        if (mOutfit) {
          metaFieldCount += 1;
          const v = stripEndDot(mOutfit[1]);
          if (v) outfitText = v;
          return;
        }

        const mExtra = line.match(labelReExtra);
        if (mExtra) {
          metaFieldCount += 1;
          const prefixMatch = line.match(/^([^:]+):/);
          const lbl = prefixMatch ? prefixMatch[1].trim() : "Lưu ý";
          const v = stripEndDot(mExtra[1]);
          if (v) extraNotes.push(`${lbl}: ${v}`);
          return;
        }

        candidateHeadlines.push({ idx, line });
      });

      // Trigger announcement-post mode only when input looks like a single event announcement (NOT a multi-row exam table / multi-date list)
      if (hasExamPipeRows >= 2 || seenEventDates.size >= 2) return null;
      if (timeFieldCount > 1 && metaFieldCount === 0) return null;
      const isAnnouncement =
        timeFieldCount >= 1 &&
        (metaFieldCount >= 1 ||
          skipIndices.size >= 1 ||
          candidateHeadlines.some((c) => {
            const ls = c.line.match(/\p{L}/gu) || [];
            const us = c.line.match(/\p{Lu}/gu) || [];
            return ls.length >= 8 && us.length / ls.length >= 0.72;
          }));

      if (!isAnnouncement) return null;
      if (!eventDate) {
        // Check if date/time sits inside an unlabeled short notice line before giving up (never fake today's date)
        for (const c of candidateHeadlines) {
          const { date } = extractDateFromSegment(c.line, preferredDocYear);
          if (date) {
            eventDate = date;
            break;
          }
        }
      }
      if (!eventDate) return [];

      // Choose the prominent event headline
      let chosenTitle = explicitTitleFromLabel;
      if (!chosenTitle && candidateHeadlines.length) {
        let bestScore = -9999;
        const eventKwRe = /(hội nghị|hội thảo|tập huấn|lễ\s+\p{L}|chương trình|cuộc thi|ngày hội|đại hội|sinh hoạt|thông báo|sự kiện|workshop|seminar|talkshow|tọa đàm|giao lưu|triển lãm|tổng kết|họp)/iu;
        const hypeOrNarrativeRe = /^(?:hẹn gặp|cùng nhìn lại|một năm|nhằm\s+|đây là dịp|trân trọng|thân mời|kính mời|với mong muốn|ngoài ra)/i;

        candidateHeadlines.forEach((cand) => {
          const text = cand.line;
          const letters = text.match(/\p{L}/gu) || [];
          const uppers = text.match(/\p{Lu}/gu) || [];
          const words = text.split(/\s+/).filter(Boolean);
          const upperRatio = letters.length ? uppers.length / letters.length : 0;

          let score = 0;
          if (upperRatio >= 0.72 && words.length >= 3 && words.length <= 28) score += 60;
          if (eventKwRe.test(text)) score += 36;
          if (words.length >= 4 && words.length <= 24) score += 20;
          if (cand.idx <= 3) score += 14;
          if (/[.!?].+[.!?]/.test(text) || words.length > 30) score -= 48;
          if (hypeOrNarrativeRe.test(text)) score -= 55;
          if (text.endsWith(".") && upperRatio < 0.72) score -= 22;

          if (score > bestScore) {
            bestScore = score;
            chosenTitle = text;
          }
        });
      }

      chosenTitle = formatVietnameseHeadlineCase(chosenTitle || "");
      if (!chosenTitle || !hasMeaningfulSubjectTitle(chosenTitle, fileName) || isBoilerplateHeaderLine(chosenTitle, fileName)) {
        return [];
      }

      if (placeText) noteSegments.push(placeText);
      if (attendText) noteSegments.push(`Thành phần: ${attendText}`);
      if (outfitText) noteSegments.push(`Trang phục: ${outfitText}`);
      extraNotes.forEach((n) => noteSegments.push(n));
      if (!eventTime && eventPeriodHint) {
        noteSegments.push(`Buổi: ${eventPeriodHint.charAt(0).toUpperCase()}${eventPeriodHint.slice(1).toLowerCase()}`);
      }

      const finalNotesStr = noteSegments.length ? `${noteSegments.join("; ")}.` : "";
      const { priority, category } = inferPriorityAndCategory(`${chosenTitle} ${finalNotesStr}`, false);
      return [
        {
          title: chosenTitle,
          date: eventDate,
          time: eventTime,
          priority,
          category: category === "personal" ? "study" : category,
          notes: finalNotesStr
        }
      ];
    };

    const parseNaturalScheduleText = (
      rawText,
      fallbackYMD,
      { strictNoDefaultToday = true, ignoreFileName = lastUploadedFileName } = {}
    ) => {
      const normalized = normalizeOcrTextNoise(rawText);
      const docYearMatch = normalized.match(/(?:năm học|hoc ky|lịch thi|schedule)\D{0,25}(20[23]\d)(?:\s*[-–]\s*(20[23]\d))?/i);
      const preferredDocYear = docYearMatch ? Number(docYearMatch[2] || docYearMatch[1]) : null;

      // Try single-event Social / Announcement Post extraction first
      const announcementResult = parseAnnouncementPost(normalized, preferredDocYear, ignoreFileName);
      if (announcementResult !== null) {
        return announcementResult;
      }

      const lines = normalized.split("\n");
      const globalIsExamContext = /(lịch thi|lich thi|môn thi|mon thi|phòng thi|phong thi|ca thi|thi kết thúc|thi ket thuc|kỳ thi|ky thi|hình thức thi|mã học phần|final exam|midterm)/i.test(
        normalized
      );

      const results = [];
      let currentSectionDate = null;
      let pendingDate = null;
      let pendingTime = "";
      let pendingPeriodHint = "";
      let pendingNotes = [];
      let activeCard = null;

      const flushCard = () => {
        if (!activeCard) return;
        const subjectTitle = (activeCard.subject || "").trim();
        const cardDate = activeCard.date || currentSectionDate || (!strictNoDefaultToday ? fallbackYMD || getTodayYMD() : null);
        if (
          subjectTitle &&
          hasMeaningfulSubjectTitle(subjectTitle, ignoreFileName) &&
          !isBoilerplateHeaderLine(subjectTitle, ignoreFileName) &&
          cardDate
        ) {
          const isExam = globalIsExamContext || activeCard.isExam;
          const prefix =
            isExam && !/^(?:thi(?=\s|$|:)|kiểm tra|làm bài)/i.test(subjectTitle)
              ? "Thi môn: "
              : "";
          const { priority, category } = inferPriorityAndCategory(
            `${subjectTitle} ${activeCard.notes.join(" ")}`,
            isExam
          );
          const finalNotes = Array.from(new Set(activeCard.notes.filter(Boolean)));
          results.push({
            title: `${prefix}${subjectTitle}`,
            date: cardDate,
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
        if (isNoiseOrPrintArtifactLine(raw, ignoreFileName) || isSocialPostAgeLine(raw)) {
          flushCard();
          continue;
        }
        const stripped = stripSocialDecorations(raw)
          .replace(/^[-*•☑✓\[\]\s]+/, "")
          .trim();

        if (!stripped) {
          flushCard();
          continue;
        }

        // Handle labeled Key-Value lines common in exam notices/cards
        const kvSubject = stripped.match(/^(?:môn thi|mon thi|môn học|mon hoc|học phần|hoc phan|tên môn|ten mon|nội dung|noi dung|sự kiện|su kien|công việc|cong viec|việc cần làm|viec can lam|subject|course|task)\s*[:\-–]\s*(.+)$/i);
        const kvDate = stripped.match(/^(?:ngày thi|ngay thi|ngày|ngay|date)\s*[:\-–]\s*(.+)$/i);
        const kvTime = stripped.match(/^(?:giờ thi|gio thi|giờ|gio|ca thi|thời gian|thoi gian|time)\s*[:\-–]\s*(.+)$/i);
        const kvNote = stripped.match(/^(?:phòng thi|phong thi|phòng|phong|địa điểm|dia diem|hội trường|hoi truong|hình thức|hinh thuc|buổi|buoi|ghi chú|ghi chu|lưu ý|luu y|room|location|notes?)\s*[:\-–]\s*(.+)$/i);

        if (kvSubject) {
          if (activeCard && activeCard.subject) flushCard();
          const card = ensureCard();
          const isCardExam = globalIsExamContext || /môn thi|học phần/i.test(stripped);
          const { date: d1, periodHint: ph1, cleaned: c1 } = extractDateFromSegment(kvSubject[1], preferredDocYear);
          const { time: t1, rangeNote: r1, deadlineNote: dl1, cleaned: c2 } = extractTimeFromSegment(c1, ph1);
          const { cleaned: c3, notePart: n3 } = extractRoomAndNoteTokens(c2, isCardExam);
          card.subject = c3;
          if (d1) card.date = d1;
          if (t1) card.time = t1;
          if (!t1 && ph1) card.notes.push(`Buổi: ${ph1}`);
          if (r1) card.notes.push(r1);
          if (dl1) card.notes.push(dl1);
          if (n3) card.notes.push(n3);
          if (isCardExam) card.isExam = true;
          continue;
        }

        if (kvDate) {
          const card = ensureCard();
          const { date: d1, periodHint: ph1, cleaned: c1 } = extractDateFromSegment(kvDate[1], preferredDocYear);
          const { time: t1, rangeNote: r1 } = extractTimeFromSegment(c1, ph1);
          if (d1) {
            card.date = d1;
            currentSectionDate = d1;
          }
          if (t1 && !card.time) card.time = t1;
          if (!t1 && ph1) card.notes.push(`Buổi: ${ph1}`);
          if (r1) card.notes.push(r1);
          continue;
        }

        if (kvTime) {
          const card = ensureCard();
          const { date: d1, periodHint: ph1, cleaned: c1 } = extractDateFromSegment(kvTime[1], preferredDocYear);
          const { time: t1, rangeNote: r1, deadlineNote: dl1, cleaned: c2 } = extractTimeFromSegment(c1, ph1);
          const { cleaned: c3, notePart: n3 } = extractRoomAndNoteTokens(c2, true);
          if (d1 && !card.date) card.date = d1;
          if (t1) card.time = t1;
          if (r1) card.notes.push(r1);
          if (dl1) card.notes.push(dl1);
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

        // Standard line / exam table row / casual todo
        let line = stripped.replace(/^\d{1,3}[.)|\s]+(?=[A-Za-zÀ-ỹ0-9])/, "").trim();
        if (!line || isBoilerplateHeaderLine(line, ignoreFileName)) continue;

        const hasPipeCols = line.includes("|");
        const isExplicitExamKeywords = /(lịch thi|lich thi|môn thi|mon thi|thi cuối kỳ|thi giữa kỳ|phòng thi|phong thi|ca thi|tự luận|trắc nghiệm|vấn đáp|exam|midterm|final)/i.test(line);
        const isLineExam = hasPipeCols ? (globalIsExamContext || isExplicitExamKeywords) : isExplicitExamKeywords;

        const { date: lineDate, periodHint, cleaned: afterDate } = extractDateFromSegment(line, preferredDocYear);
        const { time: lineTime, rangeNote, deadlineNote, cleaned: afterTime } = extractTimeFromSegment(afterDate, periodHint);
        const { cleaned: bodyWithoutRoom, notePart: roomNote } = extractRoomAndNoteTokens(afterTime, isLineExam || hasPipeCols);
        const cleanTitle = cleanExtractedTitle(bodyWithoutRoom);

        // Pure Date / Time / Room header line sets context only if it actually carries a real date/time heading
        if (
          (lineDate || lineTime || roomNote) &&
          (!cleanTitle || /^(?:lịch|lich|công việc|cong viec|ngày|ngay|thứ\s*\d+|chủ nhật|schedule|tasks?)[:\s-]*$/i.test(cleanTitle))
        ) {
          if (lineDate) {
            currentSectionDate = lineDate;
            pendingDate = lineDate;
          }
          if (lineTime) pendingTime = lineTime;
          if (periodHint) pendingPeriodHint = periodHint;
          if (roomNote) pendingNotes.push(roomNote);
          if (rangeNote) pendingNotes.push(rangeNote);
          continue;
        }

        if (
          !cleanTitle ||
          !hasMeaningfulSubjectTitle(cleanTitle, ignoreFileName) ||
          isBoilerplateHeaderLine(cleanTitle, ignoreFileName)
        ) {
          continue;
        }

        const resolvedDate = lineDate || pendingDate || currentSectionDate;
        const resolvedTime = lineTime || pendingTime || "";
        const resolvedPeriod = periodHint || pendingPeriodHint;

        // Strictly reject lines with NO actual extracted date (never fake today's date)
        if (!resolvedDate) {
          pendingDate = null;
          pendingTime = "";
          pendingPeriodHint = "";
          pendingNotes = [];
          continue;
        }

        const notesList = [...pendingNotes];
        pendingDate = null;
        pendingTime = "";
        pendingPeriodHint = "";
        pendingNotes = [];

        if (roomNote) notesList.push(roomNote);
        if (rangeNote) notesList.push(rangeNote);
        if (deadlineNote) notesList.push(deadlineNote);
        if (!resolvedTime && resolvedPeriod) {
          notesList.push(`Buổi: ${resolvedPeriod.charAt(0).toUpperCase()}${resolvedPeriod.slice(1).toLowerCase()}`);
        }

        const isExamRow =
          isLineExam ||
          /(?:Mã HP:|Phòng:|Tự luận|Trắc nghiệm|Vấn đáp|Thực hành|Thi máy)/i.test(notesList.join(" "));
        const titlePrefix =
          isExamRow && !/^(?:thi(?=\s|$|:)|kiểm tra|làm bài)/i.test(cleanTitle)
            ? "Thi môn: "
            : "";

        const { priority, category } = inferPriorityAndCategory(`${cleanTitle} ${notesList.join(" ")}`, isExamRow);
        results.push({
          title: `${titlePrefix}${cleanTitle}`,
          date: resolvedDate,
          time: resolvedTime,
          priority,
          category,
          notes: Array.from(new Set(notesList.filter(Boolean))).join(" · ")
        });
      }

      flushCard();
      return results;
    };

    const splitDelimitedRow = (line, delimiter) => {
      if (delimiter === "\t" || delimiter === ";") {
        return line.split(delimiter).map((c) => c.trim().replace(/^"|"$/g, ""));
      }
      const cols = [];
      let cur = "";
      let inQuotes = false;
      for (let i = 0; i < line.length; i += 1) {
        const ch = line[i];
        if (ch === '"') {
          inQuotes = !inQuotes;
        } else if (ch === "," && !inQuotes) {
          cols.push(cur.trim());
          cur = "";
        } else {
          cur += ch;
        }
      }
      cols.push(cur.trim());
      return cols;
    };

    const parseStructuredTableRows = (rawRows, fallbackYMD, { strictNoDefaultToday = true, ignoreFileName = lastUploadedFileName } = {}) => {
      const rows = (rawRows || []).filter((r) => Array.isArray(r) && r.some((c) => String(c || "").trim()));
      if (!rows.length) return [];

      let headerRowIdx = -1;
      let headerNorm = [];
      for (let i = 0; i < Math.min(10, rows.length); i += 1) {
        const candidateNorm = rows[i].map((c) => normalizeTitleKey(c));
        const headerScore = candidateNorm.filter((h) =>
          /(title|ten mon|ten hoc phan|ten|cong viec|su kien|mon thi|hoc phan|ngay thi|ngay|date|gio thi|gio|time|buoi|phong thi|phong|room|ma hp|ma mon|hinh thuc)/.test(
            h
          )
        ).length;
        if (headerScore >= 2) {
          headerRowIdx = i;
          headerNorm = candidateNorm;
          break;
        }
      }

      if (headerRowIdx === -1) {
        return parseNaturalScheduleText(
          rows.map((r) => r.filter(Boolean).join(" | ")).join("\n"),
          fallbackYMD,
          { strictNoDefaultToday, ignoreFileName }
        );
      }

      let titleIdx = headerNorm.findIndex((h) => /(ten mon|ten hoc phan|mon thi|hoc phan|title|ten|cong viec|su kien|task|subject|summary)/.test(h));
      const codeIdx = headerNorm.findIndex((h) => /(ma hp|ma mon|course code|code)/.test(h));
      const dateIdx = headerNorm.findIndex((h) => /(ngay thi|date|ngay|day)/.test(h));
      const timeIdx = headerNorm.findIndex((h) => /(gio thi|time|gio|bat dau)/.test(h));
      const sessionIdx = headerNorm.findIndex((h) => /^(buoi|buoi thi|ca|ca thi)$/.test(h));
      const roomIdx = headerNorm.findIndex((h) => /(phong thi|phong|room|dia diem|hoi truong|location)/.test(h));
      const formIdx = headerNorm.findIndex((h) => /(hinh thuc|format)/.test(h));
      const prioIdx = headerNorm.findIndex((h) => /(priority|uu tien)/.test(h));
      const catIdx = headerNorm.findIndex((h) => /(category|danh muc|loai)/.test(h));
      const noteIdx = headerNorm.findIndex((h) => /(note|ghi chu|description)/.test(h));
      if (titleIdx === -1) titleIdx = 0;

      const isExamSheet = headerNorm.some((h) => /(mon thi|ngay thi|gio thi|phong thi|ma hp|hoc phan|ten mon)/.test(h));
      const results = [];

      for (let r = headerRowIdx + 1; r < rows.length; r += 1) {
        const row = rows[r].map((c) => String(c || "").trim());
        const rawJoined = row.filter(Boolean).join(" | ").trim();
        if (!rawJoined || isBoilerplateHeaderLine(rawJoined, ignoreFileName)) continue;

        let title = (row[titleIdx] || "").trim();
        const dateCell = dateIdx >= 0 ? row[dateIdx] || "" : rawJoined;
        const timeCell = timeIdx >= 0 ? row[timeIdx] || "" : rawJoined;
        const sessionCell = sessionIdx >= 0 ? row[sessionIdx] || "" : "";
        const { date, periodHint } = extractDateFromSegment(dateCell);
        const { time, rangeNote } = extractTimeFromSegment(timeCell, sessionCell || periodHint);
        const cleanTitle = cleanExtractedTitle(title);

        if (
          !cleanTitle ||
          !hasMeaningfulSubjectTitle(cleanTitle, ignoreFileName) ||
          isBoilerplateHeaderLine(cleanTitle, ignoreFileName) ||
          !date
        ) {
          continue;
        }

        const extraNotes = [];
        if (codeIdx >= 0 && row[codeIdx]) extraNotes.push(`Mã HP: ${row[codeIdx].toUpperCase()}`);
        if (sessionCell) extraNotes.push(`Buổi: ${sessionCell}`);
        if (roomIdx >= 0 && row[roomIdx]) extraNotes.push(`Phòng: ${row[roomIdx]}`);
        if (formIdx >= 0 && row[formIdx]) extraNotes.push(row[formIdx]);
        if (noteIdx >= 0 && row[noteIdx]) extraNotes.push(row[noteIdx]);
        if (rangeNote) extraNotes.push(rangeNote);

        const inferred = inferPriorityAndCategory(`${cleanTitle} ${extraNotes.join(" ")}`, isExamSheet);
        let priority = inferred.priority;
        let category = inferred.category;
        if (prioIdx >= 0 && row[prioIdx]) {
          const pv = normalizeTitleKey(row[prioIdx]);
          if (/high|cao|khan|gap/.test(pv)) priority = "high";
          else if (/low|thap/.test(pv)) priority = "low";
          else if (/medium|trung binh/.test(pv)) priority = "medium";
        }
        if (catIdx >= 0 && row[catIdx]) {
          category = inferPriorityAndCategory(row[catIdx]).category;
        }

        const prefix =
          isExamSheet && !/^(?:thi(?=\s|$|:)|kiểm tra|làm bài)/i.test(cleanTitle)
            ? "Thi môn: "
            : "";

        results.push({
          title: `${prefix}${cleanTitle}`,
          date,
          time: time || "",
          priority,
          category,
          notes: Array.from(new Set(extraNotes.filter(Boolean))).join(" · ")
        });
      }
      return results;
    };

    const parseStructuredCSV = (rawText, ext, fallbackYMD, opts = {}) => {
      const lines = String(rawText || "")
        .replace(/^\uFEFF/, "")
        .split(/\r?\n/)
        .map((l) => l.trim())
        .filter(Boolean);
      if (!lines.length) return [];

      const delimiter = ext === "tsv" || lines[0].includes("\t") ? "\t" : lines[0].includes(";") ? ";" : ",";
      const rows = lines.map((line) => splitDelimitedRow(line, delimiter));
      return parseStructuredTableRows(rows, fallbackYMD, { strictNoDefaultToday: opts.strictNoDefaultToday !== false });
    };

    const parseIcsDateTime = (rawVal) => {
      const clean = String(rawVal || "").trim();
      const m = clean.match(/^(\d{4})(\d{2})(\d{2})(?:T(\d{2})(\d{2})(?:\d{2})?(Z)?)?/i);
      if (!m) return { date: null, time: "" };
      const y = Number(m[1]);
      const mo = Number(m[2]);
      const d = Number(m[3]);
      if (m[6] && m[6].toUpperCase() === "Z" && m[4] !== undefined && m[5] !== undefined) {
        const dt = new Date(Date.UTC(y, mo - 1, d, Number(m[4]), Number(m[5]), 0));
        if (Number.isNaN(dt.getTime())) return { date: null, time: "" };
        return {
          date: formatDateYMD(dt),
          time: `${String(dt.getHours()).padStart(2, "0")}:${String(dt.getMinutes()).padStart(2, "0")}`
        };
      }
      const valid = makeValidYMD(y, mo, d);
      if (!valid) return { date: null, time: "" };
      const timeStr = m[4] && m[5] ? `${m[4]}:${m[5]}` : "";
      return { date: valid, time: timeStr };
    };

    const parseICS = (rawText) => {
      const unfolded = String(rawText || "").replace(/\r?\n[ \t]/g, "");
      const blocks = unfolded.split(/BEGIN:VEVENT/i).slice(1);
      const results = [];
      blocks.forEach((blk) => {
        const chunk = blk.split(/END:VEVENT/i)[0] || "";
        const getField = (name) => {
          const m = chunk.match(new RegExp(`^${name}(?:;[^:]*)?:(.+)$`, "im"));
          return m
            ? m[1]
                .replace(/\\n/gi, " ")
                .replace(/\\,/g, ",")
                .replace(/\\;/g, ";")
                .replace(/\\\\/g, "\\")
                .trim()
                .normalize("NFC")
            : "";
        };
        const title = getField("SUMMARY");
        const dtStart = getField("DTSTART");
        const dtEnd = getField("DTEND");
        const loc = getField("LOCATION");
        const desc = getField("DESCRIPTION");
        if (!title) return;

        const startParsed = parseIcsDateTime(dtStart);
        if (!startParsed.date) return;
        const endParsed = parseIcsDateTime(dtEnd);
        const rangeNote =
          startParsed.time && endParsed.time && startParsed.date === endParsed.date
            ? `${startParsed.time} - ${endParsed.time}`
            : "";
        const { priority, category } = inferPriorityAndCategory(`${title} ${desc}`);
        results.push({
          title,
          date: startParsed.date,
          time: startParsed.time,
          priority,
          category,
          notes: [loc, rangeNote, desc].filter(Boolean).join(" · ")
        });
      });
      return results;
    };

    const parseStructuredJSON = (rawText, fallbackYMD) => {
      const parsed = JSON.parse(rawText);
      const list = Array.isArray(parsed)
        ? parsed
        : Array.isArray(parsed?.tasks)
          ? parsed.tasks
          : Array.isArray(parsed?.events)
            ? parsed.events
            : Array.isArray(parsed?.items)
              ? parsed.items
              : [];
      const results = [];
      list.forEach((item) => {
        if (!item || typeof item !== "object") return;
        const title = String(item.title || item.name || item.summary || item.subject || "").trim();
        if (!title) return;
        const rawDate = String(item.date || item.day || item.startDate || "").trim();
        const extractedDate = /^\d{4}-\d{2}-\d{2}$/.test(rawDate)
          ? rawDate
          : extractDateFromSegment(rawDate).date || fallbackYMD || getTodayYMD();
        const rawTime = String(item.time || item.startTime || "").trim();
        const timeStr = /^\d{2}:\d{2}$/.test(rawTime) ? rawTime : extractTimeFromSegment(rawTime).time || "";
        const inferred = inferPriorityAndCategory(`${title} ${item.notes || ""}`);
        results.push({
          title,
          date: extractedDate,
          time: timeStr,
          priority: ["high", "medium", "low"].includes(item.priority) ? item.priority : inferred.priority,
          category: ["study", "project", "english", "work", "personal"].includes(item.category)
            ? item.category
            : inferred.category,
          notes: String(item.notes || item.description || item.location || "").trim()
        });
      });
      return results;
    };

    const fillFormFromDetectedItem = (item, showFeedback = true) => {
      if (!item) return;
      titleInput.value = item.title || "";
      dateInput.value = item.date || getTodayYMD();
      timeInput.value = item.time || "";
      prioritySelect.value = item.priority || "medium";
      categorySelect.value = item.category || "personal";
      horizonSelect.value = inferHorizonFromDate(dateInput.value);
      notesInput.value = item.notes || "";
      updateFormDateTimeHints();
      if (showFeedback) {
        setFeedback(t("import.filledOneMsg"));
      }
    };

    const getMatchIdentity = (title, notes = "") => {
      const strippedCore = String(title || "")
        .replace(/^(?:thi\s*môn|thi\s*mon|exam)\s*:\s*/i, "")
        .trim();
      const coreTitle = normalizeTitleKey(strippedCore);
      const combined = `${title || ""} ${notes || ""}`;
      const codeLabeled = combined.match(/Mã\s*HP\s*:\s*([A-Za-z0-9._-]{3,16})/i);
      const codeToken = codeLabeled
        ? codeLabeled[1].toUpperCase()
        : (combined.match(/\b([A-Z]{2,6}[-]?\d{2,5}[A-Z]?)\b/) || [])[1]?.toUpperCase() || "";
      const roomMatch = String(notes || "").match(/(?:phòng(?:\s*thi|\s*học)?|p\.|room)\s*[:.]?\s*([A-Za-zÀ-ỹ0-9.\-/_]+(?:\s+[A-Za-zÀ-ỹ0-9.\-/_]+){0,2})/i);
      const roomKey = roomMatch ? normalizeTitleKey(roomMatch[1]) : "";
      return { coreTitle, courseCode: codeToken, roomKey };
    };

    const findMatchingExistingTask = (title, notes = "") => {
      const { coreTitle, courseCode } = getMatchIdentity(title, notes);
      if (!coreTitle && !courseCode) return null;

      return tasks.find((x) => {
        const existingId = getMatchIdentity(x.title, x.notes);
        if (coreTitle && existingId.coreTitle && existingId.coreTitle === coreTitle) {
          return true;
        }
        if (
          courseCode &&
          existingId.courseCode &&
          courseCode === existingId.courseCode &&
          (!coreTitle || !existingId.coreTitle || existingId.coreTitle.includes(coreTitle) || coreTitle.includes(existingId.coreTitle))
        ) {
          return true;
        }
        return false;
      }) || null;
    };

    const normalizeTimeInputTo24h = (str) => {
      const { time } = extractTimeFromSegment(String(str || "").trim());
      if (time) return time;
      const simple = String(str || "").trim().match(/^(\d{1,2}):(\d{2})$/);
      if (simple) {
        const hh = Number(simple[1]);
        const mm = Number(simple[2]);
        if (hh >= 0 && hh <= 23 && mm >= 0 && mm <= 59) {
          return `${String(hh).padStart(2, "0")}:${String(mm).padStart(2, "0")}`;
        }
      }
      return "";
    };

    const renderImportPreview = (sourceLabel, exactDupSkipped = 0) => {
      if (!smartImportPreview || !smartImportItemsEl || !smartImportSummary) return;
      const updateCount = stagedImportItems.filter((x) => x.matchedId).length;
      const addCount = stagedImportItems.length - updateCount;
      if (currentLang === "en") {
        smartImportSummary.textContent =
          `Detected ${stagedImportItems.length} task(s) from "${sourceLabel}" (${addCount} new · ${updateCount} update` +
          (exactDupSkipped ? ` · ${exactDupSkipped} exact dup skipped)` : ")");
      } else {
        smartImportSummary.textContent =
          `Nhận diện ${stagedImportItems.length} việc từ "${sourceLabel}" (${addCount} mới · ${updateCount} cập nhật` +
          (exactDupSkipped ? ` · bỏ qua ${exactDupSkipped} trùng)` : ")");
      }

      smartImportItemsEl.innerHTML = "";
      stagedImportItems.forEach((item, idx) => {
        const row = document.createElement("div");
        row.className = "import-item-row";

        const top = document.createElement("div");
        top.className = "import-item-top";

        const cb = document.createElement("input");
        cb.type = "checkbox";
        cb.className = "import-item-check";
        cb.checked = item.selected !== false;
        cb.setAttribute("aria-label", item.title || "Chọn mục");
        cb.addEventListener("change", () => {
          item.selected = cb.checked;
        });

        const titleInp = document.createElement("input");
        titleInp.type = "text";
        titleInp.className = "import-item-title-input";
        titleInp.value = item.title;
        titleInp.addEventListener("input", () => {
          item.title = titleInp.value;
        });

        const modeBadge = document.createElement("span");
        modeBadge.className = `import-mode-badge ${item.matchedId ? "is-update" : ""}`;
        modeBadge.textContent = item.matchedId ? t("import.modeUpdate") : t("import.modeAdd");

        top.appendChild(cb);
        top.appendChild(titleInp);
        top.appendChild(modeBadge);

        const meta = document.createElement("div");
        meta.className = "import-item-meta";

        const dmyInp = document.createElement("input");
        dmyInp.type = "text";
        dmyInp.className = "import-item-dmy-input";
        dmyInp.value = formatYMDToDMY(item.date);
        dmyInp.placeholder = "dd/mm/yyyy";
        dmyInp.title = "Định dạng DD/MM/YYYY";
        dmyInp.setAttribute("aria-label", "Ngày DD/MM/YYYY");

        const hmInp = document.createElement("input");
        hmInp.type = "text";
        hmInp.className = "import-item-hm-input";
        hmInp.value = item.time || "";
        hmInp.placeholder = "HH:mm";
        hmInp.title = "Giờ 24h (HH:mm)";
        hmInp.setAttribute("aria-label", "Giờ 24h");

        const periodPill = document.createElement("span");
        periodPill.className = "import-item-period-pill";
        const refreshPeriodPill = () => {
          const label = formatTimePeriodLabel(item.time);
          periodPill.textContent = label || (currentLang === "en" ? "No hour" : "Không ghi giờ");
        };
        refreshPeriodPill();

        dmyInp.addEventListener("change", () => {
          const parsedYmd = parseStrictDMYInput(dmyInp.value);
          if (parsedYmd) {
            item.date = parsedYmd;
            dmyInp.value = formatYMDToDMY(parsedYmd);
          } else {
            dmyInp.value = formatYMDToDMY(item.date);
          }
        });

        hmInp.addEventListener("change", () => {
          const cleanTime = normalizeTimeInputTo24h(hmInp.value);
          item.time = cleanTime;
          hmInp.value = cleanTime;
          refreshPeriodPill();
        });

        const fillBtn = document.createElement("button");
        fillBtn.type = "button";
        fillBtn.className = "import-fill-one-btn";
        fillBtn.textContent = t("import.fillOne");
        fillBtn.addEventListener("click", () => {
          editingId = item.matchedId || null;
          fillFormFromDetectedItem(stagedImportItems[idx], true);
          titleInput.focus();
        });

        meta.appendChild(dmyInp);
        meta.appendChild(hmInp);
        meta.appendChild(periodPill);
        meta.appendChild(fillBtn);

        row.appendChild(top);
        row.appendChild(meta);

        if (item.notes || item.updateDiff) {
          const noteInput = document.createElement("input");
          noteInput.type = "text";
          noteInput.className = "import-item-note-input";
          noteInput.value = item.notes || "";
          noteInput.placeholder = currentLang === "en" ? "Room, format, notes..." : "Phòng thi, buổi, ghi chú...";
          noteInput.addEventListener("input", () => {
            item.notes = noteInput.value;
          });
          row.appendChild(noteInput);

          if (item.updateDiff) {
            const diffEl = document.createElement("small");
            diffEl.className = "import-item-diff-note";
            diffEl.textContent = item.updateDiff;
            row.appendChild(diffEl);
          }
        }

        smartImportItemsEl.appendChild(row);
      });

      smartImportPreview.hidden = false;
    };

    const processSchedulePayload = (detected, sourceLabel) => {
      const seen = new Set();
      const cleaned = [];
      let exactDupCount = 0;

      (detected || []).forEach((rawItem) => {
        const title = String(rawItem?.title || "").trim();
        const cleanDate = String(rawItem?.date || "").trim();
        const timeStr = String(rawItem?.time || "").trim();
        const notesStr = String(rawItem?.notes || "").trim();

        // Reject missing valid title, filename noise, or missing real YYYY-MM-DD date
        if (
          !title ||
          !hasMeaningfulSubjectTitle(title, lastUploadedFileName) ||
          isBoilerplateHeaderLine(title, lastUploadedFileName) ||
          !/^\d{4}-\d{2}-\d{2}$/.test(cleanDate)
        ) {
          return;
        }

        const identity = getMatchIdentity(title, notesStr);
        const batchKey = `${cleanDate}|${timeStr}|${identity.coreTitle}`;
        if (seen.has(batchKey)) {
          exactDupCount += 1;
          return;
        }
        seen.add(batchKey);

        const existingMatch = findMatchingExistingTask(title, notesStr);
        if (existingMatch) {
          const exNotesNorm = normalizeTitleKey(existingMatch.notes || "");
          const newNotesNorm = normalizeTitleKey(notesStr);
          const sameDate = existingMatch.date === cleanDate;
          const sameTime = (existingMatch.time || "") === timeStr;
          const sameNotes = exNotesNorm === newNotesNorm || (!newNotesNorm && Boolean(exNotesNorm));

          // Exact duplicate -> skip completely!
          if (sameDate && sameTime && sameNotes) {
            exactDupCount += 1;
            return;
          }

          const diffParts = [];
          if (!sameDate) diffParts.push(`${formatYMDToDMY(existingMatch.date)} → ${formatYMDToDMY(cleanDate)}`);
          if (!sameTime) diffParts.push(`${existingMatch.time || "--:--"} → ${timeStr || "--:--"}`);
          if (!sameNotes && notesStr) diffParts.push(`Ghi chú mới: ${notesStr}`);

          cleaned.push({
            title,
            date: cleanDate,
            time: timeStr,
            priority: rawItem.priority || existingMatch.priority || "medium",
            category: rawItem.category || existingMatch.category || "personal",
            notes: notesStr || existingMatch.notes || "",
            matchedId: existingMatch.id,
            updateDiff: diffParts.length ? `Cập nhật từ bản cũ (${diffParts.join(" · ")})` : "",
            selected: true
          });
          return;
        }

        cleaned.push({
          title,
          date: cleanDate,
          time: timeStr,
          priority: rawItem.priority || "medium",
          category: rawItem.category || "personal",
          notes: notesStr,
          matchedId: null,
          updateDiff: "",
          selected: true
        });
      });

      stagedImportItems = cleaned;
      if (!stagedImportItems.length) {
        if (smartImportPreview) smartImportPreview.hidden = true;
        if (exactDupCount > 0) {
          setImportStatus(t("import.allDupSkipped").replace("{dup}", String(exactDupCount)), false);
          return;
        }
        if (importOcrRawWrap && importOcrRawText && importOcrRawText.value.trim()) {
          importOcrRawWrap.open = true;
        }
        setImportStatus(t("import.emptyErr"), true);
        return;
      }

      setImportStatus("");
      renderImportPreview(sourceLabel || "Tệp", exactDupCount);

      // Automatically pre-fill form with the first item
      if (!editingId) {
        fillFormFromDetectedItem(stagedImportItems[0], stagedImportItems.length === 1);
      }
    };

    const handleImportedFile = async (file) => {
      if (!file) return;
      const name = file.name || "Tệp";
      lastUploadedFileName = name;
      const ext = name.includes(".") ? name.split(".").pop().toLowerCase() : "";
      const isImage = (file.type && file.type.startsWith("image/")) || /^(png|jpg|jpeg|webp|bmp|gif)$/.test(ext);
      const fallback = dateInput.value || selectedDateStr || getTodayYMD();

      const showRawExtractedBox = (rawText, metaInfo, thumbUrl = "") => {
        if (importImageThumbBox) {
          importImageThumbBox.hidden = false;
        }
        if (importImageThumb) {
          if (isImage && thumbUrl) {
            importImageThumb.src = thumbUrl;
            importImageThumb.hidden = false;
          } else {
            importImageThumb.removeAttribute("src");
            importImageThumb.hidden = true;
          }
        }
        if (importImageInfo) {
          importImageInfo.textContent = metaInfo;
        }
        if (importOcrRawText) {
          importOcrRawText.value = rawText || "";
        }
        if (importOcrRawWrap) {
          importOcrRawWrap.open = true;
        }
      };

      try {
        let detected = [];
        let rawExtracted = "";

        if (ext === "ics") {
          rawExtracted = await readFileAsUtf8(file);
          showRawExtractedBox(rawExtracted, `${name} · ICS (${rawExtracted.length.toLocaleString()} ký tự)`);
          detected = parseICS(rawExtracted);
        } else if (ext === "json") {
          rawExtracted = await readFileAsUtf8(file);
          showRawExtractedBox(rawExtracted, `${name} · JSON (${rawExtracted.length.toLocaleString()} ký tự)`);
          detected = parseStructuredJSON(rawExtracted, fallback);
        } else {
          const extracted = await extractTextFromSourceFile(file, {
            ocrLangs: ["vie", "eng"],
            onProgress: (msg, pct) => setOcrProgress(true, msg, pct)
          });

          rawExtracted = String(extracted.text || "").normalize("NFC");
          const metaLabel = extracted.isImage
            ? `${name || "Ảnh dán"} (${extracted.natW}×${extracted.natH}px · ${rawExtracted.length.toLocaleString()} ký tự)`
            : `${name} · ${ext ? ext.toUpperCase() : "TXT"} (${rawExtracted.length.toLocaleString()} ký tự)`;
          showRawExtractedBox(rawExtracted, metaLabel, extracted.thumbDataUrl || "");

          if (extracted.isPdf && !rawExtracted.trim()) {
            setImportStatus(t("import.pdfScannedErr"), true);
            return;
          }

          if (extracted.isSpreadsheet && Array.isArray(extracted.rows)) {
            detected = parseStructuredTableRows(extracted.rows, fallback, {
              strictNoDefaultToday: true,
              ignoreFileName: name
            });
          } else {
            detected = parseNaturalScheduleText(rawExtracted, fallback, {
              strictNoDefaultToday: true,
              ignoreFileName: name
            });
          }
        }

        processSchedulePayload(detected, name || (isImage ? "Ảnh chụp" : "Tệp"));
      } catch (err) {
        console.error("[SmartImport]", err);
        if (err && err.isOcrLoadError) {
          const detail = err.message || "OCR error";
          setImportStatus(t("import.ocrOfflineErr").replace("{detail}", detail), true);
        } else if (isImage) {
          const detail = (err && err.message) ? err.message : "";
          setImportStatus(detail ? `Lỗi nhận diện ảnh: ${detail}` : t("import.emptyErr"), true);
        } else {
          const detail = (err && err.message) ? err.message : "";
          setImportStatus(detail ? `Không đọc được tệp (${detail})` : t("import.emptyErr"), true);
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
        const detected = parseNaturalScheduleText(raw, fallback, {
          strictNoDefaultToday: true,
          ignoreFileName: lastUploadedFileName
        });
        processSchedulePayload(detected, currentLang === "en" ? "Edited raw text" : "Chữ đã sửa từ ảnh / tệp");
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
        lastUploadedFileName = "";
        const raw = taskPasteRaw.value.trim();
        const fallback = dateInput.value || selectedDateStr || getTodayYMD();
        const detected = parseNaturalScheduleText(raw, fallback, { strictNoDefaultToday: true, ignoreFileName: "" });
        processSchedulePayload(detected, currentLang === "en" ? "Pasted text" : "Văn bản dán");
      });
    }

    if (smartImportClearBtn) {
      smartImportClearBtn.addEventListener("click", () => {
        stagedImportItems = [];
        lastUploadedFileName = "";
        if (smartImportPreview) smartImportPreview.hidden = true;
        if (importImageThumbBox) importImageThumbBox.hidden = true;
        setImportStatus("");
      });
    }

    if (smartImportApplyBtn) {
      smartImportApplyBtn.addEventListener("click", () => {
        const chosen = stagedImportItems.filter(
          (item) => item.selected !== false && hasMeaningfulSubjectTitle(item.title, lastUploadedFileName) && /^\d{4}-\d{2}-\d{2}$/.test(item.date || "")
        );
        if (!chosen.length) {
          setImportStatus(t("import.emptyErr"), true);
          return;
        }

        let addedCount = 0;
        let updatedCount = 0;
        chosen.forEach((item, idx) => {
          const cleanDate = item.date;
          const payload = {
            title: item.title.trim(),
            date: cleanDate,
            time: item.time || "",
            priority: item.priority || "medium",
            category: item.category || "personal",
            horizon: inferHorizonFromDate(cleanDate),
            notes: item.notes || ""
          };

          const existingMatch = item.matchedId
            ? tasks.find((x) => x.id === item.matchedId)
            : findMatchingExistingTask(payload.title, payload.notes);

          if (existingMatch) {
            const updTs = Date.now();
            tasks = tasks.map((x) => (x.id === existingMatch.id ? { ...x, ...payload, updatedAt: updTs } : x));
            updatedCount += 1;
          } else {
            const addTs = Date.now() + idx;
            tasks.unshift({
              id: `imp-${Date.now()}-${idx}-${Math.random().toString(36).slice(2, 6)}`,
              ...payload,
              done: false,
              createdAt: addTs,
              updatedAt: addTs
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
        const nowTs = Date.now();
        tasks.unshift({
          id: `task-${nowTs}-${Math.random().toString(36).slice(2, 7)}`,
          title: val,
          horizon: "this-week",
          priority: "high",
          date: todayYMD,
          time: todayQuickTime ? todayQuickTime.value : "",
          category: "personal",
          notes: "",
          done: false,
          createdAt: nowTs,
          updatedAt: nowTs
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

      const nowTs = Date.now();
      if (editingId) {
        tasks = tasks.map((item) => (item.id === editingId ? { ...item, ...payload, updatedAt: nowTs } : item));
        setFeedback(t("planner.updatedMsg"));
      } else {
        tasks.unshift({
          id: `task-${nowTs}-${Math.random().toString(36).slice(2, 7)}`,
          ...payload,
          done: false,
          createdAt: nowTs,
          updatedAt: nowTs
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
          workspaceSync.setFocusUpdatedAt(Date.now());
          workspaceSync.schedulePush("focus");
        }
      });
    }

    if (clearDoneBtn) {
      clearDoneBtn.addEventListener("click", () => {
        const doneIds = tasks.filter((item) => item.done).map((item) => item.id);
        workspaceSync.markTasksDeleted(doneIds);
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
          const text = await readFileAsUtf8(file);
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
              createdAt: Number(item.createdAt || Date.now()),
              updatedAt: Number(item.updatedAt || Date.now())
            }));
          const newIdSet = new Set(valid.map((x) => x.id));
          workspaceSync.markTasksDeleted(tasks.filter((x) => !newIdSet.has(x.id)).map((x) => x.id));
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
    updateFormDateTimeHints();
    if (dateInput) dateInput.addEventListener("input", updateFormDateTimeHints);
    if (dateInput) dateInput.addEventListener("change", updateFormDateTimeHints);
    if (timeInput) timeInput.addEventListener("input", updateFormDateTimeHints);
    if (timeInput) timeInput.addEventListener("change", updateFormDateTimeHints);
    renderAll();

    workspaceSync.onPlannerUpdate(({ tasks: nextTasks, focusGoal, hasFocus }) => {
      tasks = Array.isArray(nextTasks) ? nextTasks : [];
      if (hasFocus && focusTextEl && focusGoal) {
        focusTextEl.textContent = focusGoal;
      }
      renderAll();
      const todayModalEl = document.getElementById("today-modal");
      if (todayModalEl && !todayModalEl.hidden) {
        renderTodayModal();
      }
    });

    onLanguageChangedCallbacks.push(() => {
      if (formHeading) {
        formHeading.textContent = editingId ? t("planner.editFormTitle") : t("planner.formTitle");
      }
      if (submitBtn) {
        submitBtn.textContent = editingId ? t("planner.updateBtn") : t("planner.addBtn");
      }
      updateFormDateTimeHints();
      renderAll();
    });
  }

  /* =========================================================
     PERSONAL CASH FLOW & EXPENSE TRACKER
  ========================================================= */
  function initCashFlowManager() {
    const form = document.getElementById("cashflow-form");
    const typeButtons = Array.from(document.querySelectorAll(".cf-type-btn"));
    const amountLabel = document.getElementById("cf-amount-label");
    const amountInput = document.getElementById("cf-amount");
    const amountPreview = document.getElementById("cf-amount-preview");
    const titleLabel = document.getElementById("cf-title-label");
    const titleInput = document.getElementById("cf-title");
    const dateLabel = document.getElementById("cf-date-label");
    const dateInput = document.getElementById("cf-date");
    const categorySelect = document.getElementById("cf-category");
    const methodSelect = document.getElementById("cf-method");
    const noteInput = document.getElementById("cf-note");
    const submitBtn = document.getElementById("cf-submit-btn");
    const cancelEditBtn = document.getElementById("cf-cancel-edit");
    const formHeading = document.getElementById("cf-form-heading");
    const feedback = document.getElementById("cf-feedback");

    const kpiIncomeTotal = document.getElementById("cf-income-total");
    const kpiIncomeCount = document.getElementById("cf-income-count");
    const kpiAllTotal = document.getElementById("cf-all-total");
    const kpiAllCount = document.getElementById("cf-all-count");
    const kpiNetCard = document.getElementById("cf-net-card");
    const kpiNetTotal = document.getElementById("cf-net-total");
    const kpiNetCount = document.getElementById("cf-net-count");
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

    const INCOME_CATEGORIES = [
      ["salary", "cf.catSalary"],
      ["freelance", "cf.catFreelance"],
      ["bonus", "cf.catBonus"],
      ["family", "cf.catFamily"],
      ["refund", "cf.catRefund"],
      ["other_in", "cf.catOtherIn"]
    ];
    const EXPENSE_CATEGORIES = [
      ["food", "cf.catFood"],
      ["transport", "cf.catTransport"],
      ["study", "cf.catStudy"],
      ["shopping", "cf.catShopping"],
      ["bills", "cf.catBills"],
      ["health", "cf.catHealth"],
      ["fun", "cf.catFun"],
      ["other", "cf.catOther"]
    ];
    const INCOME_CHIPS = [
      [200000, "200.000₫"],
      [500000, "500.000₫"],
      [1000000, "1tr₫"],
      [2000000, "2tr₫"],
      [5000000, "5tr₫"]
    ];
    const EXPENSE_CHIPS = [
      [20000, "20.000₫"],
      [50000, "50.000₫"],
      [100000, "100.000₫"],
      [200000, "200.000₫"],
      [500000, "500.000₫"]
    ];

    let expenses = [];
    let monthlyBudget = 0;
    let activeFilter = "all";
    let flowType = "expense";
    let editingId = null;

    const getEntryType = (item) => (item && item.type === "income" ? "income" : "expense");

    const loadCashflow = () => {
      try {
        const raw = localStorage.getItem(CASHFLOW_STORAGE_KEY);
        const parsed = raw ? JSON.parse(raw) : [];
        expenses = Array.isArray(parsed)
          ? parsed.map((x) => ({ ...x, type: getEntryType(x) }))
          : [];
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

    const saveCashflow = ({ skipSync = false } = {}) => {
      try {
        localStorage.setItem(CASHFLOW_STORAGE_KEY, JSON.stringify(expenses));
      } catch {
        // Ignore storage error
      }
      if (!skipSync) workspaceSync.schedulePush("expenses");
    };

    const saveBudget = ({ skipSync = false } = {}) => {
      try {
        localStorage.setItem(CASHFLOW_BUDGET_KEY, String(monthlyBudget));
      } catch {
        // Ignore storage error
      }
      if (!skipSync) workspaceSync.schedulePush("budget");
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
        salary: t("cf.catSalary"),
        freelance: t("cf.catFreelance"),
        bonus: t("cf.catBonus"),
        family: t("cf.catFamily"),
        refund: t("cf.catRefund"),
        other_in: t("cf.catOtherIn"),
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
      const val = parseMoneyInput(amountInput.value);
      amountPreview.textContent = val > 0 ? `${flowType === "income" ? "+" : "−"}${formatMoney(val)}` : formatMoney(0);
      amountPreview.classList.toggle("is-income", flowType === "income");
    };

    const applyFlowMode = (nextType = "expense", { preserveCategory = false } = {}) => {
      flowType = nextType === "income" ? "income" : "expense";
      const isIncome = flowType === "income";

      typeButtons.forEach((btn) => {
        const active = (btn.dataset.cfType || "expense") === flowType;
        btn.classList.toggle("active", active);
        btn.setAttribute("aria-pressed", String(active));
      });

      if (formHeading) {
        formHeading.textContent = editingId
          ? t(isIncome ? "cf.editFormTitleIncome" : "cf.editFormTitle")
          : t(isIncome ? "cf.formTitleIncome" : "cf.formTitle");
      }
      if (amountLabel) amountLabel.textContent = t(isIncome ? "cf.labelAmountIncome" : "cf.labelAmount");
      if (titleLabel) titleLabel.textContent = t(isIncome ? "cf.labelTitleIncome" : "cf.labelTitle");
      if (dateLabel) dateLabel.textContent = t(isIncome ? "cf.labelDateIncome" : "cf.labelDate");
      if (amountInput) amountInput.placeholder = t(isIncome ? "cf.amountPlaceholderIncome" : "cf.amountPlaceholder");
      if (titleInput) titleInput.placeholder = t(isIncome ? "cf.titlePlaceholderIncome" : "cf.titlePlaceholder");
      if (submitBtn) {
        submitBtn.classList.toggle("is-income-submit", isIncome);
        submitBtn.textContent = editingId
          ? t(isIncome ? "cf.updateBtnIncome" : "cf.updateBtn")
          : t(isIncome ? "cf.addBtnIncome" : "cf.addBtn");
      }

      if (categorySelect) {
        const prevCat = categorySelect.value;
        const list = isIncome ? INCOME_CATEGORIES : EXPENSE_CATEGORIES;
        categorySelect.innerHTML = "";
        list.forEach(([val, key]) => {
          const opt = document.createElement("option");
          opt.value = val;
          opt.textContent = t(key);
          categorySelect.appendChild(opt);
        });
        if (preserveCategory && list.some(([val]) => val === prevCat)) {
          categorySelect.value = prevCat;
        }
      }

      const chipPresets = isIncome ? INCOME_CHIPS : EXPENSE_CHIPS;
      quickChips.forEach((chip, idx) => {
        const preset = chipPresets[idx];
        if (!preset) return;
        chip.dataset.cfAmount = String(preset[0]);
        chip.textContent = preset[1];
        chip.classList.remove("active");
      });

      updateAmountPreview();
    };

    const setFeedback = (msg, isError = false) => {
      if (!feedback) return;
      feedback.textContent = msg;
      feedback.classList.remove("is-success", "is-error");
      if (msg) feedback.classList.add(isError ? "is-error" : "is-success");
    };

    const resetFormMode = (preserveDate = true) => {
      const keepType = flowType;
      editingId = null;
      const keepDate = preserveDate && dateInput.value ? dateInput.value : formatDateYMD(new Date());
      form.reset();
      dateInput.value = keepDate;
      applyFlowMode(keepType, { preserveCategory: false });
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

      const incomeItems = expenses.filter((x) => getEntryType(x) === "income");
      const expenseItems = expenses.filter((x) => getEntryType(x) === "expense");

      const monthIncomeItems = incomeItems.filter((x) => x.date && x.date.startsWith(thisYM));
      const todayExpItems = expenseItems.filter((x) => x.date === todayYMD);
      const monthExpItems = expenseItems.filter((x) => x.date && x.date.startsWith(thisYM));

      const totalIncome = incomeItems.reduce((acc, x) => acc + (Number(x.amount) || 0), 0);
      const monthIncome = monthIncomeItems.reduce((acc, x) => acc + (Number(x.amount) || 0), 0);

      const totalExpense = expenseItems.reduce((acc, x) => acc + (Number(x.amount) || 0), 0);
      const todayExpense = todayExpItems.reduce((acc, x) => acc + (Number(x.amount) || 0), 0);
      const monthExpense = monthExpItems.reduce((acc, x) => acc + (Number(x.amount) || 0), 0);

      const netBalance = totalIncome - totalExpense;

      if (kpiIncomeTotal) kpiIncomeTotal.textContent = `+${formatMoney(totalIncome)}`;
      if (kpiIncomeCount) {
        kpiIncomeCount.textContent =
          currentLang === "en"
            ? `This month +${formatMoney(monthIncome)} · ${incomeItems.length} in`
            : `Tháng này +${formatMoney(monthIncome)} · ${incomeItems.length} khoản thu`;
      }

      if (kpiAllTotal) kpiAllTotal.textContent = totalExpense > 0 ? `−${formatMoney(totalExpense)}` : formatMoney(0);
      if (kpiAllCount) {
        kpiAllCount.textContent =
          currentLang === "en"
            ? `Today ${formatMoney(todayExpense)} · Month ${formatMoney(monthExpense)}`
            : `Hôm nay ${formatMoney(todayExpense)} · Tháng này ${formatMoney(monthExpense)}`;
      }

      if (kpiNetCard) kpiNetCard.classList.toggle("is-over", netBalance < 0);
      if (kpiNetTotal) {
        kpiNetTotal.textContent =
          netBalance < 0 ? `−${formatMoney(Math.abs(netBalance))}` : netBalance > 0 ? `+${formatMoney(netBalance)}` : formatMoney(0);
      }
      if (kpiNetCount) {
        kpiNetCount.textContent =
          currentLang === "en"
            ? `${expenses.length} total (${incomeItems.length} in · ${expenseItems.length} out)`
            : `${expenses.length} giao dịch (${incomeItems.length} thu · ${expenseItems.length} chi)`;
      }

      if (kpiBudgetVal && kpiBudgetCaption && kpiBudgetFill) {
        if (!monthlyBudget) {
          if (kpiBudgetCard) kpiBudgetCard.classList.remove("is-over");
          kpiBudgetVal.textContent = currentLang === "en" ? "Not set" : "Chưa đặt";
          kpiBudgetCaption.textContent =
            currentLang === "en" ? 'Click "Set Monthly Budget" to track' : 'Bấm "Đặt hạn mức tháng" để theo dõi';
          kpiBudgetFill.style.width = "0%";
        } else {
          const remaining = monthlyBudget - monthExpense;
          const pct = Math.min(100, Math.round((monthExpense / monthlyBudget) * 100));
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
              ? `Spent ${pct}% of ${formatMoney(monthlyBudget)}`
              : `Đã chi ${pct}% / ${formatMoney(monthlyBudget)}`;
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
          const flow = getEntryType(item);
          if (activeFilter === "income") return flow === "income";
          if (activeFilter === "expense") return flow === "expense";
          if (activeFilter === "today") return item.date === todayYMD;
          if (activeFilter === "week") return item.date >= weekStart && item.date <= weekEnd;
          if (activeFilter === "month") return item.date && item.date.startsWith(thisYM);
          return true;
        })
        .filter((item) => (catVal === "all" ? true : item.category === catVal))
        .filter((item) => (monthVal === "all" ? true : item.date && item.date.startsWith(monthVal)))
        .filter((item) => {
          if (!query) return true;
          const flowTxt = getEntryType(item) === "income" ? "thu nhận vào income" : "chi ra expense";
          const hay = `${item.title} ${item.note || ""} ${getCatLabel(item.category)} ${flowTxt}`.toLowerCase();
          return hay.includes(query);
        })
        .sort((a, b) => {
          const dCmp = (b.date || "").localeCompare(a.date || "");
          if (dCmp !== 0) return dCmp;
          return (b.createdAt || 0) - (a.createdAt || 0);
        });

      const filteredIn = filtered
        .filter((x) => getEntryType(x) === "income")
        .reduce((acc, x) => acc + (Number(x.amount) || 0), 0);
      const filteredOut = filtered
        .filter((x) => getEntryType(x) === "expense")
        .reduce((acc, x) => acc + (Number(x.amount) || 0), 0);
      const filteredNet = filteredIn - filteredOut;
      const filteredGross = filteredIn + filteredOut;

      if (filteredSummary) {
        if (currentLang === "en") {
          filteredSummary.textContent =
            `Showing ${filtered.length} item(s) · In: +${formatMoney(filteredIn)} · Out: −${formatMoney(filteredOut)} · Net: ${filteredNet >= 0 ? "+" : "−"}${formatMoney(Math.abs(filteredNet))}`;
        } else {
          filteredSummary.textContent =
            `Đang xem ${filtered.length} giao dịch · Nhận vào: +${formatMoney(filteredIn)} · Đã chi: −${formatMoney(filteredOut)} · Còn lại: ${filteredNet >= 0 ? "+" : "−"}${formatMoney(Math.abs(filteredNet))}`;
        }
      }

      if (categoryBarsEl) {
        if (!filtered.length || filteredGross <= 0) {
          categoryBarsEl.hidden = true;
          categoryBarsEl.innerHTML = "";
        } else {
          categoryBarsEl.hidden = false;
          const totalsByKey = new Map();
          filtered.forEach((item) => {
            const flow = getEntryType(item);
            const c = item.category || (flow === "income" ? "other_in" : "other");
            const k = `${flow}|${c}`;
            const cur = totalsByKey.get(k) || { flow, cat: c, amt: 0 };
            cur.amt += Number(item.amount) || 0;
            totalsByKey.set(k, cur);
          });
          const sortedCats = Array.from(totalsByKey.values()).sort((a, b) => b.amt - a.amt);
          categoryBarsEl.innerHTML = "";
          sortedCats.slice(0, 5).forEach(({ flow, cat, amt }) => {
            const denom = flow === "income" ? Math.max(filteredIn, 1) : Math.max(filteredOut, 1);
            const pct = Math.max(1, Math.round((amt / denom) * 100));
            const row = document.createElement("div");
            row.className = "cf-bar-row";

            const head = document.createElement("div");
            head.className = "cf-bar-head";
            const left = document.createElement("span");
            const flowTag = flow === "income" ? (currentLang === "en" ? "[In]" : "[Thu]") : (currentLang === "en" ? "[Out]" : "[Chi]");
            left.textContent = `${flowTag} ${getCatLabel(cat)} (${pct}%)`;
            const right = document.createElement("span");
            right.textContent = `${flow === "income" ? "+" : "−"}${formatMoney(amt)}`;
            head.appendChild(left);
            head.appendChild(right);

            const track = document.createElement("div");
            track.className = "cf-bar-track";
            const fill = document.createElement("div");
            fill.className = `cf-bar-fill${flow === "income" ? " is-income" : ""}`;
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
        const isIncome = getEntryType(item) === "income";
        const card = document.createElement("article");
        card.className = `cf-expense-item ${isIncome ? "is-income" : "is-expense"}`;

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

        const flowBadge = document.createElement("span");
        flowBadge.className = `task-badge ${isIncome ? "badge-flow-income" : "badge-flow-expense"}`;
        flowBadge.textContent = isIncome
          ? currentLang === "en" ? "+ Income" : "+ Tiền vào"
          : currentLang === "en" ? "− Expense" : "− Tiền chi";
        badges.appendChild(flowBadge);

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
        amtSpan.className = `cf-expense-amount${isIncome ? " is-income" : ""}`;
        amtSpan.textContent = `${isIncome ? "+" : "−"}${formatMoney(item.amount)}`;

        const actions = document.createElement("div");
        actions.className = "task-actions";

        const editBtn = document.createElement("button");
        editBtn.type = "button";
        editBtn.className = "task-icon-btn";
        editBtn.setAttribute("aria-label", currentLang === "en" ? "Edit transaction" : "Sửa giao dịch");
        editBtn.innerHTML =
          '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 20h9"></path><path d="M16.5 3.5a2.121 2.121 0 0 1 3 3L7 19l-4 1 1-4L16.5 3.5z"></path></svg>';
        editBtn.addEventListener("click", () => {
          editingId = item.id;
          applyFlowMode(isIncome ? "income" : "expense", { preserveCategory: false });
          amountInput.value = String(item.amount);
          updateAmountPreview();
          titleInput.value = item.title;
          dateInput.value = item.date;
          if (categorySelect && Array.from(categorySelect.options || []).some((o) => o.value === item.category)) {
            categorySelect.value = item.category;
          }
          methodSelect.value = item.method || "transfer";
          noteInput.value = item.note || "";
          if (cancelEditBtn) cancelEditBtn.hidden = false;
          setFeedback("");
          form.scrollIntoView({ behavior: "smooth", block: "center" });
          amountInput.focus();
        });

        const delBtn = document.createElement("button");
        delBtn.type = "button";
        delBtn.className = "task-icon-btn delete";
        delBtn.setAttribute("aria-label", currentLang === "en" ? "Delete transaction" : "Xóa giao dịch");
        delBtn.innerHTML =
          '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="3 6 5 6 21 6"></polyline><path d="M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6"></path><path d="M10 11v6"></path><path d="M14 11v6"></path></svg>';
        delBtn.addEventListener("click", () => {
          workspaceSync.markExpensesDeleted([item.id]);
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

    typeButtons.forEach((btn) => {
      btn.addEventListener("click", () => {
        applyFlowMode(btn.dataset.cfType || "expense", { preserveCategory: true });
      });
    });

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
        type: flowType,
        amount,
        title,
        date,
        category: categorySelect.value || (flowType === "income" ? "other_in" : "other"),
        method: methodSelect.value || "transfer",
        note: noteInput.value.trim()
      };

      const nowTs = Date.now();
      if (editingId) {
        expenses = expenses.map((x) => (x.id === editingId ? { ...x, ...payload, updatedAt: nowTs } : x));
        setFeedback(t(flowType === "income" ? "cf.updatedMsgIncome" : "cf.updatedMsg"));
      } else {
        expenses.unshift({
          id: `cf-${nowTs}-${Math.random().toString(36).slice(2, 7)}`,
          ...payload,
          createdAt: nowTs,
          updatedAt: nowTs
        });
        setFeedback(t(flowType === "income" ? "cf.savedMsgIncome" : "cf.savedMsg"));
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
        workspaceSync.setBudgetUpdatedAt(Date.now());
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
        const headers = ["Ngày", "Loại", "Nội dung", "Số tiền (VNĐ)", "Danh mục", "Hình thức", "Ghi chú"];
        const rows = expenses.map((x) => [
          x.date,
          getEntryType(x) === "income" ? "Tiền vào (+)" : "Tiền chi (-)",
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
        workspaceSync.markExpensesDeleted(expenses.map((x) => x.id));
        expenses = [];
        saveCashflow();
        resetFormMode(false);
        renderCashflowAll();
      });
    }

    loadCashflow();
    dateInput.value = formatDateYMD(new Date());
    applyFlowMode("expense", { preserveCategory: false });
    renderCashflowAll();

    workspaceSync.onCashflowUpdate(({ expenses: nextExpenses, monthlyBudget: nextBudget, hasBudget }) => {
      expenses = Array.isArray(nextExpenses) ? nextExpenses.map((x) => ({ ...x, type: getEntryType(x) })) : [];
      if (hasBudget) {
        monthlyBudget = nextBudget;
      }
      renderCashflowAll();
    });

    onLanguageChangedCallbacks.push(() => {
      applyFlowMode(flowType, { preserveCategory: true });
      renderCashflowAll();
    });
  }

  /* =========================================================
     BATCH IMAGE CONVERTER TO .JPG (MAX 100 MB / BATCH + ZIP)
  ========================================================= */
  const IMGC_MAX_BATCH_BYTES = 100 * 1024 * 1024;

  function toUniqueJpgName(originalName, usedSet) {
    const cleanBase = String(originalName || "image")
      .replace(/[\\/:*?"<>|]/g, "_")
      .replace(/\.[^.]+$/, "")
      .trim() || "image";
    let candidate = `${cleanBase}.jpg`;
    let n = 2;
    while (usedSet.has(candidate.toLowerCase())) {
      candidate = `${cleanBase} (${n}).jpg`;
      n += 1;
    }
    usedSet.add(candidate.toLowerCase());
    return candidate;
  }

  function crc32Bytes(bytes) {
    if (!crc32Bytes.table) {
      const tbl = new Uint32Array(256);
      for (let i = 0; i < 256; i += 1) {
        let c = i;
        for (let k = 0; k < 8; k += 1) {
          c = c & 1 ? 0xedb88320 ^ (c >>> 1) : c >>> 1;
        }
        tbl[i] = c >>> 0;
      }
      crc32Bytes.table = tbl;
    }
    const tbl = crc32Bytes.table;
    let crc = 0xffffffff;
    for (let i = 0; i < bytes.length; i += 1) {
      crc = tbl[(crc ^ bytes[i]) & 0xff] ^ (crc >>> 8);
    }
    return (crc ^ 0xffffffff) >>> 0;
  }

  async function buildZipArchiveBlob(items) {
    const enc = new TextEncoder();
    const localParts = [];
    const centralParts = [];
    let offset = 0;
    const now = new Date();
    const dosTime =
      ((now.getHours() & 0x1f) << 11) |
      ((now.getMinutes() & 0x3f) << 5) |
      ((now.getSeconds() >> 1) & 0x1f);
    const dosDate =
      ((Math.max(1980, now.getFullYear()) - 1980) << 9) |
      (((now.getMonth() + 1) & 0x0f) << 5) |
      (now.getDate() & 0x1f);

    for (const entry of items) {
      const nameBytes = enc.encode(String(entry.name || "image.jpg"));
      const dataBuf = entry.bytes instanceof Uint8Array
        ? entry.bytes
        : new Uint8Array(await entry.blob.arrayBuffer());
      const crc = crc32Bytes(dataBuf);
      const size = dataBuf.length;

      const lfh = new Uint8Array(30 + nameBytes.length);
      const lv = new DataView(lfh.buffer);
      lv.setUint32(0, 0x04034b50, true);
      lv.setUint16(4, 20, true);
      lv.setUint16(6, 0x0800, true); // UTF-8 filename flag
      lv.setUint16(8, 0, true); // Store (no double compression on JPG)
      lv.setUint16(10, dosTime, true);
      lv.setUint16(12, dosDate, true);
      lv.setUint32(14, crc, true);
      lv.setUint32(18, size, true);
      lv.setUint32(22, size, true);
      lv.setUint16(26, nameBytes.length, true);
      lv.setUint16(28, 0, true);
      lfh.set(nameBytes, 30);

      localParts.push(lfh, dataBuf);

      const cdh = new Uint8Array(46 + nameBytes.length);
      const cv = new DataView(cdh.buffer);
      cv.setUint32(0, 0x02014b50, true);
      cv.setUint16(4, 20, true);
      cv.setUint16(6, 20, true);
      cv.setUint16(8, 0x0800, true);
      cv.setUint16(10, 0, true);
      cv.setUint16(12, dosTime, true);
      cv.setUint16(14, dosDate, true);
      cv.setUint32(16, crc, true);
      cv.setUint32(20, size, true);
      cv.setUint32(24, size, true);
      cv.setUint16(28, nameBytes.length, true);
      cv.setUint16(30, 0, true);
      cv.setUint16(32, 0, true);
      cv.setUint16(34, 0, true);
      cv.setUint16(36, 0, true);
      cv.setUint32(38, 0, true);
      cv.setUint32(42, offset, true);
      cdh.set(nameBytes, 46);

      centralParts.push(cdh);
      offset += lfh.length + size;
    }

    const centralSize = centralParts.reduce((s, p) => s + p.length, 0);
    const eocd = new Uint8Array(22);
    const ev = new DataView(eocd.buffer);
    ev.setUint32(0, 0x06054b50, true);
    ev.setUint16(4, 0, true);
    ev.setUint16(6, 0, true);
    ev.setUint16(8, items.length, true);
    ev.setUint16(10, items.length, true);
    ev.setUint32(12, centralSize, true);
    ev.setUint32(16, offset, true);
    ev.setUint16(20, 0, true);

    return new Blob([...localParts, ...centralParts, eocd], { type: "application/zip" });
  }

  function initBatchImageConverter() {
    const dropzone = document.getElementById("imgc-dropzone");
    const fileInput = document.getElementById("imgc-file-input");
    const qualityInput = document.getElementById("imgc-quality");
    const qualityVal = document.getElementById("imgc-quality-val");
    const bgSelect = document.getElementById("imgc-bg-color");
    const reconvertBtn = document.getElementById("imgc-reconvert-btn");
    const clearBtn = document.getElementById("imgc-clear-btn");
    const quotaText = document.getElementById("imgc-quota-text");
    const quotaPct = document.getElementById("imgc-quota-pct");
    const quotaFill = document.getElementById("imgc-quota-fill");
    const progressWrap = document.getElementById("imgc-progress");
    const progressStage = document.getElementById("imgc-progress-stage");
    const progressPct = document.getElementById("imgc-progress-pct");
    const progressFill = document.getElementById("imgc-progress-fill");
    const statusEl = document.getElementById("imgc-status");
    const downloadBar = document.getElementById("imgc-download-bar");
    const summaryTitle = document.getElementById("imgc-summary-title");
    const summarySub = document.getElementById("imgc-summary-sub");
    const downloadAllBtn = document.getElementById("imgc-download-all-btn");
    const downloadEachBtn = document.getElementById("imgc-download-each-btn");
    const gridEl = document.getElementById("imgc-result-grid");

    if (!fileInput || !gridEl) return;

    let convertedItems = [];
    let isBusy = false;

    const formatBytes = (bytes) => {
      const b = Number(bytes) || 0;
      if (b < 1024) return `${b} B`;
      if (b < 1024 * 1024) return `${(b / 1024).toFixed(1)} KB`;
      return `${(b / (1024 * 1024)).toFixed(2)} MB`;
    };

    const setStatus = (msg, isError = false) => {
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

    const setProgress = (visible, msg = "", pct = 0) => {
      if (!progressWrap) return;
      progressWrap.hidden = !visible;
      if (!visible) return;
      const safe = Math.max(0, Math.min(100, Math.round(pct)));
      if (progressStage) progressStage.textContent = msg;
      if (progressPct) progressPct.textContent = `${safe}%`;
      if (progressFill) progressFill.style.width = `${safe}%`;
    };

    const KNOWN_IMAGE_EXTENSIONS =
      /^(png|jpg|jpeg|jpe|jfif|pjpeg|pjp|webp|gif|bmp|dib|svg|svgz|ico|cur|apng|avif|heic|heif|hif|tif|tiff|tga|icb|vda|vst|jxl|jp2|j2k|jpf|jpx|psd|dng|cr2|cr3|nef|arw|orf|rw2|raf|srw|pef|kdc|ppm|pgm|pbm|pnm|xbm|wbmp|raw|pic|pcx|qoi|dds|bpg|hdr|exr|img)$/;
    const NON_IMAGE_EXTENSIONS =
      /^(pdf|doc|docx|xls|xlsx|csv|txt|md|ics|zip|rar|7z|tar|gz|mp3|wav|ogg|m4a|flac|mp4|mov|mkv|avi|webm|exe|msi|dmg|apk|ipa|js|mjs|ts|css|html|htm|json|xml|bin|iso|dll)$/;
    const CAMERA_RAW_EXTENSIONS = /^(dng|cr2|cr3|nef|arw|orf|rw2|raf|srw|pef|kdc|raw)$/;

    const readFileBytes = async (file, maxBytes) => {
      if (!file) return new Uint8Array(0);
      try {
        const slice = typeof maxBytes === "number" && typeof file.slice === "function"
          ? file.slice(0, maxBytes)
          : file;
        if (typeof slice.arrayBuffer === "function") {
          return new Uint8Array(await slice.arrayBuffer());
        }
      } catch {}
      return new Uint8Array(0);
    };

    const sniffImageKindFromBytes = (bytes) => {
      if (!bytes || bytes.length < 2) return "";
      const ascii = (start, len) => {
        if (start + len > bytes.length) return "";
        let s = "";
        for (let i = start; i < start + len; i += 1) s += String.fromCharCode(bytes[i]);
        return s;
      };
      if (bytes.length >= 5 && ascii(0, 5) === "%PDF-") return "non_image";
      if (bytes.length >= 4 && ascii(0, 4) === "PK\x03\x04") return "non_image";
      if (bytes.length >= 4 && ascii(0, 4) === "Rar!") return "non_image";
      if (bytes.length >= 2 && bytes[0] === 0x4d && bytes[1] === 0x5a) return "non_image";
      if (bytes.length >= 4 && bytes[0] === 0x7f && ascii(1, 3) === "ELF") return "non_image";

      if (bytes.length >= 3 && bytes[0] === 0xff && bytes[1] === 0xd8 && bytes[2] === 0xff) return "jpeg";
      if (bytes.length >= 8 && bytes[0] === 0x89 && bytes[1] === 0x50 && bytes[2] === 0x4e && bytes[3] === 0x47) return "png";
      if (bytes.length >= 6 && (ascii(0, 6) === "GIF87a" || ascii(0, 6) === "GIF89a")) return "gif";
      if (bytes.length >= 2 && bytes[0] === 0x42 && bytes[1] === 0x4d) return "bmp";
      if (bytes.length >= 12 && ascii(0, 4) === "RIFF") {
        const sub = ascii(8, 4);
        if (sub === "WEBP") return "webp";
        if (sub === "AVI " || sub === "WAVE") return "non_image";
      }
      if (bytes.length >= 4 && ascii(0, 4) === "8BPS") return "psd";
      if (bytes.length >= 12 && ascii(4, 4) === "ftyp") {
        const scanEnd = Math.min(bytes.length - 4, 112);
        let sawVideoBrand = false;
        for (let off = 8; off <= scanEnd; off += 4) {
          const brand = ascii(off, 4);
          if (/^(heic|heix|hevc|hevx|mif1|msf1|heis|heim|hevm)$/.test(brand)) return "heic";
          if (/^(avif|avis)$/.test(brand)) return "avif";
          if (brand === "jxl ") return "jxl";
          if (/^(isom|mp41|mp42|qt  |m4a |m4v |3gp4|3gp5)$/i.test(brand)) sawVideoBrand = true;
        }
        return sawVideoBrand ? "non_image" : "heic";
      }
      if ((bytes[0] === 0xff && bytes[1] === 0x0a) || (bytes.length >= 12 && ascii(4, 8) === "JXL \r\n\x87\n")) {
        return "jxl";
      }
      if (
        (bytes.length >= 12 && ascii(4, 4) === "jP  ") ||
        (bytes.length >= 4 && bytes[0] === 0xff && bytes[1] === 0x4f && bytes[2] === 0xff && bytes[3] === 0x51)
      ) {
        return "jp2";
      }
      if (
        bytes.length >= 4 &&
        ((bytes[0] === 0x49 && bytes[1] === 0x49 && (bytes[2] === 0x2a || bytes[2] === 0x52)) ||
          (bytes[0] === 0x4d && bytes[1] === 0x4d && bytes[2] === 0x00 && bytes[3] === 0x2a))
      ) {
        return "tiff";
      }
      if (
        bytes.length >= 22 &&
        bytes[0] === 0x00 &&
        bytes[1] === 0x00 &&
        (bytes[2] === 0x01 || bytes[2] === 0x02) &&
        bytes[3] === 0x00
      ) {
        const icoCount = bytes[4] | (bytes[5] << 8);
        const firstImgOffset = bytes[18] | (bytes[19] << 8) | (bytes[20] << 16) | (bytes[21] << 24);
        if (icoCount >= 1 && icoCount <= 64 && firstImgOffset === 6 + icoCount * 16) {
          return "ico";
        }
      }
      if (bytes.length >= 3 && bytes[0] === 0x50 && bytes[1] >= 0x31 && bytes[1] <= 0x36 && bytes[2] <= 0x20) {
        return "netpbm";
      }
      const headText = ascii(0, Math.min(bytes.length, 96)).trimStart().toLowerCase();
      if (headText.startsWith("<svg") || (headText.startsWith("<?xml") && headText.includes("<svg"))) {
        return "svg";
      }
      if (bytes.length >= 2 && bytes[0] === 0x1f && bytes[1] === 0x8b) {
        return "gzip";
      }
      return "";
    };

    const detectImageFormat = async (file) => {
      if (!file) return { accepted: false, kind: "", ext: "" };
      const rawName = String(file.name || "");
      const ext = rawName.includes(".") ? rawName.split(".").pop().toLowerCase() : "";
      const mime = String(file.type || "").toLowerCase();

      const headerBytes = await readFileBytes(file, 128);
      const byteKind = sniffImageKindFromBytes(headerBytes);
      if (byteKind === "non_image") {
        return { accepted: false, kind: "", ext };
      }
      if (byteKind === "gzip") {
        if (ext === "svgz" || mime.includes("svg")) {
          return { accepted: true, kind: "svgz", ext: ext || "svgz" };
        }
        return { accepted: false, kind: "", ext };
      }
      if (byteKind) {
        const resolvedKind = byteKind === "tiff" && CAMERA_RAW_EXTENSIONS.test(ext) ? "raw" : byteKind;
        return { accepted: true, kind: resolvedKind, ext: ext || byteKind };
      }

      if (mime === "image/heic" || mime === "image/heif" || mime === "image/heic-sequence" || mime === "image/heif-sequence" || mime === "application/heic" || /^(heic|heif|hif)$/.test(ext)) {
        return { accepted: true, kind: "heic", ext: ext || "heic" };
      }
      if (mime === "image/tiff" || /^(tif|tiff)$/.test(ext)) {
        return { accepted: true, kind: "tiff", ext: ext || "tiff" };
      }
      if (mime === "image/x-tga" || mime === "image/tga" || /^(tga|icb|vda|vst)$/.test(ext)) {
        return { accepted: true, kind: "tga", ext: ext || "tga" };
      }
      if (/^(ppm|pgm|pbm|pnm)$/.test(ext)) {
        return { accepted: true, kind: "netpbm", ext };
      }
      if (CAMERA_RAW_EXTENSIONS.test(ext)) {
        return { accepted: true, kind: "raw", ext };
      }
      if (ext && NON_IMAGE_EXTENSIONS.test(ext)) {
        return { accepted: false, kind: "", ext };
      }
      if (mime.startsWith("image/") || (ext && KNOWN_IMAGE_EXTENSIONS.test(ext))) {
        return { accepted: true, kind: ext || mime.split("/")[1] || "auto", ext: ext || mime.split("/")[1] || "IMG" };
      }
      return { accepted: true, kind: "auto", ext: ext || "IMG" };
    };

    const computeSafeCanvasSize = (width, height, forceTight = false) => {
      const isMobile = forceTight || document.documentElement.getAttribute("data-device") === "mobile";
      const maxDim = forceTight ? 2048 : isMobile ? 4096 : 8192;
      const maxPixels = forceTight ? 4_200_000 : isMobile ? 16_000_000 : 36_000_000;
      let w = Math.max(1, Math.round(width));
      let h = Math.max(1, Math.round(height));
      if (w > maxDim || h > maxDim) {
        const s = Math.min(maxDim / w, maxDim / h);
        w = Math.max(1, Math.round(w * s));
        h = Math.max(1, Math.round(h * s));
      }
      if (w * h > maxPixels) {
        const s = Math.sqrt(maxPixels / (w * h));
        w = Math.max(1, Math.round(w * s));
        h = Math.max(1, Math.round(h * s));
      }
      return { width: w, height: h };
    };

    const canvasToJpgBlob = (canvas, quality) =>
      new Promise((resolve, reject) => {
        canvas.toBlob(
          (b) => {
            if (b) resolve(b);
            else reject(new Error("JPEG encode failed"));
          },
          "image/jpeg",
          quality
        );
      });

    const encodeRgbaToJpgBlob = async (rgba, width, height, quality, bgColor) => {
      if (!width || !height || !rgba || rgba.length < width * height * 4) {
        throw new Error("Empty RGBA raster");
      }
      const srcCanvas = document.createElement("canvas");
      srcCanvas.width = width;
      srcCanvas.height = height;
      const srcCtx = srcCanvas.getContext("2d");
      if (srcCtx && typeof srcCtx.createImageData === "function" && typeof srcCtx.putImageData === "function") {
        const imgData = srcCtx.createImageData(width, height);
        imgData.data.set(rgba.subarray ? rgba.subarray(0, width * height * 4) : rgba);
        srcCtx.putImageData(imgData, 0, 0);
      }

      const target = computeSafeCanvasSize(width, height, false);
      const canvas = document.createElement("canvas");
      const ctx = canvas.getContext("2d");
      if (!ctx) {
        srcCanvas.width = 0;
        srcCanvas.height = 0;
        throw new Error("Canvas unavailable");
      }

      let outW = target.width;
      let outH = target.height;
      let jpgBlob = null;
      try {
        canvas.width = outW;
        canvas.height = outH;
        ctx.fillStyle = bgColor || "#ffffff";
        ctx.fillRect(0, 0, outW, outH);
        ctx.drawImage(srcCanvas, 0, 0, outW, outH);
        jpgBlob = await canvasToJpgBlob(canvas, quality);
      } catch {
        const tight = computeSafeCanvasSize(width, height, true);
        outW = tight.width;
        outH = tight.height;
        canvas.width = outW;
        canvas.height = outH;
        ctx.fillStyle = bgColor || "#ffffff";
        ctx.fillRect(0, 0, outW, outH);
        ctx.drawImage(srcCanvas, 0, 0, outW, outH);
        jpgBlob = await canvasToJpgBlob(canvas, quality);
      } finally {
        srcCanvas.width = 0;
        srcCanvas.height = 0;
        canvas.width = 0;
        canvas.height = 0;
      }
      return { width: outW, height: outH, jpgBlob };
    };

    const extractEmbeddedJpegBlob = (bytes) => {
      let bestStart = -1;
      let bestEnd = -1;
      let bestLen = 0;
      const n = bytes.length;
      for (let i = 0; i < n - 8; i += 1) {
        if (bytes[i] !== 0xff || bytes[i + 1] !== 0xd8 || bytes[i + 2] !== 0xff) continue;
        const m0 = bytes[i + 3];
        if (!((m0 >= 0xe0 && m0 <= 0xef) || m0 === 0xdb || m0 === 0xc0 || m0 === 0xc4 || m0 === 0xdd || m0 === 0xfe)) {
          continue;
        }
        let pos = i + 2;
        let foundEnd = -1;
        let inEntropyScan = false;
        while (pos < n - 1) {
          if (!inEntropyScan) {
            if (bytes[pos] !== 0xff) break;
            while (pos < n && bytes[pos] === 0xff) pos += 1;
            if (pos >= n) break;
            const marker = bytes[pos];
            pos += 1;
            if (marker === 0xd9) {
              foundEnd = pos;
              break;
            }
            if (marker === 0x00 || (marker >= 0xd0 && marker <= 0xd8)) continue;
            if (pos + 1 >= n) break;
            const segLen = (bytes[pos] << 8) | bytes[pos + 1];
            if (segLen < 2 || pos + segLen > n) break;
            pos += segLen;
            if (marker === 0xda) {
              inEntropyScan = true;
            }
          } else {
            if (bytes[pos] === 0xff) {
              const next = bytes[pos + 1];
              if (next === 0xd9) {
                foundEnd = pos + 2;
                break;
              }
              if (next === 0x00 || (next >= 0xd0 && next <= 0xd7) || next === 0xff) {
                pos += next === 0xff ? 1 : 2;
                continue;
              }
              // Non-RST marker inside scan could be restart or embedded container boundary
              pos += 2;
              continue;
            }
            pos += 1;
          }
        }
        if (foundEnd > i) {
          const len = foundEnd - i;
          if (len > bestLen) {
            bestLen = len;
            bestStart = i;
            bestEnd = foundEnd;
          }
          i = foundEnd - 1;
        }
      }
      if (bestStart >= 0 && bestLen >= 512) {
        return new Blob([bytes.subarray(bestStart, bestEnd)], { type: "image/jpeg" });
      }
      return null;
    };

    const decodeTgaBufferToRgba = (arrayBuffer) => {
      const bytes = new Uint8Array(arrayBuffer);
      if (bytes.length < 18) throw new Error("Invalid TGA header");
      const idLen = bytes[0];
      const colorMapType = bytes[1];
      const imageType = bytes[2];
      const cmLen = bytes[5] | (bytes[6] << 8);
      const cmDepth = bytes[7];
      const width = bytes[12] | (bytes[13] << 8);
      const height = bytes[14] | (bytes[15] << 8);
      const bpp = bytes[16];
      const descriptor = bytes[17];
      const topToBottom = (descriptor & 0x20) !== 0;

      if (!width || !height || width > 16384 || height > 16384) {
        throw new Error("Unsupported TGA dimensions");
      }
      if (![2, 3, 10, 11].includes(imageType) || colorMapType > 1) {
        throw new Error("Unsupported TGA image type");
      }

      let offset = 18 + idLen + (colorMapType ? cmLen * Math.ceil(cmDepth / 8) : 0);
      const bytesPerPx = Math.ceil(bpp / 8);
      if (![1, 2, 3, 4].includes(bytesPerPx)) throw new Error("Unsupported TGA depth");

      const totalPixels = width * height;
      const rgba = new Uint8ClampedArray(totalPixels * 4);
      const writePixel = (pxIndex, p) => {
        const x = pxIndex % width;
        const yRaw = Math.floor(pxIndex / width);
        const y = topToBottom ? yRaw : height - 1 - yRaw;
        const outOff = (y * width + x) * 4;
        if (bytesPerPx === 1) {
          rgba[outOff] = bytes[p];
          rgba[outOff + 1] = bytes[p];
          rgba[outOff + 2] = bytes[p];
          rgba[outOff + 3] = 255;
        } else if (bytesPerPx === 2) {
          const v = bytes[p] | (bytes[p + 1] << 8);
          rgba[outOff] = ((v >> 10) & 0x1f) * 8;
          rgba[outOff + 1] = ((v >> 5) & 0x1f) * 8;
          rgba[outOff + 2] = (v & 0x1f) * 8;
          rgba[outOff + 3] = 255;
        } else {
          rgba[outOff] = bytes[p + 2];
          rgba[outOff + 1] = bytes[p + 1];
          rgba[outOff + 2] = bytes[p];
          rgba[outOff + 3] = bytesPerPx === 4 ? bytes[p + 3] : 255;
        }
      };

      const isRle = imageType === 10 || imageType === 11;
      if (!isRle) {
        if (offset + totalPixels * bytesPerPx > bytes.length) throw new Error("Truncated TGA");
        for (let px = 0; px < totalPixels; px += 1) {
          writePixel(px, offset + px * bytesPerPx);
        }
      } else {
        let px = 0;
        while (px < totalPixels && offset < bytes.length) {
          const pkt = bytes[offset];
          offset += 1;
          const count = (pkt & 0x7f) + 1;
          if (pkt & 0x80) {
            if (offset + bytesPerPx > bytes.length) break;
            for (let k = 0; k < count && px < totalPixels; k += 1) {
              writePixel(px, offset);
              px += 1;
            }
            offset += bytesPerPx;
          } else {
            for (let k = 0; k < count && px < totalPixels && offset + bytesPerPx <= bytes.length; k += 1) {
              writePixel(px, offset);
              offset += bytesPerPx;
              px += 1;
            }
          }
        }
      }
      return { width, height, rgba };
    };

    const decodeNetpbmBufferToRgba = (arrayBuffer) => {
      const bytes = new Uint8Array(arrayBuffer);
      let pos = 0;
      const nextToken = () => {
        while (pos < bytes.length) {
          const c = bytes[pos];
          if (c === 35) {
            while (pos < bytes.length && bytes[pos] !== 10) pos += 1;
          } else if (c <= 32) {
            pos += 1;
          } else {
            break;
          }
        }
        const start = pos;
        while (pos < bytes.length && bytes[pos] > 32 && bytes[pos] !== 35) pos += 1;
        return String.fromCharCode(...bytes.subarray(start, pos));
      };

      const magic = nextToken();
      if (!/^P[1-6]$/.test(magic)) throw new Error("Invalid Netpbm header");
      const width = Number(nextToken());
      const height = Number(nextToken());
      const maxVal = magic === "P1" || magic === "P4" ? 1 : Number(nextToken());
      if (!width || !height || width > 16384 || height > 16384 || !maxVal) {
        throw new Error("Invalid Netpbm dimensions");
      }
      if (pos < bytes.length && bytes[pos] <= 32) pos += 1;

      const total = width * height;
      const rgba = new Uint8ClampedArray(total * 4);
      const scale = maxVal === 255 ? 1 : 255 / maxVal;

      if (magic === "P6") {
        for (let i = 0; i < total && pos + 2 < bytes.length; i += 1) {
          rgba[i * 4] = Math.round(bytes[pos] * scale);
          rgba[i * 4 + 1] = Math.round(bytes[pos + 1] * scale);
          rgba[i * 4 + 2] = Math.round(bytes[pos + 2] * scale);
          rgba[i * 4 + 3] = 255;
          pos += 3;
        }
      } else if (magic === "P5") {
        for (let i = 0; i < total && pos < bytes.length; i += 1) {
          const v = Math.round(bytes[pos] * scale);
          rgba[i * 4] = v;
          rgba[i * 4 + 1] = v;
          rgba[i * 4 + 2] = v;
          rgba[i * 4 + 3] = 255;
          pos += 1;
        }
      } else if (magic === "P3") {
        for (let i = 0; i < total; i += 1) {
          rgba[i * 4] = Math.round(Number(nextToken() || 0) * scale);
          rgba[i * 4 + 1] = Math.round(Number(nextToken() || 0) * scale);
          rgba[i * 4 + 2] = Math.round(Number(nextToken() || 0) * scale);
          rgba[i * 4 + 3] = 255;
        }
      } else if (magic === "P2") {
        for (let i = 0; i < total; i += 1) {
          const v = Math.round(Number(nextToken() || 0) * scale);
          rgba[i * 4] = v;
          rgba[i * 4 + 1] = v;
          rgba[i * 4 + 2] = v;
          rgba[i * 4 + 3] = 255;
        }
      } else if (magic === "P4") {
        const rowBytes = Math.ceil(width / 8);
        for (let y = 0; y < height; y += 1) {
          for (let x = 0; x < width; x += 1) {
            const b = bytes[pos + y * rowBytes + (x >> 3)] || 0;
            const v = b & (0x80 >> (x & 7)) ? 0 : 255;
            const idx = (y * width + x) * 4;
            rgba[idx] = v;
            rgba[idx + 1] = v;
            rgba[idx + 2] = v;
            rgba[idx + 3] = 255;
          }
        }
      } else {
        for (let i = 0; i < total; i += 1) {
          const v = Number(nextToken() || 0) ? 0 : 255;
          rgba[i * 4] = v;
          rgba[i * 4 + 1] = v;
          rgba[i * 4 + 2] = v;
          rgba[i * 4 + 3] = 255;
        }
      }
      return { width, height, rgba };
    };

    const readImageDimensionsFromBlob = async (blob) => {
      let objectUrl = "";
      try {
        objectUrl = URL.createObjectURL(blob);
        const img = await new Promise((resolve, reject) => {
          const el = new Image();
          el.onload = () => resolve(el);
          el.onerror = () => reject(new Error("Image dimension probe failed"));
          el.src = objectUrl;
        });
        return {
          width: img.naturalWidth || img.width || 1200,
          height: img.naturalHeight || img.height || 1200
        };
      } finally {
        if (objectUrl) URL.revokeObjectURL(objectUrl);
      }
    };

    const normalizeSvgBlobForCanvas = async (file) => {
      try {
        const text = typeof file.text === "function" ? await file.text() : new TextDecoder().decode(await file.arrayBuffer());
        if (!/<svg[\s>]/i.test(text)) return file;
        const hasWidth = /<svg[^>]*\bwidth\s*=/i.test(text);
        const hasHeight = /<svg[^>]*\bheight\s*=/i.test(text);
        if (hasWidth && hasHeight) return file;
        const vbMatch = text.match(/viewBox\s*=\s*["']\s*[-.\d]+\s+[-.\d]+\s+([.\d]+)\s+([.\d]+)\s*["']/i);
        const vbW = vbMatch ? Math.max(16, Math.round(Number(vbMatch[1]) || 1200)) : 1200;
        const vbH = vbMatch ? Math.max(16, Math.round(Number(vbMatch[2]) || 900)) : 900;
        const patched = text.replace(/<svg\b/i, `<svg width="${vbW}" height="${vbH}"`);
        return new Blob([patched], { type: "image/svg+xml" });
      } catch {
        return file;
      }
    };

    const decodeNativeBlobToJpg = async (blob, quality, bgColor) => {
      const canvas = document.createElement("canvas");
      const ctx = canvas.getContext("2d");
      if (!ctx) throw new Error("Canvas unavailable");

      let rawW = 0;
      let rawH = 0;
      let sourceDrawable = null;
      let objectUrl = "";

      try {
        objectUrl = URL.createObjectURL(blob);
        const img = await new Promise((resolve, reject) => {
          const el = new Image();
          el.onload = () => resolve(el);
          el.onerror = () => reject(new Error("Image decode failed"));
          el.src = objectUrl;
        });
        sourceDrawable = img;
        rawW = img.naturalWidth || img.width || 1200;
        rawH = img.naturalHeight || img.height || 1200;
      } catch (err) {
        if (typeof window.createImageBitmap === "function") {
          const bmp = await window.createImageBitmap(blob);
          sourceDrawable = bmp;
          rawW = bmp.width;
          rawH = bmp.height;
        } else {
          throw err;
        }
      } finally {
        if (objectUrl) URL.revokeObjectURL(objectUrl);
      }

      if (!rawW || !rawH) {
        throw new Error("Empty image dimensions");
      }

      const target = computeSafeCanvasSize(rawW, rawH, false);
      let outW = target.width;
      let outH = target.height;
      let jpgBlob = null;

      try {
        canvas.width = outW;
        canvas.height = outH;
        ctx.fillStyle = bgColor || "#ffffff";
        ctx.fillRect(0, 0, outW, outH);
        ctx.drawImage(sourceDrawable, 0, 0, outW, outH);
        jpgBlob = await canvasToJpgBlob(canvas, quality);
      } catch {
        const tight = computeSafeCanvasSize(rawW, rawH, true);
        outW = tight.width;
        outH = tight.height;
        canvas.width = outW;
        canvas.height = outH;
        ctx.fillStyle = bgColor || "#ffffff";
        ctx.fillRect(0, 0, outW, outH);
        ctx.drawImage(sourceDrawable, 0, 0, outW, outH);
        jpgBlob = await canvasToJpgBlob(canvas, quality);
      } finally {
        if (sourceDrawable && typeof sourceDrawable.close === "function") {
          sourceDrawable.close();
        }
        canvas.width = 0;
        canvas.height = 0;
      }

      return { width: outW, height: outH, jpgBlob };
    };

    const convertSingleImageToJpg = async (file, quality, bgColor, preDetected) => {
      const detected = preDetected || (await detectImageFormat(file));
      const kind = detected.kind;
      let result = null;

      const tryUtifBuffer = async (buf) => {
        const UTIFLib = await ensureTiffDecoderLoaded();
        const ifds = UTIFLib.decode(buf);
        const getArea = (d) => Number(d?.t256?.[0] || d?.width || 0) * Number(d?.t257?.[0] || d?.height || 0);
        const sorted = (ifds || [])
          .filter((d) => d && (d.t256?.[0] > 0 || d.width > 0))
          .sort((a, b) => getArea(b) - getArea(a));
        for (const ifd of sorted) {
          try {
            UTIFLib.decodeImage(buf, ifd, ifds);
            const rgba = UTIFLib.toRGBA8(ifd);
            if (rgba && ifd.width > 0 && ifd.height > 0) {
              return await encodeRgbaToJpgBlob(rgba, ifd.width, ifd.height, quality, bgColor);
            }
          } catch {}
        }
        return null;
      };

      if (kind === "heic") {
        try {
          const heic2anyFn = await ensureHeicDecoderLoaded();
          const decoded = await heic2anyFn({
            blob: file,
            toType: "image/jpeg",
            quality
          });
          const outBlob = Array.isArray(decoded) ? decoded[0] : decoded;
          if (!outBlob) throw new Error("Empty HEIC output");
          if ((outBlob.type || "").toLowerCase().includes("jpeg")) {
            try {
              const dims = await readImageDimensionsFromBlob(outBlob);
              result = { width: dims.width, height: dims.height, jpgBlob: outBlob };
            } catch {
              result = await decodeNativeBlobToJpg(outBlob, quality, bgColor);
            }
          } else {
            result = await decodeNativeBlobToJpg(outBlob, quality, bgColor);
          }
        } catch {
          result = await decodeNativeBlobToJpg(file, quality, bgColor);
        }
      } else if (kind === "raw") {
        const buf = await file.arrayBuffer();
        const embeddedJpg = extractEmbeddedJpegBlob(new Uint8Array(buf));
        if (embeddedJpg) {
          try {
            result = await decodeNativeBlobToJpg(embeddedJpg, quality, bgColor);
          } catch {
            result = null;
          }
        }
        if (!result) {
          result = await tryUtifBuffer(buf).catch(() => null);
        }
        if (!result) {
          result = await decodeNativeBlobToJpg(file, quality, bgColor);
        }
      } else if (kind === "tiff") {
        const buf = await file.arrayBuffer();
        result = await tryUtifBuffer(buf).catch(() => null);
        if (!result) {
          const embeddedJpg = extractEmbeddedJpegBlob(new Uint8Array(buf));
          if (embeddedJpg) {
            result = await decodeNativeBlobToJpg(embeddedJpg, quality, bgColor);
          } else {
            result = await decodeNativeBlobToJpg(file, quality, bgColor);
          }
        }
      } else if (kind === "svg") {
        const svgSource = await normalizeSvgBlobForCanvas(file);
        result = await decodeNativeBlobToJpg(svgSource, quality, bgColor);
      } else if (kind === "svgz") {
        await ensureTiffDecoderLoaded().catch(() => null);
        const bytes = new Uint8Array(await file.arrayBuffer());
        if (window.pako && typeof window.pako.inflate === "function") {
          const svgText = window.pako.inflate(bytes, { to: "string" });
          const svgBlob = await normalizeSvgBlobForCanvas(new Blob([svgText], { type: "image/svg+xml" }));
          result = await decodeNativeBlobToJpg(svgBlob, quality, bgColor);
        } else {
          result = await decodeNativeBlobToJpg(file, quality, bgColor);
        }
      } else if (kind === "tga") {
        const buf = await file.arrayBuffer();
        const { width, height, rgba } = decodeTgaBufferToRgba(buf);
        result = await encodeRgbaToJpgBlob(rgba, width, height, quality, bgColor);
      } else if (kind === "netpbm") {
        const buf = await file.arrayBuffer();
        const { width, height, rgba } = decodeNetpbmBufferToRgba(buf);
        result = await encodeRgbaToJpgBlob(rgba, width, height, quality, bgColor);
      } else if (kind === "psd") {
        const bytes = new Uint8Array(await file.arrayBuffer());
        const embeddedJpg = extractEmbeddedJpegBlob(bytes);
        if (!embeddedJpg) throw new Error("PSD has no embedded composite preview");
        result = await decodeNativeBlobToJpg(embeddedJpg, quality, bgColor);
      } else {
        try {
          result = await decodeNativeBlobToJpg(file, quality, bgColor);
        } catch (nativeErr) {
          if (typeof file.arrayBuffer === "function") {
            const buf = await file.arrayBuffer();
            const bytes = new Uint8Array(buf);
            if (!result) {
              try {
                const { width, height, rgba } = decodeNetpbmBufferToRgba(buf);
                result = await encodeRgbaToJpgBlob(rgba, width, height, quality, bgColor);
              } catch {}
            }
            if (!result) {
              try {
                const { width, height, rgba } = decodeTgaBufferToRgba(buf);
                result = await encodeRgbaToJpgBlob(rgba, width, height, quality, bgColor);
              } catch {}
            }
            if (!result) {
              result = await tryUtifBuffer(buf).catch(() => null);
            }
            if (!result) {
              const embeddedJpg = extractEmbeddedJpegBlob(bytes);
              if (embeddedJpg) {
                result = await decodeNativeBlobToJpg(embeddedJpg, quality, bgColor);
              }
            }
            if (!result && /^(heic|heif|hif)$/i.test(detected.ext || "")) {
              const heic2anyFn = await ensureHeicDecoderLoaded();
              const decoded = await heic2anyFn({ blob: file, toType: "image/jpeg", quality });
              const outBlob = Array.isArray(decoded) ? decoded[0] : decoded;
              if (outBlob) result = await decodeNativeBlobToJpg(outBlob, quality, bgColor);
            }
          }
          if (!result) throw nativeErr;
        }
      }

      const origExt = (detected.ext || kind || "IMG").toUpperCase();

      return {
        sourceFile: file,
        detectedFormat: detected,
        origName: file.name || "image",
        origExt,
        origSize: file.size || 0,
        width: result.width,
        height: result.height,
        jpgBlob: result.jpgBlob,
        jpgSize: result.jpgBlob.size,
        previewUrl: URL.createObjectURL(result.jpgBlob)
      };
    };

    const triggerBlobDownload = (blobOrUrl, filename) => {
      const isBlob = blobOrUrl instanceof Blob;
      const url = isBlob ? URL.createObjectURL(blobOrUrl) : blobOrUrl;
      const a = document.createElement("a");
      a.href = url;
      a.download = filename;
      document.body.appendChild(a);
      a.click();
      a.remove();
      if (isBlob) {
        window.setTimeout(() => URL.revokeObjectURL(url), 1500);
      }
    };

    const renderConverterUI = () => {
      const totalOrigBytes = convertedItems.reduce((s, it) => s + (it.origSize || 0), 0);
      const totalJpgBytes = convertedItems.reduce((s, it) => s + (it.jpgSize || 0), 0);
      const quotaRatio = Math.min(100, Math.round((totalOrigBytes / IMGC_MAX_BATCH_BYTES) * 100));

      if (quotaText) {
        quotaText.textContent =
          currentLang === "en"
            ? `Batch size: ${(totalOrigBytes / (1024 * 1024)).toFixed(2)} MB / 100 MB · ${convertedItems.length} image(s)`
            : `Dung lượng đã dùng: ${(totalOrigBytes / (1024 * 1024)).toFixed(2)} MB / 100 MB · ${convertedItems.length} ảnh`;
      }
      if (quotaPct) quotaPct.textContent = `${quotaRatio}%`;
      if (quotaFill) quotaFill.style.width = `${quotaRatio}%`;

      if (reconvertBtn) reconvertBtn.disabled = !convertedItems.length || isBusy;
      if (clearBtn) clearBtn.disabled = !convertedItems.length || isBusy;

      if (downloadBar) {
        downloadBar.hidden = convertedItems.length === 0;
        if (downloadEachBtn) {
          downloadEachBtn.hidden = convertedItems.length <= 1;
        }
        if (convertedItems.length) {
          if (summaryTitle) {
            summaryTitle.textContent =
              currentLang === "en"
                ? `Ready: ${convertedItems.length} .JPG image(s)`
                : `Đã chuyển xong ${convertedItems.length} ảnh sang .JPG`;
          }
          if (summarySub) {
            summarySub.textContent =
              currentLang === "en"
                ? `Total ${formatBytes(totalOrigBytes)} → ${formatBytes(totalJpgBytes)} (.JPG)`
                : `Tổng gốc ${formatBytes(totalOrigBytes)} → Sau chuyển .JPG: ${formatBytes(totalJpgBytes)}`;
          }
        }
      }

      gridEl.innerHTML = "";
      convertedItems.forEach((item) => {
        const card = document.createElement("article");
        card.className = "util-item-card";

        const thumbWrap = document.createElement("div");
        thumbWrap.className = "util-item-thumb-wrap";

        const img = document.createElement("img");
        img.className = "util-item-thumb";
        img.src = item.previewUrl;
        img.alt = item.outName;
        img.loading = "lazy";

        const badge = document.createElement("span");
        badge.className = "util-item-ext-badge";
        badge.textContent = `${item.origExt} → .JPG`;

        const rmBtn = document.createElement("button");
        rmBtn.type = "button";
        rmBtn.className = "util-item-remove-btn";
        rmBtn.setAttribute("aria-label", currentLang === "en" ? "Remove image" : "Xóa ảnh này");
        rmBtn.textContent = "×";
        rmBtn.addEventListener("click", () => {
          if (item.previewUrl) URL.revokeObjectURL(item.previewUrl);
          convertedItems = convertedItems.filter((x) => x.id !== item.id);
          renderConverterUI();
        });

        thumbWrap.appendChild(img);
        thumbWrap.appendChild(badge);
        thumbWrap.appendChild(rmBtn);

        const meta = document.createElement("div");
        meta.className = "util-item-meta";

        const nameEl = document.createElement("strong");
        nameEl.className = "util-item-name";
        nameEl.textContent = item.outName;
        nameEl.title = item.outName;

        const dimsEl = document.createElement("span");
        dimsEl.className = "util-item-dims";
        dimsEl.textContent = `${item.width} × ${item.height} px`;

        const sizeEl = document.createElement("span");
        sizeEl.className = "util-item-size";
        sizeEl.textContent = `${formatBytes(item.origSize)} → ${formatBytes(item.jpgSize)}`;

        meta.appendChild(nameEl);
        meta.appendChild(dimsEl);
        meta.appendChild(sizeEl);

        const dlBtn = document.createElement("button");
        dlBtn.type = "button";
        dlBtn.className = "btn-ghost-sm util-item-dl-btn";
        dlBtn.textContent = `↓ ${t("util.downloadOne")}`;
        dlBtn.addEventListener("click", () => {
          triggerBlobDownload(item.previewUrl, item.outName);
        });

        card.appendChild(thumbWrap);
        card.appendChild(meta);
        card.appendChild(dlBtn);
        gridEl.appendChild(card);
      });
    };

    const handleBatchFiles = async (fileList, { replaceAll = false } = {}) => {
      const rawFiles = Array.from(fileList || []);
      if (!rawFiles.length) return;

      const inspected = await Promise.all(
        rawFiles.map(async (file) => ({
          file,
          detected: await detectImageFormat(file)
        }))
      );
      const candidates = inspected.filter((entry) => entry.detected.accepted);
      if (!candidates.length) {
        fileInput.value = "";
        setStatus(t("util.noValidImages"), true);
        return;
      }

      const addedBytes = candidates.reduce((s, entry) => s + (entry.file.size || 0), 0);
      if (addedBytes > IMGC_MAX_BATCH_BYTES) {
        fileInput.value = "";
        setStatus(
          t("util.overLimitErr").replace("{total}", (addedBytes / (1024 * 1024)).toFixed(2)),
          true
        );
        return;
      }

      const existingBytes = replaceAll
        ? 0
        : convertedItems.reduce((s, x) => s + (x.origSize || 0), 0);
      const shouldReplace = replaceAll || existingBytes + addedBytes > IMGC_MAX_BATCH_BYTES;

      if (isBusy) return;
      isBusy = true;
      setStatus("");

      if (shouldReplace && convertedItems.length) {
        convertedItems.forEach((x) => {
          if (x.previewUrl) URL.revokeObjectURL(x.previewUrl);
        });
        convertedItems = [];
      }
      renderConverterUI();

      const quality = Math.max(0.5, Math.min(1, Number(qualityInput?.value || 0.92)));
      const bgColor = bgSelect?.value || "#ffffff";
      const usedNames = new Set(convertedItems.map((x) => x.outName.toLowerCase()));

      let okCount = 0;
      let failCount = 0;
      let completedCount = 0;
      const totalCount = candidates.length;
      const results = new Array(totalCount);

      try {
        const needsHeic = candidates.some((c) => c.detected.kind === "heic");
        const needsTiff = candidates.some((c) => c.detected.kind === "tiff" || c.detected.kind === "raw" || c.detected.kind === "svgz");
        if (needsHeic || needsTiff) {
          setProgress(
            true,
            currentLang === "en" ? "Loading image decoders..." : "Đang nạp bộ giải mã HEIC/TIFF/RAW...",
            5
          );
          await Promise.all([
            needsHeic ? ensureHeicDecoderLoaded().catch(() => null) : Promise.resolve(),
            needsTiff ? ensureTiffDecoderLoaded().catch(() => null) : Promise.resolve()
          ]);
        }

        let nextIndex = 0;
        const workerCount = Math.min(totalCount, needsHeic ? 2 : 4);
        const runWorker = async () => {
          while (nextIndex < totalCount) {
            const idx = nextIndex;
            nextIndex += 1;
            const { file: f, detected } = candidates[idx];
            setProgress(
              true,
              currentLang === "en"
                ? `Converting ${Math.min(totalCount, completedCount + 1)}/${totalCount}: ${f.name}`
                : `Đang chuyển ảnh ${Math.min(totalCount, completedCount + 1)}/${totalCount}: ${f.name}`,
              Math.max(8, Math.round((completedCount / totalCount) * 95))
            );
            try {
              const converted = await convertSingleImageToJpg(f, quality, bgColor, detected);
              converted.id = `imgc-${Date.now()}-${idx}-${Math.random().toString(36).slice(2, 6)}`;
              results[idx] = converted;
              okCount += 1;
            } catch {
              failCount += 1;
            }
            completedCount += 1;
            setProgress(
              true,
              currentLang === "en"
                ? `Converted ${completedCount}/${totalCount}`
                : `Đã xử lý ${completedCount}/${totalCount} ảnh`,
              Math.round((completedCount / totalCount) * 100)
            );
            await new Promise((r) => setTimeout(r, 0));
          }
        };

        await Promise.all(Array.from({ length: workerCount }, () => runWorker()));
        for (const item of results) {
          if (!item) continue;
          item.outName = toUniqueJpgName(item.origName, usedNames);
          convertedItems.push(item);
        }
      } finally {
        isBusy = false;
        setProgress(false);
        fileInput.value = "";
        renderConverterUI();
      }

      if (okCount === 0) {
        setStatus(t("util.noValidImages"), true);
      } else if (failCount > 0) {
        setStatus(
          t("util.partialErr")
            .replace("{ok}", String(okCount))
            .replace("{total}", String(candidates.length))
            .replace("{fail}", String(failCount)),
          true
        );
      } else {
        setStatus(
          t("util.convertedDone")
            .replace("{ok}", String(okCount))
            .replace("{total}", String(candidates.length)),
          false
        );
      }
    };

    if (qualityInput && qualityVal) {
      qualityInput.addEventListener("input", () => {
        qualityVal.textContent = `${Math.round(Number(qualityInput.value) * 100)}%`;
      });
    }

    fileInput.addEventListener("change", (e) => {
      if (e.target.files?.length) {
        handleBatchFiles(e.target.files, { replaceAll: false });
      }
    });

    const collectDroppedFiles = async (dataTransfer) => {
      const items = dataTransfer?.items ? Array.from(dataTransfer.items) : [];
      const hasEntries = items.some((it) => typeof it.webkitGetAsEntry === "function");
      if (!hasEntries) {
        return Array.from(dataTransfer?.files || []);
      }

      const walkEntry = (entry) =>
        new Promise((resolve) => {
          if (!entry) return resolve([]);
          if (entry.isFile) {
            entry.file(
              (f) => resolve([f]),
              () => resolve([])
            );
          } else if (entry.isDirectory) {
            const reader = entry.createReader();
            const allEntries = [];
            const readBatch = () => {
              reader.readEntries(
                async (batch) => {
                  if (!batch.length) {
                    const nested = await Promise.all(allEntries.map(walkEntry));
                    resolve(nested.flat());
                  } else {
                    allEntries.push(...batch);
                    readBatch();
                  }
                },
                () => resolve([])
              );
            };
            readBatch();
          } else {
            resolve([]);
          }
        });

      const entries = items
        .map((it) => (typeof it.webkitGetAsEntry === "function" ? it.webkitGetAsEntry() : null))
        .filter(Boolean);
      if (!entries.length) {
        return Array.from(dataTransfer?.files || []);
      }
      const nested = await Promise.all(entries.map(walkEntry));
      return nested.flat();
    };

    if (dropzone) {
      ["dragenter", "dragover"].forEach((evt) => {
        dropzone.addEventListener(evt, (e) => {
          e.preventDefault();
          dropzone.classList.add("is-dragover");
        });
      });
      ["dragleave", "drop"].forEach((evt) => {
        dropzone.addEventListener(evt, (e) => {
          e.preventDefault();
          dropzone.classList.remove("is-dragover");
        });
      });
      dropzone.addEventListener("drop", async (e) => {
        const files = await collectDroppedFiles(e.dataTransfer);
        if (files?.length) {
          handleBatchFiles(files, { replaceAll: false });
        }
      });
      dropzone.addEventListener("paste", (e) => {
        const clipFiles = e.clipboardData?.files;
        if (clipFiles?.length) {
          e.preventDefault();
          handleBatchFiles(clipFiles, { replaceAll: false });
        }
      });
    }

    if (reconvertBtn) {
      reconvertBtn.addEventListener("click", () => {
        if (!convertedItems.length || isBusy) return;
        const rawFiles = convertedItems.map((x) => x.sourceFile).filter(Boolean);
        if (rawFiles.length) {
          handleBatchFiles(rawFiles, { replaceAll: true });
        }
      });
    }

    if (clearBtn) {
      clearBtn.addEventListener("click", () => {
        if (isBusy) return;
        convertedItems.forEach((x) => {
          if (x.previewUrl) URL.revokeObjectURL(x.previewUrl);
        });
        convertedItems = [];
        setStatus("");
        renderConverterUI();
      });
    }

    if (downloadAllBtn) {
      downloadAllBtn.addEventListener("click", async () => {
        if (!convertedItems.length) return;
        if (convertedItems.length === 1) {
          triggerBlobDownload(convertedItems[0].previewUrl, convertedItems[0].outName);
          return;
        }
        downloadAllBtn.disabled = true;
        setProgress(true, t("util.zipping"), 60);
        try {
          const zipBlob = await buildZipArchiveBlob(
            convertedItems.map((it) => ({ name: it.outName, blob: it.jpgBlob }))
          );
          const todayTag = formatDateYMD(new Date()).replace(/-/g, "");
          triggerBlobDownload(zipBlob, `quockhang-anh-jpg-${todayTag}.zip`);
        } finally {
          downloadAllBtn.disabled = false;
          setProgress(false);
        }
      });
    }

    if (downloadEachBtn) {
      downloadEachBtn.addEventListener("click", () => {
        convertedItems.forEach((it, idx) => {
          window.setTimeout(() => {
            triggerBlobDownload(it.previewUrl, it.outName);
          }, idx * 180);
        });
      });
    }

    renderConverterUI();
    onLanguageChangedCallbacks.push(() => {
      renderConverterUI();
    });
  }

  function initHeroLiveMood() {
    const moodEl = document.getElementById("hero-live-mood");
    if (!moodEl) return;

    const updateMood = () => {
      const now = new Date();
      const hour = now.getHours();
      const hhmm = `${String(hour).padStart(2, "0")}:${String(now.getMinutes()).padStart(2, "0")}`;
      if (currentLang === "en") {
        const slot =
          hour < 12 ? "Morning sketch & coffee" : hour < 18 ? "Building clean UI in Saigon" : "Late-night craft mode";
        moodEl.textContent = `${hhmm} · ${slot}`;
      } else {
        const slot =
          hour < 12
            ? "Sáng cà phê & lên ý tưởng mới"
            : hour < 18
              ? "Đang tinh chỉnh giao diện tại Sài Gòn"
              : "Góc tối tập trung · Code thủ công";
        moodEl.textContent = `${hhmm} · ${slot}`;
      }
    };

    updateMood();
    if (typeof window.setInterval === "function") {
      window.setInterval(updateMood, 60000);
    }
    onLanguageChangedCallbacks.push(updateMood);
  }

  function initCreative3DEffects() {
    const prefersReduced = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const isMobileView = () =>
      document.documentElement.getAttribute("data-device") === "mobile" || window.innerWidth <= 820;

    // 1. Scroll 3D Unfold Reveals
    const revealSelectors =
      ".section-head-split, .section-header-center, .today-alert-banner, .calendar-book-card, .planner-form-card, .planner-board-card, .cashflow-form-card, .cashflow-board-card, .util-studio-card, .about-profile-card, .about-skill-card, .journey-card, .app-card, .interest-accordion-item, .contact-form-container";
    const revealNodes = Array.from(document.querySelectorAll(revealSelectors));
    revealNodes.forEach((node) => {
      if (node && node.setAttribute) node.setAttribute("data-reveal-3d", "1");
    });

    if (!prefersReduced && typeof window.IntersectionObserver === "function" && !isMobileView()) {
      const observer = new window.IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              entry.target.classList.add("is-revealed");
              if (typeof observer.unobserve === "function") {
                observer.unobserve(entry.target);
              }
            }
          });
        },
        { threshold: 0.08, rootMargin: "0px 0px -36px 0px" }
      );
      revealNodes.forEach((node) => observer.observe(node));
    } else {
      revealNodes.forEach((node) => node.classList && node.classList.add("is-revealed"));
    }

    if (prefersReduced) return;

    // 2. Hero Interactive 3D Depth Stage (Portrait + Orbiting Studio Cards)
    const heroSection = document.getElementById("hero");
    const portraitStage = document.getElementById("hero-portrait-stage");
    if (heroSection && portraitStage && portraitStage.style) {
      let targetRx = 0;
      let targetRy = 0;
      let curRx = 0;
      let curRy = 0;
      let stageRaf = 0;

      const tickStage = () => {
        stageRaf = 0;
        if (isMobileView()) {
          portraitStage.style.setProperty("--stage-rx", "0deg");
          portraitStage.style.setProperty("--stage-ry", "0deg");
          return;
        }
        curRx += (targetRx - curRx) * 0.12;
        curRy += (targetRy - curRy) * 0.12;
        portraitStage.style.setProperty("--stage-rx", `${curRx.toFixed(2)}deg`);
        portraitStage.style.setProperty("--stage-ry", `${curRy.toFixed(2)}deg`);
        if (Math.abs(targetRx - curRx) > 0.04 || Math.abs(targetRy - curRy) > 0.04) {
          stageRaf = window.requestAnimationFrame(tickStage);
        }
      };

      heroSection.addEventListener("pointermove", (e) => {
        if (isMobileView()) return;
        const rect = heroSection.getBoundingClientRect();
        if (!rect.width || !rect.height) return;
        const nx = (e.clientX - rect.left) / rect.width - 0.5;
        const ny = (e.clientY - rect.top) / rect.height - 0.5;
        targetRx = -ny * 10;
        targetRy = nx * 13;
        if (!stageRaf) stageRaf = window.requestAnimationFrame(tickStage);
      });

      heroSection.addEventListener("pointerleave", () => {
        targetRx = 0;
        targetRy = 0;
        if (!stageRaf) stageRaf = window.requestAnimationFrame(tickStage);
      });
    }

    // 3. Interactive 3D Pointer Tilt + Specular Light Glint on Showcase Cards
    const tiltTargets = Array.from(
      document.querySelectorAll(
        ".about-profile-card, .pst-img, .app-card, .p-stat-card, .cf-kpi-card, .journey-card, .about-skill-card, .util-studio-card"
      )
    );
    tiltTargets.forEach((card) => {
      if (!card || !card.setAttribute) return;
      const isLarge = card.classList.contains("util-studio-card") || card.classList.contains("about-profile-card");
      const maxDeg = isLarge ? 4.5 : 8;
      card.setAttribute("data-tilt-3d", "1");

      card.addEventListener("pointermove", (e) => {
        if (isMobileView() || e.pointerType === "touch") return;
        const rect = card.getBoundingClientRect();
        if (!rect.width || !rect.height) return;
        const px = (e.clientX - rect.left) / rect.width;
        const py = (e.clientY - rect.top) / rect.height;
        const rx = (0.5 - py) * maxDeg * 2;
        const ry = (px - 0.5) * maxDeg * 2;
        card.classList.add("is-tilting");
        card.style.setProperty("--mx", `${(px * 100).toFixed(1)}%`);
        card.style.setProperty("--my", `${(py * 100).toFixed(1)}%`);
        card.style.transform = `perspective(1000px) rotateX(${rx.toFixed(2)}deg) rotateY(${ry.toFixed(2)}deg) translateZ(8px)`;
      });

      card.addEventListener("pointerleave", () => {
        card.classList.remove("is-tilting");
        card.style.transform = "";
      });
    });

    // 4. Lightweight 3D Ocean Wave Grid + Rotating Geometric Polyhedron Canvas
    const canvas = document.getElementById("hero-3d-canvas");
    if (!canvas || typeof canvas.getContext !== "function") return;
    const ctx = canvas.getContext("2d");
    if (
      !ctx ||
      typeof ctx.save !== "function" ||
      typeof ctx.beginPath !== "function" ||
      typeof ctx.arc !== "function" ||
      typeof canvas.getBoundingClientRect !== "function"
    ) {
      return;
    }

    let canvasVisible = true;
    if (typeof window.IntersectionObserver === "function" && heroSection) {
      const heroVisObs = new window.IntersectionObserver(
        (entries) => {
          canvasVisible = Boolean(entries[0]?.isIntersecting);
        },
        { threshold: 0.02 }
      );
      heroVisObs.observe(heroSection);
    }

    let cw = 0;
    let ch = 0;
    let dpr = 1;
    const resizeCanvas = () => {
      if (!heroSection) return;
      const rect = heroSection.getBoundingClientRect();
      dpr = Math.min(window.devicePixelRatio || 1, 1.75);
      cw = Math.max(320, Math.round(rect.width || window.innerWidth || 1280));
      ch = Math.max(420, Math.round(rect.height || window.innerHeight || 720));
      canvas.width = Math.round(cw * dpr);
      canvas.height = Math.round(ch * dpr);
    };
    resizeCanvas();
    window.addEventListener("resize", resizeCanvas);

    let pointerX = 0;
    let pointerY = 0;
    if (heroSection) {
      heroSection.addEventListener("pointermove", (e) => {
        const rect = heroSection.getBoundingClientRect();
        if (!rect.width || !rect.height) return;
        pointerX = ((e.clientX - rect.left) / rect.width - 0.5) * 2;
        pointerY = ((e.clientY - rect.top) / rect.height - 0.5) * 2;
      });
    }

    // Build 3D icosahedral-like crystal vertices (octahedron + inner diamond prism)
    const octVerts = [
      [0, -1.25, 0],
      [1.05, 0, 0],
      [0, 0, 1.05],
      [-1.05, 0, 0],
      [0, 0, -1.05],
      [0, 1.25, 0]
    ];
    const octEdges = [
      [0, 1], [0, 2], [0, 3], [0, 4],
      [5, 1], [5, 2], [5, 3], [5, 4],
      [1, 2], [2, 3], [3, 4], [4, 1]
    ];

    let startTs = Date.now();
    let lastDrawTs = 0;

    const draw3DFrame = (nowTs) => {
      window.requestAnimationFrame(draw3DFrame);
      if (isMobileView() || !canvasVisible || document.hidden) return;
      if (nowTs - lastDrawTs < 28) return; // Smooth ~35fps cap for low CPU/GPU overhead
      lastDrawTs = nowTs;

      const tSec = (Date.now() - startTs) * 0.001;
      const isDark = document.documentElement.getAttribute("data-theme") === "dark";

      ctx.save();
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, cw, ch);

      // Part A: Undulating 3D Ocean Wave Lattice at bottom half
      const cols = 22;
      const rows = 11;
      const fov = 560;
      const camYaw = pointerX * 0.14;
      const camPitch = 0.42 + pointerY * 0.08;
      const cosY = Math.cos(camYaw);
      const sinY = Math.sin(camYaw);
      const cosP = Math.cos(camPitch);
      const sinP = Math.sin(camPitch);

      const projectedRows = [];
      for (let r = 0; r < rows; r += 1) {
        const linePts = [];
        const zWorld = 240 + r * 68;
        for (let c = 0; c < cols; c += 1) {
          const xWorld = (c - (cols - 1) / 2) * 86;
          const waveY =
            Math.sin(c * 0.45 + tSec * 1.45) * 26 +
            Math.cos(r * 0.62 - tSec * 1.15) * 18;
          const yWorld = 185 + waveY;

          // Rotate Y then X
          const rx = xWorld * cosY - zWorld * sinY;
          const rz1 = xWorld * sinY + zWorld * cosY;
          const ry = yWorld * cosP - rz1 * sinP;
          const rz = yWorld * sinP + rz1 * cosP + 160;

          if (rz > 40) {
            const scale = fov / rz;
            linePts.push({
              sx: cw * 0.52 + rx * scale,
              sy: ch * 0.52 + ry * scale,
              depth: 1 - Math.min(0.85, r / rows),
              crest: waveY
            });
          } else {
            linePts.push(null);
          }
        }
        projectedRows.push(linePts);
      }

      ctx.lineWidth = 1;
      for (let r = 0; r < rows; r += 1) {
        const rowPts = projectedRows[r];
        ctx.beginPath();
        let started = false;
        for (let c = 0; c < cols; c += 1) {
          const p = rowPts[c];
          if (!p) {
            started = false;
            continue;
          }
          if (!started) {
            ctx.moveTo(p.sx, p.sy);
            started = true;
          } else {
            ctx.lineTo(p.sx, p.sy);
          }
        }
        const alpha = (0.045 + (1 - r / rows) * 0.14).toFixed(3);
        ctx.strokeStyle = isDark
          ? `rgba(56, 189, 248, ${alpha})`
          : `rgba(3, 105, 161, ${alpha})`;
        ctx.stroke();

        for (let c = 0; c < cols; c += 1) {
          const p = rowPts[c];
          if (!p) continue;
          const isWarm = (c + r) % 7 === 0 && p.crest > 10;
          const dotAlpha = Math.min(0.75, 0.16 + p.depth * 0.45);
          ctx.fillStyle = isWarm
            ? isDark
              ? `rgba(251, 146, 60, ${dotAlpha})`
              : `rgba(234, 88, 12, ${dotAlpha})`
            : isDark
              ? `rgba(45, 212, 191, ${dotAlpha * 0.85})`
              : `rgba(14, 165, 233, ${dotAlpha * 0.85})`;
          ctx.beginPath();
          ctx.arc(p.sx, p.sy, isWarm ? 2.4 : 1.5, 0, Math.PI * 2);
          ctx.fill();
        }
      }

      // Part B: 3D Rotating Crystal Wireframe floating behind Hero Right
      const cx = cw * 0.82 - pointerX * 22;
      const cy = ch * 0.25 - pointerY * 14 + Math.sin(tSec * 1.4) * 10;
      const rotA = tSec * 0.55 + pointerX * 0.4;
      const rotB = tSec * 0.38 + pointerY * 0.3;
      const crystalSize = Math.min(cw, ch) * 0.13;
      const projV = octVerts.map(([vx, vy, vz]) => {
        const x1 = vx * Math.cos(rotA) - vz * Math.sin(rotA);
        const z1 = vx * Math.sin(rotA) + vz * Math.cos(rotA);
        const y2 = vy * Math.cos(rotB) - z1 * Math.sin(rotB);
        const z2 = vy * Math.sin(rotB) + z1 * Math.cos(rotB) + 4.2;
        const sc = (crystalSize * 3.6) / z2;
        return [cx + x1 * sc, cy + y2 * sc, z2];
      });

      ctx.lineWidth = 1.35;
      octEdges.forEach(([i, j], idx) => {
        const a = projV[i];
        const b = projV[j];
        ctx.strokeStyle = idx % 3 === 0
          ? isDark
            ? "rgba(251, 146, 60, 0.34)"
            : "rgba(234, 88, 12, 0.28)"
          : isDark
            ? "rgba(56, 189, 248, 0.36)"
            : "rgba(3, 105, 161, 0.26)";
        ctx.beginPath();
        ctx.moveTo(a[0], a[1]);
        ctx.lineTo(b[0], b[1]);
        ctx.stroke();
      });

      projV.forEach(([vx, vy], idx) => {
        ctx.fillStyle = idx === 0 || idx === 5
          ? isDark
            ? "rgba(251, 146, 60, 0.72)"
            : "rgba(234, 88, 12, 0.68)"
          : isDark
            ? "rgba(125, 211, 252, 0.72)"
            : "rgba(2, 132, 199, 0.65)";
        ctx.beginPath();
        ctx.arc(vx, vy, 2.8, 0, Math.PI * 2);
        ctx.fill();
      });

      ctx.restore();
    };

    window.requestAnimationFrame(draw3DFrame);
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
    initHeroLiveMood();
    initSchedulePlanner();
    initCashFlowManager();
    initBatchImageConverter();
    initStickyDeckAndParallax();
    initCreative3DEffects();
    initProjectFilters();
    initPortfolioModals();
    initCopyEmail();
    initContactForm();
    initFooterYear();
    workspaceSync.start();
  });
})();
