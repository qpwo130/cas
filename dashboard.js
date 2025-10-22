// سكريبت الصفحة الرئيسية لبنك مسقط

// العناصر الرئيسية
const menuToggle = document.getElementById('menuToggle');
const sidebar = document.getElementById('sidebar');
const mainContent = document.getElementById('mainContent');
const userBtn = document.getElementById('userBtn');
const userDropdown = document.getElementById('userDropdown');
const notificationBtn = document.getElementById('notificationBtn');
const modalOverlay = document.getElementById('modalOverlay');
const modalClose = document.getElementById('modalClose');

// بيانات تجريبية للحسابات
const accountsData = [
    {
        id: 1,
        type: 'savings',
        name: 'حساب توفير',
        balance: 15000.50,
        currency: 'ر.ع',
        number: '****5678',
        icon: 'fas fa-piggy-bank'
    },
    {
        id: 2,
        type: 'current',
        name: 'حساب جاري',
        balance: 8750.25,
        currency: 'ر.ع',
        number: '****4321',
        icon: 'fas fa-university'
    }
];

// بيانات تجريبية للمعاملات
const transactionsData = [
    {
        id: 1,
        type: 'إيداع نقدي',
        amount: 500.00,
        currency: 'ر.ع',
        description: 'إيداع في فرع مسقط الرئيسي',
        date: 'اليوم، 10:30 ص',
        icon: 'fas fa-arrow-down',
        color: 'income'
    },
    {
        id: 2,
        type: 'سحب نقدي',
        amount: -200.00,
        currency: 'ر.ع',
        description: 'سحب من صراف آلي',
        date: 'أمس، 3:45 م',
        icon: 'fas fa-arrow-up',
        color: 'expense'
    },
    {
        id: 3,
        type: 'تحويل داخلي',
        amount: -150.00,
        currency: 'ر.ع',
        description: 'تحويل إلى حساب التوفير',
        date: 'أمس، 9:20 ص',
        icon: 'fas fa-exchange-alt',
        color: 'transfer'
    }
];

// بيانات تجريبية للإشعارات
const notificationsData = [
    {
        id: 1,
        title: 'تحديث أمني مهم',
        message: 'تم تحديث إجراءات الأمان في التطبيق. يرجى مراجعة الإعدادات.',
        time: 'منذ ساعتين',
        icon: 'fas fa-info-circle',
        type: 'info'
    },
    {
        id: 2,
        title: 'عرض خاص لك',
        message: 'احصل على نقاط مكافآت إضافية عند استخدام بطاقتك هذا الشهر.',
        time: 'منذ يوم واحد',
        icon: 'fas fa-gift',
        type: 'offer'
    }
];

// بيانات تجريبية للإحصائيات
const statsData = [
    {
        id: 1,
        value: '2,450 ر.ع',
        label: 'إجمالي الإيداع',
        icon: 'fas fa-arrow-up',
        color: 'success'
    },
    {
        id: 2,
        value: '1,800 ر.ع',
        label: 'إجمالي السحب',
        icon: 'fas fa-arrow-down',
        color: 'error'
    },
    {
        id: 3,
        value: '12',
        label: 'عدد المعاملات',
        icon: 'fas fa-exchange-alt',
        color: 'primary'
    },
    {
        id: 4,
        value: '156',
        label: 'نقاط المكافآت',
        icon: 'fas fa-trophy',
        color: 'warning'
    }
];

// دوال مساعدة
const utils = {
    // تنسيق المبلغ المالي
    formatCurrency: (amount, currency = 'ر.ع') => {
        return `${amount.toLocaleString('ar-OM')} ${currency}`;
    },

    // تنسيق التاريخ
    formatDate: (dateString) => {
        const date = new Date(dateString);
        return date.toLocaleDateString('ar-OM', {
            month: 'short',
            day: 'numeric',
            hour: 'numeric',
            minute: 'numeric'
        });
    },

    // إنشاء عنصر HTML
    createElement: (tag, className, content = '') => {
        const element = document.createElement(tag);
        if (className) element.className = className;
        if (content) element.textContent = content;
        return element;
    },

    // إضافة تأثير التحميل
    showLoading: (element) => {
        element.style.opacity = '0.7';
        element.style.pointerEvents = 'none';
    },

    // إزالة تأثير التحميل
    hideLoading: (element) => {
        element.style.opacity = '1';
        element.style.pointerEvents = 'auto';
    }
};

// تحكم في القائمة الجانبية
function toggleSidebar() {
    sidebar.classList.toggle('show');
    mainContent.classList.toggle('full-width');

    if (window.innerWidth <= 1024) {
        if (sidebar.classList.contains('show')) {
            sidebar.style.transform = 'translateX(0)';
        } else {
            sidebar.style.transform = 'translateX(100%)';
        }
    }
}

// تحكم في القائمة المنسدلة للمستخدم
function toggleUserDropdown() {
    userDropdown.classList.toggle('show');
}

// تحكم في النافذة المنبثقة للإشعارات
function showNotificationModal() {
    modalOverlay.classList.add('show');
}

// إغلاق النافذة المنبثقة
function closeModal() {
    modalOverlay.classList.remove('show');
}

// عرض بيانات الحسابات
function renderAccounts() {
    const accountsGrid = document.querySelector('.accounts-grid');

    accountsData.forEach((account, index) => {
        const accountCard = utils.createElement('div', `account-card ${account.type}`);
        accountCard.style.animationDelay = `${index * 0.1}s`;

        accountCard.innerHTML = `
            <div class="card-header">
                <i class="${account.icon}"></i>
                <span class="account-type">${account.name}</span>
            </div>
            <div class="account-balance">
                <span class="balance-amount">${account.balance.toLocaleString('ar-OM')}</span>
                <span class="balance-currency">${account.currency}</span>
            </div>
            <div class="account-number">${account.number}</div>
            <div class="card-actions">
                <button class="card-action-btn" onclick="handleAccountAction('deposit', ${account.id})">
                    <i class="fas fa-arrow-up"></i>
                    إيداع
                </button>
                <button class="card-action-btn" onclick="handleAccountAction('withdraw', ${account.id})">
                    <i class="fas fa-arrow-down"></i>
                    سحب
                </button>
            </div>
        `;

        accountsGrid.appendChild(accountCard);
    });
}

// عرض المعاملات الأخيرة
function renderTransactions() {
    const transactionsList = document.querySelector('.transactions-list');

    transactionsData.forEach((transaction, index) => {
        const transactionItem = utils.createElement('div', 'transaction-item');
        transactionItem.style.animationDelay = `${index * 0.1}s`;

        const amountClass = transaction.amount > 0 ? 'positive' : 'negative';
        const amountSign = transaction.amount > 0 ? '+' : '';

        transactionItem.innerHTML = `
            <div class="transaction-icon ${transaction.color}">
                <i class="${transaction.icon}"></i>
            </div>
            <div class="transaction-info">
                <div class="transaction-header">
                    <span class="transaction-type">${transaction.type}</span>
                    <span class="transaction-amount ${amountClass}">${amountSign}${utils.formatCurrency(Math.abs(transaction.amount))}</span>
                </div>
                <div class="transaction-details">
                    <span class="transaction-description">${transaction.description}</span>
                    <span class="transaction-date">${transaction.date}</span>
                </div>
            </div>
        `;

        transactionsList.appendChild(transactionItem);
    });
}

// عرض الإشعارات
function renderNotifications() {
    const notificationsList = document.querySelector('.notifications-list');

    notificationsData.forEach((notification, index) => {
        const notificationItem = utils.createElement('div', 'notification-item');
        notificationItem.style.animationDelay = `${index * 0.1}s`;

        notificationItem.innerHTML = `
            <div class="notification-icon">
                <i class="${notification.icon}"></i>
            </div>
            <div class="notification-content">
                <h4 class="notification-title">${notification.title}</h4>
                <p class="notification-message">${notification.message}</p>
                <span class="notification-time">${notification.time}</span>
            </div>
        `;

        notificationsList.appendChild(notificationItem);
    });
}

// عرض الإحصائيات
function renderStats() {
    const statsGrid = document.querySelector('.stats-grid');

    statsData.forEach((stat, index) => {
        const statCard = utils.createElement('div', 'stat-card');
        statCard.style.animationDelay = `${index * 0.1}s`;

        statCard.innerHTML = `
            <div class="stat-icon">
                <i class="${stat.icon}"></i>
            </div>
            <div class="stat-info">
                <span class="stat-value">${stat.value}</span>
                <span class="stat-label">${stat.label}</span>
            </div>
        `;

        statsGrid.appendChild(statCard);
    });
}

// معالجة أحداث القائمة المنسدلة للمستخدم
function handleUserDropdownAction(action) {
    switch(action) {
        case 'profile':
            showProfileModal();
            break;
        case 'settings':
            showSettingsModal();
            break;
        case 'help':
            showHelpModal();
            break;
        case 'logout':
            handleLogout();
            break;
    }
}

// عرض نافذة الملف الشخصي
function showProfileModal() {
    const user = currentUser || {
        name: 'أحمد محمد',
        email: 'ahmed.mohammed@example.com',
        phone: '+968 91234567',
        accountNumber: '****5678',
        joinDate: 'يناير 2020',
        totalBalance: '23,750.75 ر.ع',
        points: 156
    };

    showModal('الملف الشخصي', `
        <div class="profile-modal">
            <div class="profile-header">
                <div class="profile-avatar">
                    <i class="fas fa-user"></i>
                </div>
                <h3 class="profile-name">${currentUser.name}</h3>
                <p class="profile-email">${currentUser.email}</p>
            </div>

            <div class="profile-info">
                <div class="info-group">
                    <label>رقم الهاتف:</label>
                    <p>${currentUser.phone}</p>
                </div>

                <div class="info-group">
                    <label>رقم الحساب:</label>
                    <p>${currentUser.accountNumber}</p>
                </div>

                <div class="info-group">
                    <label>تاريخ الانضمام:</label>
                    <p>${currentUser.joinDate}</p>
                </div>

                <div class="info-group">
                    <label>إجمالي الرصيد:</label>
                    <p class="balance-text">${currentUser.totalBalance}</p>
                </div>

                <div class="info-group">
                    <label>نقاط المكافآت:</label>
                    <p class="points-text">${currentUser.points} نقطة</p>
                </div>
            </div>

            <div class="profile-actions">
                <button class="btn primary" onclick="editProfile()">
                    <i class="fas fa-edit"></i>
                    تعديل البيانات
                </button>
                <button class="btn secondary" onclick="closeModal()">
                    إغلاق
                </button>
            </div>
        </div>
    `);
}

// عرض نافذة الإعدادات
function showSettingsModal() {
    const currentSettings = {
        notifications: true,
        biometric: false,
        language: 'العربية',
        currency: 'ر.ع',
        theme: 'فاتح'
    };

    showModal('الإعدادات', `
        <div class="settings-modal">
            <div class="setting-group">
                <div class="setting-item">
                    <div class="setting-info">
                        <label>الإشعارات</label>
                        <p>تفعيل إشعارات المعاملات والعروض</p>
                    </div>
                    <label class="toggle-switch">
                        <input type="checkbox" id="notificationsToggle" ${currentSettings.notifications ? 'checked' : ''}>
                        <span class="slider"></span>
                    </label>
                </div>

                <div class="setting-item">
                    <div class="setting-info">
                        <label>البصمة والوجه</label>
                        <p>تسجيل الدخول بالبصمة أو الوجه</p>
                    </div>
                    <label class="toggle-switch">
                        <input type="checkbox" id="biometricToggle" ${currentSettings.biometric ? 'checked' : ''}>
                        <span class="slider"></span>
                    </label>
                </div>
            </div>

            <div class="setting-group">
                <div class="setting-item">
                    <div class="setting-info">
                        <label>اللغة</label>
                        <p>لغة واجهة التطبيق</p>
                    </div>
                    <select class="setting-select" id="languageSelect">
                        <option value="ar" ${currentSettings.language === 'العربية' ? 'selected' : ''}>العربية</option>
                        <option value="en" ${currentSettings.language === 'English' ? 'selected' : ''}>English</option>
                    </select>
                </div>

                <div class="setting-item">
                    <div class="setting-info">
                        <label>العملة</label>
                        <p>العملة الافتراضية للعرض</p>
                    </div>
                    <select class="setting-select" id="currencySelect">
                        <option value="omr" ${currentSettings.currency === 'ر.ع' ? 'selected' : ''}>الريال العماني (ر.ع)</option>
                        <option value="usd" ${currentSettings.currency === 'USD' ? 'selected' : ''}>الدولار الأمريكي (USD)</option>
                        <option value="eur" ${currentSettings.currency === 'EUR' ? 'selected' : ''}>اليورو (EUR)</option>
                    </select>
                </div>

                <div class="setting-item">
                    <div class="setting-info">
                        <label>المظهر</label>
                        <p>مظهر واجهة التطبيق</p>
                    </div>
                    <select class="setting-select" id="themeSelect">
                        <option value="light" ${currentSettings.theme === 'فاتح' ? 'selected' : ''}>فاتح</option>
                        <option value="dark" ${currentSettings.theme === 'داكن' ? 'selected' : ''}>داكن</option>
                        <option value="auto" ${currentSettings.theme === 'تلقائي' ? 'selected' : ''}>تلقائي</option>
                    </select>
                </div>
            </div>

            <div class="settings-actions">
                <button class="btn primary" onclick="saveSettings()">
                    <i class="fas fa-save"></i>
                    حفظ الإعدادات
                </button>
                <button class="btn secondary" onclick="closeModal()">
                    إلغاء
                </button>
            </div>
        </div>
    `);
}

// عرض نافذة المساعدة
function showHelpModal() {
    showModal('المساعدة والدعم', `
        <div class="help-modal">
            <div class="help-section">
                <h4><i class="fas fa-question-circle"></i> الأسئلة الشائعة</h4>
                <div class="faq-list">
                    <div class="faq-item">
                        <h5>كيفية تحويل الأموال؟</h5>
                        <p>يمكنك التحويل من خلال قسم "التحويلات" في القائمة الجانبية، أو استخدام خدمة التحويل السريع في الصفحة الرئيسية.</p>
                    </div>
                    <div class="faq-item">
                        <h5>كيفية دفع الفواتير؟</h5>
                        <p>اختر خدمة "الفواتير" من القائمة الجانبية، ثم اختر نوع الفاتورة وأدخل رقم الفاتورة.</p>
                    </div>
                    <div class="faq-item">
                        <h5>كيفية إيقاف البطاقة المفقودة؟</h5>
                        <p>اذهب إلى قسم "البطاقات" واختر البطاقة المراد إيقافها، ثم اختر "إيقاف مؤقت".</p>
                    </div>
                </div>
            </div>

            <div class="help-section">
                <h4><i class="fas fa-phone"></i> التواصل معنا</h4>
                <div class="contact-info">
                    <div class="contact-item">
                        <i class="fas fa-phone"></i>
                        <div>
                            <strong>هاتف الدعم:</strong>
                            <p>24756666</p>
                        </div>
                    </div>
                    <div class="contact-item">
                        <i class="fas fa-envelope"></i>
                        <div>
                            <strong>البريد الإلكتروني:</strong>
                            <p>support@bankmuscat.com</p>
                        </div>
                    </div>
                    <div class="contact-item">
                        <i class="fas fa-map-marker-alt"></i>
                        <div>
                            <strong>العنوان:</strong>
                            <p>مسقط، سلطنة عمان</p>
                        </div>
                    </div>
                </div>
            </div>

            <div class="help-actions">
                <button class="btn primary" onclick="contactSupport()">
                    <i class="fas fa-headset"></i>
                    بدء محادثة
                </button>
                <button class="btn secondary" onclick="closeModal()">
                    إغلاق
                </button>
            </div>
        </div>
    `);
}

// عرض نافذة مسح الكود
function showQRScanner() {
    showModal('مسح الكود', `
        <div class="qr-scanner-modal">
            <div class="scanner-header">
                <h4><i class="fas fa-qrcode"></i> مسح رمز QR</h4>
                <p>وجه الكاميرا نحو رمز QR للدفع أو التحويل</p>
            </div>

            <div class="scanner-container">
                <div class="scanner-box" id="qrScannerBox">
                    <div class="scanner-overlay">
                        <div class="scanner-frame"></div>
                    </div>
                    <video id="qrVideo" playsinline muted></video>
                    <canvas id="qrCanvas" style="display: none;"></canvas>
                </div>
                <div class="scanner-status" id="scannerStatus">
                    <i class="fas fa-camera"></i>
                    <p>جاري تشغيل الكاميرا...</p>
                </div>
            </div>

            <div class="scanner-actions">
                <button class="btn secondary" onclick="toggleCamera()">
                    <i class="fas fa-sync-alt"></i>
                    تبديل الكاميرا
                </button>
                <button class="btn secondary" onclick="closeModal()">
                    إلغاء
                </button>
            </div>
        </div>
    `);

    // بدء مسح QR بعد عرض النافذة
    setTimeout(() => {
        startQRScanner();
    }, 500);
}

// عرض نافذة السجل التفصيلي
function showTransactionHistory() {
    showModal('سجل المعاملات', `
        <div class="history-modal">
            <div class="history-filters">
                <div class="filter-group">
                    <label>نوع المعاملة:</label>
                    <select class="filter-select" id="transactionTypeFilter">
                        <option value="all">جميع المعاملات</option>
                        <option value="income">الإيداعات</option>
                        <option value="expense">السحوبات</option>
                        <option value="transfer">التحويلات</option>
                    </select>
                </div>
                <div class="filter-group">
                    <label>الفترة:</label>
                    <select class="filter-select" id="periodFilter">
                        <option value="week">أسبوع</option>
                        <option value="month">شهر</option>
                        <option value="3months">3 أشهر</option>
                        <option value="year">سنة</option>
                    </select>
                </div>
                <button class="btn primary" onclick="filterTransactions()">
                    <i class="fas fa-search"></i>
                    فلترة
                </button>
            </div>

            <div class="history-list" id="historyList">
                ${generateTransactionHistory()}
            </div>

            <div class="history-summary">
                <div class="summary-item">
                    <span class="summary-label">إجمالي الإيداع:</span>
                    <span class="summary-value income">+2,450.00 ر.ع</span>
                </div>
                <div class="summary-item">
                    <span class="summary-label">إجمالي السحب:</span>
                    <span class="summary-value expense">-1,800.00 ر.ع</span>
                </div>
                <div class="summary-item">
                    <span class="summary-label">صافي التغيير:</span>
                    <span class="summary-value positive">+650.00 ر.ع</span>
                </div>
            </div>
        </div>
    `);
}

// دوال مساعدة للوظائف الجديدة
function editProfile() {
    showToast('سيتم إضافة خاصية تعديل البيانات قريباً', 'info');
}

function saveSettings() {
    const notifications = document.getElementById('notificationsToggle').checked;
    const biometric = document.getElementById('biometricToggle').checked;
    const language = document.getElementById('languageSelect').value;
    const currency = document.getElementById('currencySelect').value;
    const theme = document.getElementById('themeSelect').value;

    utils.showLoading(document.querySelector('.modal'));

    setTimeout(() => {
        utils.hideLoading(document.querySelector('.modal'));
        closeModal();
        showToast('تم حفظ الإعدادات بنجاح', 'success');
    }, 1000);
}

function contactSupport() {
    window.open('tel:+96824756666');
}

function handleLogout() {
    if (confirm('هل أنت متأكد من تسجيل الخروج؟')) {
        // تنظيف بيانات المستخدم
        localStorage.removeItem('currentUser');
        localStorage.removeItem('isLoggedIn');

        showToast('تم تسجيل الخروج بنجاح', 'success');

        // إعادة توجيه لصفحة تسجيل الدخول بعد تأخير قصير
        setTimeout(() => {
            window.location.href = 'login.html';
        }, 1500);
    }
}

function generateTransactionHistory() {
    const historyData = [
        { type: 'إيداع نقدي', amount: 500, date: 'اليوم، 10:30 ص', description: 'إيداع في فرع مسقط الرئيسي' },
        { type: 'سحب نقدي', amount: -200, date: 'أمس، 3:45 م', description: 'سحب من صراف آلي' },
        { type: 'تحويل داخلي', amount: -150, date: 'أمس، 9:20 ص', description: 'تحويل إلى حساب التوفير' },
        { type: 'إيداع نقدي', amount: 1000, date: '2 أيام، 2:15 م', description: 'إيداع من خلال التطبيق' },
        { type: 'دفع فاتورة', amount: -75, date: '3 أيام، 11:45 ص', description: 'دفع فاتورة الكهرباء' }
    ];

    return historyData.map(transaction => `
        <div class="history-item">
            <div class="history-icon ${transaction.amount > 0 ? 'income' : 'expense'}">
                <i class="fas fa-${transaction.amount > 0 ? 'arrow-down' : 'arrow-up'}"></i>
            </div>
            <div class="history-info">
                <div class="history-header">
                    <span class="history-type">${transaction.type}</span>
                    <span class="history-amount ${transaction.amount > 0 ? 'positive' : 'negative'}">
                        ${transaction.amount > 0 ? '+' : ''}${utils.formatCurrency(Math.abs(transaction.amount))}
                    </span>
                </div>
                <div class="history-details">
                    <span class="history-description">${transaction.description}</span>
                    <span class="history-date">${transaction.date}</span>
                </div>
            </div>
        </div>
    `).join('');
}

// متغيرات مسح QR
let qrScanner = null;
let isScanning = false;

// بدء مسح QR كود
async function startQRScanner() {
    try {
        const video = document.getElementById('qrVideo');
        const canvas = document.getElementById('qrCanvas');
        const statusElement = document.getElementById('scannerStatus');

        // طلب صلاحية الكاميرا
        const stream = await navigator.mediaDevices.getUserMedia({
            video: { facingMode: 'environment' }
        });

        video.srcObject = stream;
        video.play();

        statusElement.innerHTML = '<i class="fas fa-qrcode"></i><p>جاري مسح رمز QR...</p>';
        isScanning = true;

        // إعداد canvas للتحليل
        const context = canvas.getContext('2d');
        canvas.width = video.videoWidth;
        canvas.height = video.videoHeight;

        // بدء التحليل
        const scanInterval = setInterval(() => {
            if (video.readyState === video.HAVE_ENOUGH_DATA) {
                canvas.width = video.videoWidth;
                canvas.height = video.videoHeight;
                context.drawImage(video, 0, 0, canvas.width, canvas.height);

                const imageData = context.getImageData(0, 0, canvas.width, canvas.height);
                const code = jsQR(imageData.data, imageData.width, imageData.height);

                if (code) {
                    clearInterval(scanInterval);
                    stopQRScanner();
                    handleQRCodeResult(code.data);
                }
            }
        }, 100);

    } catch (error) {
        console.error('خطأ في تشغيل الكاميرا:', error);
        document.getElementById('scannerStatus').innerHTML =
            '<i class="fas fa-exclamation-triangle"></i><p>تعذر الوصول للكاميرا</p>';
    }
}

// إيقاف مسح QR كود
function stopQRScanner() {
    if (qrScanner) {
        qrScanner.stop();
    }
    isScanning = false;

    const video = document.getElementById('qrVideo');
    if (video && video.srcObject) {
        const stream = video.srcObject;
        const tracks = stream.getTracks();
        tracks.forEach(track => track.stop());
        video.srcObject = null;
    }
}

// تبديل الكاميرا
async function toggleCamera() {
    stopQRScanner();
    setTimeout(() => {
        startQRScanner();
    }, 500);
}

// معالجة نتيجة مسح QR كود
function handleQRCodeResult(qrData) {
    closeModal();
    showToast(`تم مسح رمز QR: ${qrData}`, 'success');

    // هنا يمكن إضافة منطق معالجة بيانات QR
    // مثل فك تشفير بيانات الدفع أو التحويل
    if (qrData.startsWith('bankmuscat://')) {
        processQRPayment(qrData);
    } else {
        showModal('بيانات QR كود', `
            <div class="qr-result">
                <div class="qr-data">
                    <h4>محتوى رمز QR:</h4>
                    <p>${qrData}</p>
                </div>
                <div class="qr-actions">
                    <button class="btn primary" onclick="copyQRData('${qrData}')">
                        <i class="fas fa-copy"></i>
                        نسخ البيانات
                    </button>
                    <button class="btn secondary" onclick="closeModal()">
                        إغلاق
                    </button>
                </div>
            </div>
        `);
    }
}

// معالجة دفع QR كود
function processQRPayment(qrData) {
    // فك تشفير بيانات الدفع من رمز QR
    const paymentData = decodeQRPaymentData(qrData);

    if (paymentData) {
        showModal('تأكيد الدفع', `
            <div class="payment-confirmation">
                <div class="payment-info">
                    <h4>تفاصيل الدفع</h4>
                    <div class="payment-detail">
                        <span>المبلغ:</span>
                        <strong>${utils.formatCurrency(paymentData.amount)}</strong>
                    </div>
                    <div class="payment-detail">
                        <span>المستفيد:</span>
                        <strong>${paymentData.beneficiary}</strong>
                    </div>
                    <div class="payment-detail">
                        <span>الوصف:</span>
                        <strong>${paymentData.description}</strong>
                    </div>
                </div>
                <div class="payment-actions">
                    <button class="btn primary" onclick="confirmPayment(${paymentData.amount}, '${paymentData.beneficiary}')">
                        <i class="fas fa-check"></i>
                        تأكيد الدفع
                    </button>
                    <button class="btn secondary" onclick="closeModal()">
                        إلغاء
                    </button>
                </div>
            </div>
        `);
    }
}

// فك تشفير بيانات الدفع من رمز QR
function decodeQRPaymentData(qrString) {
    try {
        // مثال لبيانات مشفرة: bankmuscat://payment?amount=100&beneficiary=شركة الكهرباء&description=فاتورة كهرباء
        if (qrString.includes('bankmuscat://payment?')) {
            const urlParams = new URLSearchParams(qrString.split('?')[1]);
            return {
                amount: parseFloat(urlParams.get('amount')),
                beneficiary: urlParams.get('beneficiary'),
                description: urlParams.get('description')
            };
        }
        return null;
    } catch (error) {
        console.error('خطأ في فك تشفير بيانات QR:', error);
        return null;
    }
}

// نسخ بيانات QR
function copyQRData(data) {
    navigator.clipboard.writeText(data).then(() => {
        showToast('تم نسخ البيانات', 'success');
        closeModal();
    }).catch(() => {
        showToast('تعذر نسخ البيانات', 'error');
    });
}

// تأكيد الدفع
function confirmPayment(amount, beneficiary) {
    utils.showLoading(document.querySelector('.modal'));

    setTimeout(() => {
        utils.hideLoading(document.querySelector('.modal'));
        closeModal();
        showToast(`تم الدفع بنجاح لـ ${beneficiary} بمبلغ ${utils.formatCurrency(amount)}`, 'success');

        // إضافة معاملة جديدة للسجل
        addNewTransaction({
            type: 'دفع فاتورة',
            amount: -amount,
            description: `دفع فاتورة - ${beneficiary}`,
            icon: 'fas fa-arrow-up',
            color: 'expense'
        });
    }, 2000);
}

// فلترة المعاملات في السجل
function filterTransactions() {
    const typeFilter = document.getElementById('transactionTypeFilter').value;
    const periodFilter = document.getElementById('periodFilter').value;

    showToast(`جاري فلترة المعاملات...`, 'info');
    // هنا يمكن إضافة منطق الفلترة الفعلي
}

// معالجة أحداث الحسابات
function handleAccountAction(action, accountId) {
    const account = accountsData.find(acc => acc.id === accountId);

    if (action === 'deposit') {
        showModal('إيداع في الحساب', `
            <div class="modal-form">
                <div class="form-group">
                    <label>الحساب:</label>
                    <div class="account-info">
                        <i class="${account.icon}"></i>
                        <span>${account.name}</span>
                    </div>
                </div>
                <div class="form-group">
                    <label for="depositAmount">مبلغ الإيداع:</label>
                    <input type="number" id="depositAmount" class="form-input" placeholder="أدخل المبلغ" step="0.001" min="0">
                </div>
                <div class="form-actions">
                    <button class="btn secondary" onclick="closeModal()">إلغاء</button>
                    <button class="btn primary" onclick="processDeposit(${accountId})">تأكيد الإيداع</button>
                </div>
            </div>
        `);
    } else if (action === 'withdraw') {
        showModal('سحب من الحساب', `
            <div class="modal-form">
                <div class="form-group">
                    <label>الحساب:</label>
                    <div class="account-info">
                        <i class="${account.icon}"></i>
                        <span>${account.name}</span>
                    </div>
                </div>
                <div class="form-group">
                    <label for="withdrawAmount">مبلغ السحب:</label>
                    <input type="number" id="withdrawAmount" class="form-input" placeholder="أدخل المبلغ" step="0.001" min="0" max="${account.balance}">
                </div>
                <div class="form-actions">
                    <button class="btn secondary" onclick="closeModal()">إلغاء</button>
                    <button class="btn primary" onclick="processWithdrawal(${accountId})">تأكيد السحب</button>
                </div>
            </div>
        `);
    }
}

// عرض النافذة المنبثقة
function showModal(title, content) {
    const modal = document.querySelector('.modal');
    modal.querySelector('.modal-title').textContent = title;
    modal.querySelector('.modal-body').innerHTML = content;
    modalOverlay.classList.add('show');
}

// معالجة الإيداع
function processDeposit(accountId) {
    const amountInput = document.getElementById('depositAmount');
    const amount = parseFloat(amountInput.value);

    if (!amount || amount <= 0) {
        showToast('يرجى إدخال مبلغ صالح', 'error');
        return;
    }

    utils.showLoading(document.querySelector('.modal'));

    setTimeout(() => {
        const account = accountsData.find(acc => acc.id === accountId);
        account.balance += amount;

        // تحديث عرض الرصيد
        updateAccountBalance(accountId);

        utils.hideLoading(document.querySelector('.modal'));
        closeModal();

        showToast(`تم إيداع ${utils.formatCurrency(amount)} بنجاح`, 'success');

        // إضافة معاملة جديدة للقائمة
        addNewTransaction({
            type: 'إيداع نقدي',
            amount: amount,
            description: 'إيداع من خلال التطبيق',
            icon: 'fas fa-arrow-down',
            color: 'income'
        });
    }, 1500);
}

// معالجة السحب
function processWithdrawal(accountId) {
    const amountInput = document.getElementById('withdrawAmount');
    const amount = parseFloat(amountInput.value);

    const account = accountsData.find(acc => acc.id === accountId);

    if (!amount || amount <= 0) {
        showToast('يرجى إدخال مبلغ صالح', 'error');
        return;
    }

    if (amount > account.balance) {
        showToast('رصيد غير كافي', 'error');
        return;
    }

    utils.showLoading(document.querySelector('.modal'));

    setTimeout(() => {
        account.balance -= amount;

        // تحديث عرض الرصيد
        updateAccountBalance(accountId);

        utils.hideLoading(document.querySelector('.modal'));
        closeModal();

        showToast(`تم سحب ${utils.formatCurrency(amount)} بنجاح`, 'success');

        // إضافة معاملة جديدة للقائمة
        addNewTransaction({
            type: 'سحب نقدي',
            amount: -amount,
            description: 'سحب من خلال التطبيق',
            icon: 'fas fa-arrow-up',
            color: 'expense'
        });
    }, 1500);
}

// تحديث رصيد الحساب في العرض
function updateAccountBalance(accountId) {
    const account = accountsData.find(acc => acc.id === accountId);
    const balanceElement = document.querySelector(`.account-card:nth-child(${accountId}) .balance-amount`);
    if (balanceElement) {
        balanceElement.textContent = account.balance.toLocaleString('ar-OM');
    }
}

// إضافة معاملة جديدة للقائمة
function addNewTransaction(transaction) {
    const transactionsList = document.querySelector('.transactions-list');
    const transactionItem = utils.createElement('div', 'transaction-item');

    const amountClass = transaction.amount > 0 ? 'positive' : 'negative';
    const amountSign = transaction.amount > 0 ? '+' : '';

    transactionItem.innerHTML = `
        <div class="transaction-icon ${transaction.color}">
            <i class="${transaction.icon}"></i>
        </div>
        <div class="transaction-info">
            <div class="transaction-header">
                <span class="transaction-type">${transaction.type}</span>
                <span class="transaction-amount ${amountClass}">${amountSign}${utils.formatCurrency(Math.abs(transaction.amount))}</span>
            </div>
            <div class="transaction-details">
                <span class="transaction-description">${transaction.description}</span>
                <span class="transaction-date">الآن</span>
            </div>
        </div>
    `;

    // إدراج المعاملة في المقدمة
    transactionsList.insertBefore(transactionItem, transactionsList.firstChild);

    // إضافة رسوم متحركة
    setTimeout(() => {
        transactionItem.style.opacity = '1';
        transactionItem.style.transform = 'translateY(0)';
    }, 100);
}

// عرض رسالة التنبيه
function showToast(message, type = 'info') {
    const toast = utils.createElement('div', `toast toast-${type}`);
    toast.innerHTML = `
        <i class="fas fa-${type === 'success' ? 'check' : type === 'error' ? 'exclamation' : 'info'}-circle"></i>
        <span>${message}</span>
    `;

    document.body.appendChild(toast);

    setTimeout(() => {
        toast.classList.add('show');
    }, 100);

    setTimeout(() => {
        toast.classList.remove('show');
        setTimeout(() => {
            document.body.removeChild(toast);
        }, 300);
    }, 3000);
}

// تحديث الوقت الحالي
function updateCurrentTime() {
    const now = new Date();
    const timeString = now.toLocaleTimeString('ar-OM', {
        hour: 'numeric',
        minute: '2-digit',
        hour12: true
    });

    const timeElement = document.querySelector('.current-time');
    if (timeElement) {
        timeElement.textContent = timeString;
    }
}

// إضافة تأثيرات CSS للتوست
const toastStyles = document.createElement('style');
toastStyles.textContent = `
    .toast {
        position: fixed;
        top: 100px;
        right: 20px;
        background: var(--white);
        border-radius: 12px;
        padding: 16px 20px;
        box-shadow: 0 8px 25px rgba(0, 0, 0, 0.15);
        display: flex;
        align-items: center;
        gap: 12px;
        font-size: 14px;
        font-weight: 500;
        z-index: 3000;
        transform: translateX(400px);
        transition: transform 0.3s ease;
        max-width: 300px;
        border-right: 4px solid var(--primary-color);
    }

    .toast.show {
        transform: translateX(0);
    }

    .toast-success {
        border-right-color: var(--success-color);
        color: var(--success-color);
    }

    .toast-error {
        border-right-color: var(--error-color);
        color: var(--error-color);
    }

    .toast-info {
        border-right-color: var(--primary-color);
        color: var(--primary-color);
    }

    .modal-form {
        text-align: right;
    }

    .modal-form .form-group {
        margin-bottom: 20px;
    }

    .modal-form label {
        display: block;
        margin-bottom: 8px;
        font-weight: 600;
        color: var(--gray-700);
    }

    .modal-form .account-info {
        display: flex;
        align-items: center;
        gap: 8px;
        padding: 12px;
        background: var(--gray-50);
        border-radius: 8px;
        font-weight: 500;
    }

    .modal-form .form-input {
        width: 100%;
        padding: 12px 16px;
        border: 2px solid var(--gray-200);
        border-radius: 8px;
        font-size: 16px;
        font-family: 'Cairo', sans-serif;
        transition: border-color 0.3s ease;
    }

    .modal-form .form-input:focus {
        outline: none;
        border-color: var(--primary-color);
    }

    .form-actions {
        display: flex;
        gap: 12px;
        margin-top: 24px;
    }

    .btn {
        flex: 1;
        padding: 12px 24px;
        border: none;
        border-radius: 8px;
        font-size: 14px;
        font-weight: 600;
        font-family: 'Cairo', sans-serif;
        cursor: pointer;
        transition: all 0.3s ease;
    }

    .btn.primary {
        background: linear-gradient(135deg, var(--primary-color), var(--primary-light));
        color: var(--white);
    }

    .btn.primary:hover {
        transform: translateY(-2px);
        box-shadow: 0 6px 15px rgba(30, 58, 138, 0.3);
    }

    .btn.secondary {
        background: var(--white);
        color: var(--gray-700);
        border: 2px solid var(--gray-300);
    }

    .btn.secondary:hover {
        background: var(--gray-50);
        border-color: var(--gray-400);
    }

    /* أنماط الملف الشخصي */
    .profile-modal {
        text-align: right;
        max-width: 400px;
    }

    .profile-header {
        text-align: center;
        margin-bottom: 30px;
    }

    .profile-avatar {
        width: 80px;
        height: 80px;
        background: linear-gradient(135deg, var(--primary-color), var(--primary-light));
        border-radius: 50%;
        display: flex;
        align-items: center;
        justify-content: center;
        margin: 0 auto 15px;
        font-size: 32px;
        color: var(--white);
    }

    .profile-name {
        font-size: 24px;
        font-weight: 600;
        margin-bottom: 5px;
        color: var(--gray-800);
    }

    .profile-email {
        color: var(--gray-600);
        font-size: 14px;
    }

    .profile-info {
        background: var(--gray-50);
        border-radius: 12px;
        padding: 20px;
        margin-bottom: 20px;
    }

    .info-group {
        display: flex;
        justify-content: space-between;
        align-items: center;
        padding: 12px 0;
        border-bottom: 1px solid var(--gray-200);
    }

    .info-group:last-child {
        border-bottom: none;
    }

    .info-group label {
        font-weight: 600;
        color: var(--gray-700);
        font-size: 14px;
    }

    .balance-text, .points-text {
        font-weight: 600;
        color: var(--primary-color);
    }

    /* أنماط الإعدادات */
    .settings-modal {
        max-width: 500px;
    }

    .setting-group {
        margin-bottom: 30px;
    }

    .setting-item {
        display: flex;
        justify-content: space-between;
        align-items: center;
        padding: 16px 0;
        border-bottom: 1px solid var(--gray-200);
    }

    .setting-item:last-child {
        border-bottom: none;
    }

    .setting-info {
        flex: 1;
    }

    .setting-info label {
        display: block;
        font-weight: 600;
        color: var(--gray-800);
        margin-bottom: 4px;
    }

    .setting-info p {
        color: var(--gray-600);
        font-size: 12px;
        margin: 0;
    }

    .setting-select {
        padding: 8px 12px;
        border: 2px solid var(--gray-300);
        border-radius: 6px;
        background: var(--white);
        font-family: 'Cairo', sans-serif;
        font-size: 14px;
    }

    .setting-select:focus {
        outline: none;
        border-color: var(--primary-color);
    }

    /* مفتاح التفعيل/التعطيل */
    .toggle-switch {
        position: relative;
        display: inline-block;
        width: 60px;
        height: 34px;
    }

    .toggle-switch input {
        opacity: 0;
        width: 0;
        height: 0;
    }

    .slider {
        position: absolute;
        cursor: pointer;
        top: 0;
        left: 0;
        right: 0;
        bottom: 0;
        background-color: var(--gray-400);
        transition: 0.4s;
        border-radius: 34px;
    }

    .slider:before {
        position: absolute;
        content: "";
        height: 26px;
        width: 26px;
        left: 4px;
        bottom: 4px;
        background-color: white;
        transition: 0.4s;
        border-radius: 50%;
    }

    input:checked + .slider {
        background-color: var(--primary-color);
    }

    input:checked + .slider:before {
        transform: translateX(26px);
    }

    /* أنماط المساعدة */
    .help-modal {
        max-width: 500px;
    }

    .help-section {
        margin-bottom: 30px;
    }

    .help-section h4 {
        color: var(--primary-color);
        margin-bottom: 15px;
        display: flex;
        align-items: center;
        gap: 8px;
    }

    .faq-item {
        margin-bottom: 20px;
        padding: 15px;
        background: var(--gray-50);
        border-radius: 8px;
        border-right: 4px solid var(--primary-color);
    }

    .faq-item h5 {
        color: var(--gray-800);
        margin-bottom: 8px;
        font-size: 16px;
    }

    .faq-item p {
        color: var(--gray-600);
        margin: 0;
        font-size: 14px;
        line-height: 1.5;
    }

    .contact-item {
        display: flex;
        align-items: center;
        gap: 12px;
        margin-bottom: 15px;
    }

    .contact-item i {
        color: var(--primary-color);
        width: 20px;
        font-size: 16px;
    }

    .contact-item strong {
        color: var(--gray-800);
        font-size: 14px;
    }

    .contact-item p {
        color: var(--gray-600);
        margin: 0;
        font-size: 14px;
    }

    /* أنماط مسح QR كود */
    .qr-scanner-modal {
        max-width: 400px;
    }

    .scanner-header {
        text-align: center;
        margin-bottom: 20px;
    }

    .scanner-header h4 {
        color: var(--primary-color);
        margin-bottom: 8px;
        display: flex;
        align-items: center;
        justify-content: center;
        gap: 8px;
    }

    .scanner-header p {
        color: var(--gray-600);
        margin: 0;
        font-size: 14px;
    }

    .scanner-container {
        position: relative;
        margin-bottom: 20px;
    }

    .scanner-box {
        position: relative;
        width: 100%;
        height: 300px;
        background: var(--gray-900);
        border-radius: 12px;
        overflow: hidden;
    }

    .scanner-overlay {
        position: absolute;
        top: 0;
        left: 0;
        right: 0;
        bottom: 0;
        z-index: 2;
    }

    .scanner-frame {
        position: absolute;
        top: 50%;
        left: 50%;
        transform: translate(-50%, -50%);
        width: 200px;
        height: 200px;
        border: 2px solid var(--white);
        border-radius: 12px;
    }

    .scanner-frame::before {
        content: '';
        position: absolute;
        top: -2px;
        left: -2px;
        right: -2px;
        bottom: -2px;
        background: linear-gradient(45deg, transparent, var(--primary-color), transparent);
        border-radius: 12px;
        animation: scanner-glow 2s ease-in-out infinite alternate;
    }

    @keyframes scanner-glow {
        0% { opacity: 0.5; }
        100% { opacity: 1; }
    }

    #qrVideo {
        width: 100%;
        height: 100%;
        object-fit: cover;
    }

    .scanner-status {
        position: absolute;
        top: 50%;
        left: 50%;
        transform: translate(-50%, -50%);
        text-align: center;
        color: var(--white);
        z-index: 1;
    }

    .scanner-status i {
        font-size: 48px;
        margin-bottom: 10px;
        display: block;
    }

    /* أنماط السجل */
    .history-modal {
        max-width: 600px;
    }

    .history-filters {
        display: flex;
        gap: 12px;
        margin-bottom: 20px;
        padding: 15px;
        background: var(--gray-50);
        border-radius: 8px;
    }

    .filter-group {
        flex: 1;
    }

    .filter-group label {
        display: block;
        font-size: 12px;
        color: var(--gray-700);
        margin-bottom: 5px;
    }

    .filter-select {
        width: 100%;
        padding: 8px 12px;
        border: 1px solid var(--gray-300);
        border-radius: 6px;
        font-family: 'Cairo', sans-serif;
        font-size: 14px;
    }

    .history-list {
        max-height: 400px;
        overflow-y: auto;
        margin-bottom: 20px;
    }

    .history-item {
        display: flex;
        align-items: center;
        gap: 15px;
        padding: 15px;
        border-bottom: 1px solid var(--gray-200);
        transition: background-color 0.3s ease;
    }

    .history-item:hover {
        background: var(--gray-50);
    }

    .history-icon {
        width: 40px;
        height: 40px;
        border-radius: 50%;
        display: flex;
        align-items: center;
        justify-content: center;
        font-size: 16px;
        color: var(--white);
    }

    .history-icon.income {
        background: linear-gradient(135deg, var(--success-color), #10b981);
    }

    .history-icon.expense {
        background: linear-gradient(135deg, var(--error-color), #ef4444);
    }

    .history-info {
        flex: 1;
    }

    .history-header {
        display: flex;
        justify-content: space-between;
        align-items: center;
        margin-bottom: 5px;
    }

    .history-type {
        font-weight: 600;
        color: var(--gray-800);
    }

    .history-amount.positive {
        color: var(--success-color);
        font-weight: 600;
    }

    .history-amount.negative {
        color: var(--error-color);
        font-weight: 600;
    }

    .history-details {
        display: flex;
        justify-content: space-between;
        font-size: 12px;
        color: var(--gray-600);
    }

    .history-summary {
        display: grid;
        grid-template-columns: repeat(3, 1fr);
        gap: 15px;
        padding: 15px;
        background: var(--gray-50);
        border-radius: 8px;
    }

    .summary-item {
        text-align: center;
    }

    .summary-label {
        display: block;
        font-size: 12px;
        color: var(--gray-600);
        margin-bottom: 5px;
    }

    .summary-value.income {
        color: var(--success-color);
        font-weight: 600;
    }

    .summary-value.expense {
        color: var(--error-color);
        font-weight: 600;
    }

    .summary-value.positive {
        color: var(--primary-color);
        font-weight: 600;
    }

    /* تحسينات للهواتف المحمولة */
    @media (max-width: 768px) {
        .history-filters {
            flex-direction: column;
        }

        .history-summary {
            grid-template-columns: 1fr;
        }

        .profile-modal,
        .settings-modal,
        .help-modal,
        .qr-scanner-modal,
        .history-modal {
            margin: 10px;
            max-width: calc(100vw - 20px);
        }
    }

    /* أنماط صفحات التطبيق الجديدة */
    .page-header {
        display: flex;
        justify-content: space-between;
        align-items: center;
        margin-bottom: 30px;
        padding-bottom: 20px;
        border-bottom: 2px solid var(--gray-200);
    }

    .page-title {
        font-size: 28px;
        font-weight: 700;
        color: var(--gray-800);
        margin: 0;
    }

    .page-subtitle {
        font-size: 14px;
        color: var(--gray-600);
        margin: 5px 0 0 0;
    }

    .header-actions {
        display: flex;
        gap: 12px;
    }

    /* أنماط إدارة الحسابات */
    .accounts-management {
        max-width: 100%;
    }

    .accounts-summary {
        display: grid;
        grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
        gap: 20px;
        margin-bottom: 30px;
    }

    .summary-card {
        background: linear-gradient(135deg, var(--primary-color), var(--primary-light));
        color: var(--white);
        padding: 25px;
        border-radius: 16px;
        display: flex;
        align-items: center;
        gap: 15px;
        box-shadow: 0 8px 25px rgba(30, 58, 138, 0.2);
    }

    .summary-icon {
        width: 50px;
        height: 50px;
        background: rgba(255, 255, 255, 0.2);
        border-radius: 12px;
        display: flex;
        align-items: center;
        justify-content: center;
        font-size: 20px;
    }

    .summary-value {
        font-size: 24px;
        font-weight: 700;
        display: block;
        margin-bottom: 5px;
    }

    .summary-label {
        font-size: 14px;
        opacity: 0.9;
    }

    .accounts-detailed {
        display: grid;
        gap: 20px;
    }

    .account-detailed-card {
        background: var(--white);
        border: 2px solid var(--gray-200);
        border-radius: 16px;
        padding: 25px;
        transition: all 0.3s ease;
        box-shadow: 0 4px 15px rgba(0, 0, 0, 0.05);
    }

    .account-detailed-card:hover {
        transform: translateY(-5px);
        box-shadow: 0 8px 25px rgba(0, 0, 0, 0.1);
        border-color: var(--primary-color);
    }

    .account-header {
        display: flex;
        justify-content: space-between;
        align-items: flex-start;
        margin-bottom: 20px;
    }

    .account-main-info {
        display: flex;
        align-items: center;
        gap: 15px;
    }

    .account-icon-type {
        display: flex;
        align-items: center;
        gap: 12px;
    }

    .account-icon-type i {
        width: 40px;
        height: 40px;
        background: var(--primary-color);
        border-radius: 10px;
        display: flex;
        align-items: center;
        justify-content: center;
        color: var(--white);
        font-size: 16px;
    }

    .account-details h3 {
        font-size: 18px;
        font-weight: 600;
        margin: 0 0 5px 0;
        color: var(--gray-800);
    }

    .account-details p {
        margin: 0;
        color: var(--gray-600);
        font-size: 14px;
    }

    .account-status {
        display: flex;
        align-items: center;
        gap: 8px;
        padding: 8px 12px;
        border-radius: 20px;
        font-size: 12px;
        font-weight: 600;
    }

    .account-status.active {
        background: rgba(16, 185, 129, 0.1);
        color: var(--success-color);
    }

    .account-status.inactive {
        background: rgba(239, 68, 68, 0.1);
        color: var(--error-color);
    }

    .account-body {
        display: grid;
        grid-template-columns: 2fr 1fr;
        gap: 30px;
        margin-bottom: 20px;
    }

    .balance-main {
        margin-bottom: 15px;
    }

    .balance-label {
        display: block;
        font-size: 12px;
        color: var(--gray-600);
        margin-bottom: 5px;
    }

    .balance-amount {
        font-size: 24px;
        font-weight: 700;
        color: var(--gray-800);
    }

    .balance-additional {
        padding: 15px;
        background: var(--gray-50);
        border-radius: 8px;
        margin-bottom: 10px;
    }

    .info-section h4 {
        font-size: 16px;
        font-weight: 600;
        color: var(--gray-800);
        margin-bottom: 15px;
    }

    .info-item {
        display: flex;
        justify-content: space-between;
        padding: 8px 0;
        border-bottom: 1px solid var(--gray-200);
    }

    .info-item:last-child {
        border-bottom: none;
    }

    .info-label {
        color: var(--gray-600);
        font-size: 14px;
    }

    .info-value {
        color: var(--gray-800);
        font-weight: 500;
    }

    .account-actions {
        display: flex;
        gap: 12px;
    }

    .btn-action {
        flex: 1;
        padding: 10px 16px;
        border: none;
        border-radius: 8px;
        font-size: 14px;
        font-weight: 500;
        cursor: pointer;
        transition: all 0.3s ease;
        display: flex;
        align-items: center;
        justify-content: center;
        gap: 8px;
    }

    .btn-action.primary {
        background: var(--primary-color);
        color: var(--white);
    }

    .btn-action.primary:hover {
        background: var(--primary-dark);
        transform: translateY(-2px);
    }

    .btn-action.secondary {
        background: var(--white);
        color: var(--gray-700);
        border: 2px solid var(--gray-300);
    }

    .btn-action.secondary:hover {
        background: var(--gray-50);
        border-color: var(--gray-400);
    }

    /* أنماط التحويلات */
    .transfers-management {
        max-width: 100%;
    }

    .transfer-options {
        display: grid;
        grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
        gap: 20px;
        margin-bottom: 30px;
    }

    .transfer-card {
        background: var(--white);
        border: 2px solid var(--gray-200);
        border-radius: 16px;
        padding: 30px;
        text-align: center;
        cursor: pointer;
        transition: all 0.3s ease;
    }

    .transfer-card:hover {
        transform: translateY(-5px);
        box-shadow: 0 8px 25px rgba(0, 0, 0, 0.1);
        border-color: var(--primary-color);
    }

    .transfer-icon {
        width: 60px;
        height: 60px;
        background: linear-gradient(135deg, var(--primary-color), var(--primary-light));
        border-radius: 50%;
        display: flex;
        align-items: center;
        justify-content: center;
        margin: 0 auto 20px;
        font-size: 24px;
        color: var(--white);
    }

    .transfer-title {
        font-size: 20px;
        font-weight: 600;
        color: var(--gray-800);
        margin: 0 0 10px 0;
    }

    .transfer-description {
        color: var(--gray-600);
        margin: 0 0 20px 0;
        line-height: 1.5;
    }

    .transfer-btn {
        background: var(--primary-color);
        color: var(--white);
        border: none;
        padding: 12px 24px;
        border-radius: 8px;
        font-weight: 600;
        cursor: pointer;
        transition: all 0.3s ease;
    }

    .transfer-btn:hover {
        background: var(--primary-dark);
        transform: translateY(-2px);
    }

    .transfer-history h3 {
        font-size: 20px;
        font-weight: 600;
        color: var(--gray-800);
        margin-bottom: 20px;
    }

    .transfers-list {
        background: var(--white);
        border: 2px solid var(--gray-200);
        border-radius: 16px;
        overflow: hidden;
    }

    .transfer-item {
        display: flex;
        align-items: center;
        justify-content: space-between;
        padding: 20px 25px;
        border-bottom: 1px solid var(--gray-200);
        transition: background-color 0.3s ease;
    }

    .transfer-item:last-child {
        border-bottom: none;
    }

    .transfer-item:hover {
        background: var(--gray-50);
    }

    .transfer-info {
        flex: 1;
    }

    .transfer-header {
        display: flex;
        justify-content: space-between;
        align-items: center;
        margin-bottom: 8px;
    }

    .transfer-type {
        font-weight: 600;
        color: var(--gray-800);
    }

    .transfer-amount {
        font-weight: 700;
        font-size: 16px;
    }

    .transfer-details {
        display: flex;
        justify-content: space-between;
        font-size: 12px;
        color: var(--gray-600);
    }

    .transfer-status {
        display: flex;
        align-items: center;
        gap: 8px;
        padding: 8px 12px;
        border-radius: 20px;
        font-size: 12px;
        font-weight: 600;
    }

    .transfer-status.success {
        background: rgba(16, 185, 129, 0.1);
        color: var(--success-color);
    }

    .transfer-status.pending {
        background: rgba(245, 158, 11, 0.1);
        color: var(--warning-color);
    }

    /* أنماط البطاقات */
    .cards-management {
        max-width: 100%;
    }

    .cards-grid {
        display: grid;
        gap: 25px;
    }

    .card-management-item {
        background: var(--white);
        border: 2px solid var(--gray-200);
        border-radius: 16px;
        overflow: hidden;
        transition: all 0.3s ease;
    }

    .card-management-item:hover {
        transform: translateY(-5px);
        box-shadow: 0 8px 25px rgba(0, 0, 0, 0.1);
        border-color: var(--primary-color);
    }

    .card-visual {
        height: 180px;
        background: linear-gradient(135deg, #1e3a8a, #3b82f6);
        position: relative;
        overflow: hidden;
    }

    .card-front {
        padding: 20px;
        height: 100%;
        display: flex;
        flex-direction: column;
        justify-content: space-between;
        color: var(--white);
    }

    .card-header {
        display: flex;
        justify-content: space-between;
        align-items: center;
    }

    .card-logo {
        display: flex;
        align-items: center;
        gap: 8px;
        font-size: 14px;
        font-weight: 600;
    }

    .card-type {
        display: flex;
        align-items: center;
        gap: 8px;
        font-size: 12px;
    }

    .card-number {
        font-size: 18px;
        font-weight: 600;
        letter-spacing: 2px;
        text-align: center;
        margin: 20px 0;
    }

    .card-footer {
        display: flex;
        justify-content: space-between;
        align-items: center;
        font-size: 12px;
    }

    .card-expiry {
        display: flex;
        flex-direction: column;
        align-items: center;
    }

    .card-status.active {
        color: #10b981;
        font-weight: 600;
    }

    .card-status.inactive {
        color: #ef4444;
        font-weight: 600;
    }

    .card-details {
        padding: 25px;
    }

    .card-limits {
        margin-bottom: 20px;
    }

    .limit-item {
        display: flex;
        justify-content: space-between;
        padding: 10px 0;
        border-bottom: 1px solid var(--gray-200);
    }

    .limit-item:last-child {
        border-bottom: none;
    }

    .limit-label {
        color: var(--gray-600);
        font-size: 14px;
    }

    .limit-value {
        color: var(--gray-800);
        font-weight: 600;
    }

    .card-actions {
        display: grid;
        grid-template-columns: repeat(auto-fit, minmax(120px, 1fr));
        gap: 10px;
    }

    .btn-card-action {
        padding: 8px 12px;
        border: none;
        border-radius: 6px;
        font-size: 12px;
        font-weight: 500;
        cursor: pointer;
        transition: all 0.3s ease;
        display: flex;
        align-items: center;
        justify-content: center;
        gap: 5px;
    }

    .btn-card-action.primary {
        background: var(--primary-color);
        color: var(--white);
    }

    .btn-card-action.secondary {
        background: var(--gray-100);
        color: var(--gray-700);
        border: 1px solid var(--gray-300);
    }

    .btn-card-action.danger {
        background: var(--error-color);
        color: var(--white);
    }

    /* أنماط الفواتير */
    .bills-management {
        max-width: 100%;
    }

    .bills-categories {
        display: flex;
        gap: 10px;
        margin-bottom: 25px;
        overflow-x: auto;
        padding-bottom: 5px;
    }

    .category-tab {
        padding: 12px 20px;
        border: 2px solid var(--gray-300);
        background: var(--white);
        border-radius: 25px;
        font-weight: 500;
        cursor: pointer;
        transition: all 0.3s ease;
        white-space: nowrap;
        display: flex;
        align-items: center;
        gap: 8px;
    }

    .category-tab.active {
        background: var(--primary-color);
        color: var(--white);
        border-color: var(--primary-color);
    }

    .category-tab:hover {
        border-color: var(--primary-color);
        transform: translateY(-2px);
    }

    .bills-list {
        display: grid;
        gap: 15px;
    }

    .bill-item {
        background: var(--white);
        border: 2px solid var(--gray-200);
        border-radius: 12px;
        padding: 20px;
        display: flex;
        align-items: center;
        gap: 20px;
        transition: all 0.3s ease;
    }

    .bill-item:hover {
        border-color: var(--primary-color);
        transform: translateY(-2px);
        box-shadow: 0 4px 15px rgba(0, 0, 0, 0.05);
    }

    .bill-item.paid {
        border-color: var(--success-color);
        background: rgba(16, 185, 129, 0.02);
    }

    .bill-item.unpaid {
        border-color: var(--warning-color);
        background: rgba(245, 158, 11, 0.02);
    }

    .bill-icon {
        width: 50px;
        height: 50px;
        background: var(--gray-100);
        border-radius: 12px;
        display: flex;
        align-items: center;
        justify-content: center;
        font-size: 20px;
        color: var(--gray-600);
    }

    .bill-info {
        flex: 1;
    }

    .bill-header {
        display: flex;
        justify-content: space-between;
        align-items: center;
        margin-bottom: 10px;
    }

    .bill-provider {
        font-size: 16px;
        font-weight: 600;
        color: var(--gray-800);
    }

    .bill-amount {
        font-size: 18px;
        font-weight: 700;
    }

    .bill-amount.paid {
        color: var(--success-color);
    }

    .bill-amount.unpaid {
        color: var(--warning-color);
    }

    .bill-details {
        display: grid;
        grid-template-columns: repeat(auto-fit, minmax(150px, 1fr));
        gap: 10px;
        font-size: 12px;
        color: var(--gray-600);
    }

    .bill-type {
        font-weight: 600;
        color: var(--primary-color);
    }

    .bill-actions {
        display: flex;
        align-items: center;
        gap: 15px;
    }

    .bill-status {
        display: flex;
        align-items: center;
        gap: 8px;
        padding: 8px 12px;
        border-radius: 20px;
        font-size: 12px;
        font-weight: 600;
    }

    .bill-status.paid {
        background: rgba(16, 185, 129, 0.1);
        color: var(--success-color);
    }

    .bill-status.unpaid {
        background: rgba(245, 158, 11, 0.1);
        color: var(--warning-color);
    }

    .btn-bill {
        padding: 8px 16px;
        border: none;
        border-radius: 6px;
        font-size: 12px;
        font-weight: 500;
        cursor: pointer;
        transition: all 0.3s ease;
        display: flex;
        align-items: center;
        gap: 5px;
    }

    .btn-bill.primary {
        background: var(--primary-color);
        color: var(--white);
    }

    .btn-bill.secondary {
        background: var(--gray-100);
        color: var(--gray-700);
        border: 1px solid var(--gray-300);
    }

    /* أنماط المواقع */
    .locations-management {
        max-width: 100%;
    }

    .location-filters {
        display: flex;
        justify-content: space-between;
        align-items: center;
        margin-bottom: 25px;
        padding: 20px;
        background: var(--gray-50);
        border-radius: 12px;
    }

    .filter-toggle {
        display: flex;
        gap: 10px;
    }

    .filter-btn {
        padding: 10px 20px;
        border: 2px solid var(--gray-300);
        background: var(--white);
        border-radius: 8px;
        font-weight: 500;
        cursor: pointer;
        transition: all 0.3s ease;
        display: flex;
        align-items: center;
        gap: 8px;
    }

    .filter-btn.active {
        background: var(--primary-color);
        color: var(--white);
        border-color: var(--primary-color);
    }

    .filter-btn:hover {
        border-color: var(--primary-color);
    }

    .location-search {
        position: relative;
        width: 300px;
    }

    .location-search input {
        width: 100%;
        padding: 12px 45px 12px 16px;
        border: 2px solid var(--gray-300);
        border-radius: 8px;
        font-family: 'Cairo', sans-serif;
        font-size: 14px;
    }

    .location-search i {
        position: absolute;
        right: 15px;
        top: 50%;
        transform: translateY(-50%);
        color: var(--gray-500);
    }

    .locations-list {
        display: grid;
        gap: 20px;
    }

    .location-item {
        background: var(--white);
        border: 2px solid var(--gray-200);
        border-radius: 16px;
        padding: 25px;
        display: flex;
        align-items: center;
        gap: 20px;
        transition: all 0.3s ease;
    }

    .location-item:hover {
        border-color: var(--primary-color);
        transform: translateY(-2px);
        box-shadow: 0 4px 15px rgba(0, 0, 0, 0.05);
    }

    .location-icon {
        width: 50px;
        height: 50px;
        background: var(--primary-color);
        border-radius: 12px;
        display: flex;
        align-items: center;
        justify-content: center;
        font-size: 20px;
        color: var(--white);
    }

    .location-info {
        flex: 1;
    }

    .location-header {
        display: flex;
        justify-content: space-between;
        align-items: center;
        margin-bottom: 10px;
    }

    .location-name {
        font-size: 18px;
        font-weight: 600;
        color: var(--gray-800);
        margin: 0;
    }

    .location-distance {
        display: flex;
        align-items: center;
        gap: 5px;
        color: var(--primary-color);
        font-size: 14px;
        font-weight: 600;
    }

    .location-details {
        margin-bottom: 15px;
    }

    .location-address,
    .location-contact,
    .location-hours {
        display: flex;
        align-items: center;
        gap: 8px;
        margin-bottom: 5px;
        font-size: 14px;
        color: var(--gray-600);
    }

    .location-services {
        display: flex;
        flex-wrap: wrap;
        gap: 8px;
    }

    .service-tag {
        padding: 4px 8px;
        background: var(--gray-100);
        border-radius: 12px;
        font-size: 12px;
        color: var(--gray-700);
    }

    .location-actions {
        display: flex;
        flex-direction: column;
        gap: 10px;
    }

    .btn-location {
        padding: 8px 16px;
        border: none;
        border-radius: 6px;
        font-size: 12px;
        font-weight: 500;
        cursor: pointer;
        transition: all 0.3s ease;
        display: flex;
        align-items: center;
        justify-content: center;
        gap: 5px;
    }

    .btn-location.primary {
        background: var(--primary-color);
        color: var(--white);
    }

    .btn-location.secondary {
        background: var(--gray-100);
        color: var(--gray-700);
        border: 1px solid var(--gray-300);
    }

    /* أنماط التقارير */
    .reports-management {
        max-width: 100%;
    }

    .report-filters {
        background: var(--gray-50);
        border-radius: 12px;
        padding: 25px;
        margin-bottom: 30px;
    }

    .filter-row {
        display: flex;
        gap: 20px;
        align-items: end;
    }

    .filter-group {
        flex: 1;
    }

    .filter-group label {
        display: block;
        font-weight: 600;
        color: var(--gray-700);
        margin-bottom: 8px;
        font-size: 14px;
    }

    .filter-select,
    #reportType,
    #reportPeriod {
        width: 100%;
        padding: 12px 16px;
        border: 2px solid var(--gray-300);
        border-radius: 8px;
        font-family: 'Cairo', sans-serif;
        font-size: 14px;
    }

    .btn-generate {
        padding: 12px 24px;
        background: var(--primary-color);
        color: var(--white);
        border: none;
        border-radius: 8px;
        font-weight: 600;
        cursor: pointer;
        transition: all 0.3s ease;
        display: flex;
        align-items: center;
        gap: 8px;
    }

    .btn-generate:hover {
        background: var(--primary-dark);
        transform: translateY(-2px);
    }

    .reports-content {
        display: grid;
        gap: 30px;
    }

    .report-summary h3 {
        font-size: 20px;
        font-weight: 600;
        color: var(--gray-800);
        margin-bottom: 20px;
    }

    .summary-stats {
        display: grid;
        grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
        gap: 20px;
    }

    .stat-card {
        background: var(--white);
        border: 2px solid var(--gray-200);
        border-radius: 12px;
        padding: 20px;
        display: flex;
        align-items: center;
        gap: 15px;
        transition: all 0.3s ease;
    }

    .stat-card:hover {
        border-color: var(--primary-color);
        transform: translateY(-2px);
    }

    .stat-icon {
        width: 50px;
        height: 50px;
        border-radius: 12px;
        display: flex;
        align-items: center;
        justify-content: center;
        font-size: 20px;
        color: var(--white);
    }

    .stat-icon.income {
        background: linear-gradient(135deg, var(--success-color), #10b981);
    }

    .stat-icon.expense {
        background: linear-gradient(135deg, var(--error-color), #ef4444);
    }

    .stat-icon.balance {
        background: linear-gradient(135deg, var(--primary-color), var(--primary-light));
    }

    .stat-value {
        font-size: 20px;
        font-weight: 700;
        color: var(--gray-800);
        display: block;
        margin-bottom: 5px;
    }

    .stat-label {
        font-size: 12px;
        color: var(--gray-600);
    }

    .report-charts {
        display: grid;
        grid-template-columns: repeat(auto-fit, minmax(400px, 1fr));
        gap: 30px;
    }

    .chart-container {
        background: var(--white);
        border: 2px solid var(--gray-200);
        border-radius: 12px;
        padding: 20px;
    }

    .chart-container h4 {
        font-size: 16px;
        font-weight: 600;
        color: var(--gray-800);
        margin-bottom: 15px;
        text-align: center;
    }

    /* أنماط العروض والمزايا */
    .offers-management {
        max-width: 100%;
    }

    .offers-categories {
        display: flex;
        gap: 10px;
        margin-bottom: 25px;
        overflow-x: auto;
        padding-bottom: 5px;
    }

    .offers-grid {
        display: grid;
        grid-template-columns: repeat(auto-fit, minmax(350px, 1fr));
        gap: 25px;
        margin-bottom: 40px;
    }

    .offer-card {
        background: var(--white);
        border: 2px solid var(--gray-200);
        border-radius: 16px;
        overflow: hidden;
        transition: all 0.3s ease;
        position: relative;
    }

    .offer-card:hover {
        transform: translateY(-5px);
        box-shadow: 0 8px 25px rgba(0, 0, 0, 0.1);
        border-color: var(--primary-color);
    }

    .offer-card.featured {
        border-color: var(--warning-color);
        background: linear-gradient(135deg, rgba(245, 158, 11, 0.02), rgba(255, 255, 255, 1));
    }

    .featured-badge {
        position: absolute;
        top: 15px;
        right: 15px;
        background: var(--warning-color);
        color: var(--white);
        padding: 5px 10px;
        border-radius: 12px;
        font-size: 10px;
        font-weight: 600;
        z-index: 1;
    }

    .offer-header {
        padding: 25px 25px 15px;
        display: flex;
        align-items: center;
        gap: 15px;
    }

    .offer-icon {
        width: 50px;
        height: 50px;
        background: linear-gradient(135deg, var(--primary-color), var(--primary-light));
        border-radius: 12px;
        display: flex;
        align-items: center;
        justify-content: center;
        font-size: 18px;
        color: var(--white);
    }

    .offer-title-section {
        flex: 1;
    }

    .offer-title {
        font-size: 18px;
        font-weight: 600;
        color: var(--gray-800);
        margin: 0 0 5px 0;
    }

    .offer-type {
        color: var(--primary-color);
        font-size: 14px;
        font-weight: 500;
    }

    .offer-body {
        padding: 0 25px 20px;
    }

    .offer-description {
        color: var(--gray-600);
        line-height: 1.5;
        margin-bottom: 15px;
    }

    .offer-validity,
    .offer-points {
        display: flex;
        align-items: center;
        gap: 8px;
        margin-bottom: 10px;
        font-size: 12px;
        color: var(--gray-600);
    }

    .offer-points {
        color: var(--warning-color);
        font-weight: 600;
    }

    .offer-actions {
        padding: 20px 25px;
        background: var(--gray-50);
        display: flex;
        gap: 10px;
    }

    .btn-offer {
        flex: 1;
        padding: 10px 16px;
        border: none;
        border-radius: 6px;
        font-size: 12px;
        font-weight: 500;
        cursor: pointer;
        transition: all 0.3s ease;
        display: flex;
        align-items: center;
        justify-content: center;
        gap: 5px;
    }

    .btn-offer.primary {
        background: var(--primary-color);
        color: var(--white);
    }

    .btn-offer.secondary {
        background: var(--white);
        color: var(--gray-700);
        border: 1px solid var(--gray-300);
    }

    .loyalty-program {
        background: var(--white);
        border: 2px solid var(--gray-200);
        border-radius: 16px;
        padding: 25px;
    }

    .loyalty-program h3 {
        font-size: 20px;
        font-weight: 600;
        color: var(--gray-800);
        margin-bottom: 20px;
        text-align: center;
    }

    .loyalty-stats {
        display: grid;
        grid-template-columns: repeat(auto-fit, minmax(150px, 1fr));
        gap: 20px;
    }

    .loyalty-card {
        text-align: center;
        padding: 20px;
        background: var(--gray-50);
        border-radius: 12px;
        transition: all 0.3s ease;
    }

    .loyalty-card:hover {
        background: var(--primary-color);
        color: var(--white);
    }

    .loyalty-icon {
        width: 40px;
        height: 40px;
        background: var(--primary-color);
        border-radius: 50%;
        display: flex;
        align-items: center;
        justify-content: center;
        margin: 0 auto 10px;
        font-size: 16px;
        color: var(--white);
    }

    .loyalty-card:hover .loyalty-icon {
        background: var(--white);
        color: var(--primary-color);
    }

    .loyalty-value {
        font-size: 24px;
        font-weight: 700;
        display: block;
        margin-bottom: 5px;
    }

    .loyalty-label {
        font-size: 12px;
        color: var(--gray-600);
    }

    .loyalty-card:hover .loyalty-label {
        color: rgba(255, 255, 255, 0.8);
    }

    /* تحسينات إضافية للهواتف المحمولة */
    @media (max-width: 768px) {
        .page-header {
            flex-direction: column;
            gap: 15px;
            align-items: stretch;
        }

        .header-actions {
            justify-content: stretch;
        }

        .action-btn {
            flex: 1;
        }

        .accounts-summary {
            grid-template-columns: 1fr;
        }

        .account-body {
            grid-template-columns: 1fr;
            gap: 20px;
        }

        .transfer-options {
            grid-template-columns: 1fr;
        }

        .cards-grid {
            gap: 15px;
        }

        .card-actions {
            grid-template-columns: 1fr;
        }

        .bill-item {
            flex-direction: column;
            align-items: stretch;
            gap: 15px;
        }

        .bill-actions {
            justify-content: center;
        }

        .location-filters {
            flex-direction: column;
            gap: 15px;
            align-items: stretch;
        }

        .location-search {
            width: 100%;
        }

        .location-actions {
            flex-direction: row;
        }

        .filter-row {
            flex-direction: column;
            gap: 15px;
        }

        .offers-grid {
            grid-template-columns: 1fr;
        }

        .loyalty-stats {
            grid-template-columns: 1fr;
        }

        .accounts-detailed,
        .transfers-list,
        .cards-grid,
        .bills-list,
        .locations-list,
        .offers-grid {
            margin: 0 -10px;
        }
    }
`;

document.head.appendChild(toastStyles);

// إضافة مستمعي الأحداث
document.addEventListener('DOMContentLoaded', () => {
    // التحقق من حالة تسجيل الدخول
    if (!checkLoginStatus()) {
        return; // إيقاف التنفيذ إذا لم يكن مسجل دخول
    }

    // تهيئة العناصر
    renderAccounts();
    renderTransactions();
    renderNotifications();
    renderStats();

    // تحديث بيانات المستخدم في الواجهة
    updateUserInterface();

    // تحديث الوقت كل دقيقة
    updateCurrentTime();
    setInterval(updateCurrentTime, 60000);

    // إضافة مستمعي الأحداث
    menuToggle.addEventListener('click', toggleSidebar);
    userBtn.addEventListener('click', toggleUserDropdown);
    notificationBtn.addEventListener('click', showNotificationModal);
    modalClose.addEventListener('click', closeModal);

    // إضافة مستمعي أحداث للقائمة المنسدلة للمستخدم
    const dropdownItems = document.querySelectorAll('.user-dropdown .dropdown-item');
    dropdownItems.forEach(item => {
        item.addEventListener('click', (e) => {
            e.preventDefault();
            const action = item.onclick ? item.onclick.toString().match(/'([^']+)'/)?.[1] : null;
            if (action) {
                handleUserDropdownAction(action);
            }
        });
    });

    // إغلاق القائمة المنسدلة عند النقر خارجها
    document.addEventListener('click', (e) => {
        if (!userBtn.contains(e.target) && !userDropdown.contains(e.target)) {
            userDropdown.classList.remove('show');
        }
    });

    // إغلاق النافذة المنبثقة عند النقر خارجها
    modalOverlay.addEventListener('click', (e) => {
        if (e.target === modalOverlay) {
            closeModal();
        }
    });

    // إغلاق النافذة المنبثقة بمفتاح Escape
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape') {
            closeModal();
            userDropdown.classList.remove('show');
        }
    });

    // تحسينات للهواتف المحمولة
    if (window.innerWidth <= 1024) {
        // إخفاء الشريط الجانبي افتراضياً على الهواتف
        sidebar.classList.add('hidden');
        mainContent.classList.add('full-width');
    }

    // إضافة تأثيرات التمرير للتحديث
    let lastScrollTop = 0;
    window.addEventListener('scroll', () => {
        const scrollTop = window.pageYOffset || document.documentElement.scrollTop;

        if (scrollTop > lastScrollTop && scrollTop > 100) {
            // التمرير للأسفل
            document.querySelector('.navbar').style.transform = 'translateY(-100%)';
        } else {
            // التمرير للأعلى
            document.querySelector('.navbar').style.transform = 'translateY(0)';
        }

        lastScrollTop = scrollTop;
    });
});

// متغير لحفظ الصفحة الحالية
let currentPage = 'dashboard';

// بيانات المستخدم الحالي
let currentUser = null;

// التحقق من حالة تسجيل الدخول
function checkLoginStatus() {
    const isLoggedIn = localStorage.getItem('isLoggedIn');
    const userData = localStorage.getItem('currentUser');

    if (isLoggedIn === 'true' && userData) {
        currentUser = JSON.parse(userData);
        return true;
    }

    // إعادة توجيه لصفحة تسجيل الدخول إذا لم يكن مسجل دخول
    window.location.href = 'login.html';
    return false;
}

// دالة تفعيل الصفحة الرئيسية
function showDashboardPage() {
    currentPage = 'dashboard';
    updateSidebarActiveState();

    // استعادة المحتوى الأصلي للصفحة الرئيسية
    const mainContent = document.getElementById('mainContent');

    // إعادة إنشاء محتوى الصفحة الرئيسية بالكامل
    mainContent.innerHTML = `
        <!-- رأس الصفحة -->
        <header class="page-header">
            <div class="header-content">
                <h1 class="page-title">مرحباً بك، ${currentUser?.fullName || 'أحمد محمد'}</h1>
                <p class="page-subtitle">إليك نظرة عامة على حساباتك وخدماتك المصرفية</p>
            </div>
            <div class="header-actions">
                <button class="action-btn primary">
                    <i class="fas fa-plus"></i>
                    خدمة جديدة
                </button>
                <button class="action-btn secondary">
                    <i class="fas fa-filter"></i>
                    فلترة
                </button>
            </div>
        </header>

        <!-- نظرة عامة على الحسابات -->
        <section class="accounts-overview">
            <h2 class="section-title">الحسابات الرئيسية</h2>
            <div class="accounts-grid">
                <div class="account-card savings">
                    <div class="card-header">
                        <i class="fas fa-piggy-bank"></i>
                        <span class="account-type">حساب توفير</span>
                    </div>
                    <div class="account-balance">
                        <span class="balance-amount">${accountsDataExtended[0]?.balance.toLocaleString('ar-OM') || '15,000.50'}</span>
                        <span class="balance-currency">ر.ع</span>
                    </div>
                    <div class="account-number">${accountsDataExtended[0]?.number || '****5678'}</div>
                    <div class="card-actions">
                        <button class="card-action-btn" onclick="handleAccountAction('deposit', ${accountsDataExtended[0]?.id || 1})">
                            <i class="fas fa-arrow-up"></i>
                            إيداع
                        </button>
                        <button class="card-action-btn" onclick="handleAccountAction('withdraw', ${accountsDataExtended[0]?.id || 1})">
                            <i class="fas fa-arrow-down"></i>
                            سحب
                        </button>
                    </div>
                </div>

                <div class="account-card current">
                    <div class="card-header">
                        <i class="fas fa-university"></i>
                        <span class="account-type">حساب جاري</span>
                    </div>
                    <div class="account-balance">
                        <span class="balance-amount">${accountsDataExtended[1]?.balance.toLocaleString('ar-OM') || '8,750.25'}</span>
                        <span class="balance-currency">ر.ع</span>
                    </div>
                    <div class="account-number">${accountsDataExtended[1]?.number || '****4321'}</div>
                    <div class="card-actions">
                        <button class="card-action-btn" onclick="handleAccountAction('transfer', ${accountsDataExtended[1]?.id || 2})">
                            <i class="fas fa-exchange-alt"></i>
                            تحويل
                        </button>
                        <button class="card-action-btn" onclick="showTransactionHistory()">
                            <i class="fas fa-history"></i>
                            السجل
                        </button>
                    </div>
                </div>
            </div>
        </section>

        <!-- الخدمات السريعة -->
        <section class="quick-services">
            <h2 class="section-title">خدمات سريعة</h2>
            <div class="services-grid">
                <div class="service-card" onclick="showTransfersPage()">
                    <div class="service-icon">
                        <i class="fas fa-exchange-alt"></i>
                    </div>
                    <h3 class="service-title">تحويل الأموال</h3>
                    <p class="service-description">حول الأموال بين حساباتك أو لبنوك أخرى</p>
                    <button class="service-btn">ابدأ التحويل</button>
                </div>

                <div class="service-card" onclick="showBillsPage()">
                    <div class="service-icon">
                        <i class="fas fa-receipt"></i>
                    </div>
                    <h3 class="service-title">دفع الفواتير</h3>
                    <p class="service-description">ادفع فواتير الكهرباء والماء والاتصالات</p>
                    <button class="service-btn">دفع فاتورة</button>
                </div>

                <div class="service-card" onclick="showCardsPage()">
                    <div class="service-icon">
                        <i class="fas fa-credit-card"></i>
                    </div>
                    <h3 class="service-title">إدارة البطاقات</h3>
                    <p class="service-description">فعل أو أوقف بطاقاتك وغير رقم PIN</p>
                    <button class="service-btn">إدارة البطاقات</button>
                </div>

                <div class="service-card" onclick="showLocationsPage()">
                    <div class="service-icon">
                        <i class="fas fa-map-marker-alt"></i>
                    </div>
                    <h3 class="service-title">العثور على فرع</h3>
                    <p class="service-description">اعثر على أقرب فرع أو صراف آلي</p>
                    <button class="service-btn">البحث عن فروع</button>
                </div>

                <div class="service-card" onclick="showReportsPage()">
                    <div class="service-icon">
                        <i class="fas fa-chart-line"></i>
                    </div>
                    <h3 class="service-title">التقارير المالية</h3>
                    <p class="service-description">تحليل شامل لحساباتك ومعاملاتك</p>
                    <button class="service-btn">عرض التقارير</button>
                </div>

                <div class="service-card" onclick="showOffersPage()">
                    <div class="service-icon">
                        <i class="fas fa-gift"></i>
                    </div>
                    <h3 class="service-title">العروض والمزايا</h3>
                    <p class="service-description">اكتشف العروض الحصرية والمكافآت</p>
                    <button class="service-btn">عرض العروض</button>
                </div>
            </div>
        </section>

        <!-- المعاملات الأخيرة -->
        <section class="recent-transactions">
            <div class="section-header">
                <h2 class="section-title">المعاملات الأخيرة</h2>
                <a href="#" class="view-all-link" onclick="showTransactionHistory()">عرض الكل</a>
            </div>

            <div class="transactions-list">
                ${transactionsData.slice(0, 3).map((transaction, index) => `
                    <div class="transaction-item" style="animation-delay: ${index * 0.1}s">
                        <div class="transaction-icon ${transaction.color}">
                            <i class="${transaction.icon}"></i>
                        </div>
                        <div class="transaction-info">
                            <div class="transaction-header">
                                <span class="transaction-type">${transaction.type}</span>
                                <span class="transaction-amount ${transaction.amount > 0 ? 'positive' : 'negative'}">
                                    ${transaction.amount > 0 ? '+' : ''}${utils.formatCurrency(Math.abs(transaction.amount))}
                                </span>
                            </div>
                            <div class="transaction-details">
                                <span class="transaction-description">${transaction.description}</span>
                                <span class="transaction-date">${transaction.date}</span>
                            </div>
                        </div>
                    </div>
                `).join('')}
            </div>
        </section>

        <!-- الإشعارات والتنبيهات -->
        <section class="notifications">
            <h2 class="section-title">الإشعارات</h2>
            <div class="notifications-list">
                ${notificationsData.map((notification, index) => `
                    <div class="notification-item" style="animation-delay: ${index * 0.1}s">
                        <div class="notification-icon">
                            <i class="${notification.icon}"></i>
                        </div>
                        <div class="notification-content">
                            <h4 class="notification-title">${notification.title}</h4>
                            <p class="notification-message">${notification.message}</p>
                            <span class="notification-time">${notification.time}</span>
                        </div>
                    </div>
                `).join('')}
            </div>
        </section>

        <!-- إحصائيات سريعة -->
        <section class="quick-stats">
            <h2 class="section-title">إحصائيات الشهر</h2>
            <div class="stats-grid">
                ${statsData.map((stat, index) => `
                    <div class="stat-card" style="animation-delay: ${index * 0.1}s">
                        <div class="stat-icon">
                            <i class="${stat.icon}"></i>
                        </div>
                        <div class="stat-info">
                            <span class="stat-value">${stat.value}</span>
                            <span class="stat-label">${stat.label}</span>
                        </div>
                    </div>
                `).join('')}
            </div>
        </section>
    `;

    // إعادة تشغيل الرسوم المتحركة للعناصر الجديدة
    setTimeout(() => {
        const animatedElements = mainContent.querySelectorAll('.account-card, .transaction-item, .notification-item, .stat-card');
        animatedElements.forEach((element, index) => {
            element.style.opacity = '1';
            element.style.transform = 'translateY(0)';
        });
    }, 100);

    // تحديث البيانات في الصفحة الرئيسية من البيانات المحدثة
    updateDashboardData();
}

// تحديث بيانات الصفحة الرئيسية
function updateDashboardData() {
    // تحديث أرصدة الحسابات في الصفحة الرئيسية
    if (accountsDataExtended.length > 0) {
        const savingsBalance = document.querySelector('.accounts-overview .savings .balance-amount');
        const currentBalance = document.querySelector('.accounts-overview .current .balance-amount');

        if (savingsBalance) {
            savingsBalance.textContent = accountsDataExtended[0].balance.toLocaleString('ar-OM');
        }
        if (currentBalance) {
            currentBalance.textContent = accountsDataExtended[1]?.balance.toLocaleString('ar-OM') || '8,750.25';
        }
    }

    // تحديث إحصائيات الشهر بناءً على المعاملات الحديثة
    updateMonthlyStats();
}

// تحديث إحصائيات الشهر
function updateMonthlyStats() {
    const totalIncome = transactionsData
        .filter(t => t.amount > 0)
        .reduce((sum, t) => sum + t.amount, 0);

    const totalExpense = Math.abs(transactionsData
        .filter(t => t.amount < 0)
        .reduce((sum, t) => sum + t.amount, 0));

    const netChange = totalIncome - totalExpense;
    const transactionCount = transactionsData.length;

    // تحديث العرض إذا كانت الإحصائيات موجودة
    const incomeElement = document.querySelector('.quick-stats .stat-card:nth-child(1) .stat-value');
    const expenseElement = document.querySelector('.quick-stats .stat-card:nth-child(2) .stat-value');
    const transactionCountElement = document.querySelector('.quick-stats .stat-card:nth-child(3) .stat-value');

    if (incomeElement) {
        incomeElement.textContent = utils.formatCurrency(totalIncome);
    }
    if (expenseElement) {
        expenseElement.textContent = utils.formatCurrency(totalExpense);
    }
    if (transactionCountElement) {
        transactionCountElement.textContent = transactionCount;
    }
}

// بيانات تجريبية للحسابات الإضافية
const accountsDataExtended = [
    {
        id: 1,
        type: 'savings',
        name: 'حساب توفير',
        balance: 15000.50,
        currency: 'ر.ع',
        number: '****5678',
        icon: 'fas fa-piggy-bank',
        status: 'نشط',
        openDate: 'يناير 2020',
        interestRate: '2.5%'
    },
    {
        id: 2,
        type: 'current',
        name: 'حساب جاري',
        balance: 8750.25,
        currency: 'ر.ع',
        number: '****4321',
        icon: 'fas fa-university',
        status: 'نشط',
        openDate: 'مارس 2019',
        overdraft: '1000 ر.ع'
    },
    {
        id: 3,
        type: 'investment',
        name: 'حساب استثماري',
        balance: 25000.00,
        currency: 'ر.ع',
        number: '****9999',
        icon: 'fas fa-chart-line',
        status: 'نشط',
        openDate: 'يوليو 2021',
        portfolioValue: '27,500 ر.ع'
    }
];

// بيانات البطاقات
const cardsData = [
    {
        id: 1,
        type: 'debit',
        name: 'بطاقة الخصم المباشر',
        number: '**** **** **** 1234',
        expiry: '12/25',
        status: 'نشطة',
        dailyLimit: '500 ر.ع',
        monthlyLimit: '5000 ر.ع',
        icon: 'fas fa-credit-card'
    },
    {
        id: 2,
        type: 'credit',
        name: 'بطاقة الائتمان',
        number: '**** **** **** 5678',
        expiry: '06/26',
        status: 'نشطة',
        creditLimit: '2000 ر.ع',
        availableCredit: '1500 ر.ع',
        icon: 'fas fa-credit-card'
    }
];

// بيانات الفواتير
const billsData = [
    {
        id: 1,
        type: 'كهرباء',
        provider: 'شركة مسقط لتوزيع الكهرباء',
        amount: 45.50,
        dueDate: '2024-01-15',
        status: 'غير مدفوعة',
        accountNumber: '123456789'
    },
    {
        id: 2,
        type: 'ماء',
        provider: 'الهيئة العامة للمياه',
        amount: 23.75,
        dueDate: '2024-01-20',
        status: 'غير مدفوعة',
        accountNumber: '987654321'
    },
    {
        id: 3,
        type: 'اتصالات',
        provider: 'عمانتل',
        amount: 35.00,
        dueDate: '2024-01-10',
        status: 'مدفوعة',
        accountNumber: '456789123'
    }
];

// بيانات الفروع والصراف الآلي
const locationsData = [
    {
        id: 1,
        type: 'branch',
        name: 'فرع مسقط الرئيسي',
        address: 'شارع السلطان قابوس، مسقط',
        phone: '24756666',
        workingHours: '8:00 ص - 3:00 م',
        services: ['حسابات', 'قروض', 'استثمار', 'تأمين'],
        distance: '2.5 كم'
    },
    {
        id: 2,
        type: 'atm',
        name: 'صراف آلي - مجمع العريمي',
        address: 'مجمع العريمي التجاري، مسقط',
        workingHours: '24 ساعة',
        services: ['سحب نقدي', 'إيداع نقدي', 'استعلام عن الرصيد'],
        distance: '1.2 كم'
    },
    {
        id: 3,
        type: 'atm',
        name: 'صراف آلي - مطار مسقط الدولي',
        address: 'مطار مسقط الدولي، مسقط',
        workingHours: '24 ساعة',
        services: ['سحب نقدي', 'استعلام عن الرصيد'],
        distance: '15.8 كم'
    }
];

// بيانات العروض والمزايا
const offersData = [
    {
        id: 1,
        title: 'عرض خاص للعملاء الجدد',
        description: 'احصل على معدل فائدة 3% على حساب التوفير لمدة 6 أشهر',
        type: 'حسابات',
        validUntil: '2024-02-28',
        points: 500,
        featured: true
    },
    {
        id: 2,
        title: 'مكافآت استخدام البطاقة',
        description: 'احصل على نقطة واحدة مقابل كل ريال عماني تنفقه',
        type: 'بطاقات',
        validUntil: '2024-12-31',
        points: 100,
        featured: false
    },
    {
        id: 3,
        title: 'عرض التحويلات المجانية',
        description: 'تحويلات مجانية داخلية لمدة 3 أشهر',
        type: 'تحويلات',
        validUntil: '2024-03-31',
        points: 200,
        featured: true
    }
];

// تفعيل صفحة الحسابات
function showAccountsPage() {
    currentPage = 'accounts';
    updateSidebarActiveState();

    const mainContent = document.getElementById('mainContent');
    mainContent.innerHTML = `
        <header class="page-header">
            <div class="header-content">
                <h1 class="page-title">إدارة الحسابات</h1>
                <p class="page-subtitle">عرض وإدارة جميع حساباتك المصرفية</p>
            </div>
            <div class="header-actions">
                <button class="action-btn primary" onclick="showNewAccountModal()">
                    <i class="fas fa-plus"></i>
                    حساب جديد
                </button>
                <button class="action-btn secondary" onclick="exportAccountsStatement()">
                    <i class="fas fa-download"></i>
                    كشف حساب
                </button>
            </div>
        </header>

        <div class="accounts-management">
            <div class="accounts-summary">
                <div class="summary-card">
                    <div class="summary-icon">
                        <i class="fas fa-wallet"></i>
                    </div>
                    <div class="summary-info">
                        <span class="summary-value">${accountsDataExtended.length}</span>
                        <span class="summary-label">إجمالي الحسابات</span>
                    </div>
                </div>
                <div class="summary-card">
                    <div class="summary-icon">
                        <i class="fas fa-dollar-sign"></i>
                    </div>
                    <div class="summary-info">
                        <span class="summary-value">${utils.formatCurrency(accountsDataExtended.reduce((sum, acc) => sum + acc.balance, 0))}</span>
                        <span class="summary-label">إجمالي الأرصدة</span>
                    </div>
                </div>
                <div class="summary-card">
                    <div class="summary-icon">
                        <i class="fas fa-check-circle"></i>
                    </div>
                    <div class="summary-info">
                        <span class="summary-value">${accountsDataExtended.filter(acc => acc.status === 'نشط').length}</span>
                        <span class="summary-label">الحسابات النشطة</span>
                    </div>
                </div>
            </div>

            <div class="accounts-detailed">
                ${accountsDataExtended.map(account => `
                    <div class="account-detailed-card">
                        <div class="account-header">
                            <div class="account-main-info">
                                <div class="account-icon-type">
                                    <i class="${account.icon}"></i>
                                    <div class="account-details">
                                        <h3 class="account-name">${account.name}</h3>
                                        <p class="account-number">${account.number}</p>
                                    </div>
                                </div>
                                <div class="account-status ${account.status === 'نشط' ? 'active' : 'inactive'}">
                                    <i class="fas fa-circle"></i>
                                    ${account.status}
                                </div>
                            </div>
                        </div>

                        <div class="account-body">
                            <div class="account-balance-section">
                                <div class="balance-main">
                                    <span class="balance-label">الرصيد الحالي</span>
                                    <span class="balance-amount">${utils.formatCurrency(account.balance)}</span>
                                </div>
                                ${account.type === 'investment' ? `
                                    <div class="balance-additional">
                                        <span class="balance-label">قيمة المحفظة</span>
                                        <span class="balance-amount">${account.portfolioValue}</span>
                                    </div>
                                ` : ''}
                                ${account.type === 'current' ? `
                                    <div class="balance-additional">
                                        <span class="balance-label">السحب على المكشوف</span>
                                        <span class="balance-amount">${account.overdraft}</span>
                                    </div>
                                ` : ''}
                            </div>

                            <div class="account-info-section">
                                <div class="info-item">
                                    <span class="info-label">تاريخ الفتح:</span>
                                    <span class="info-value">${account.openDate}</span>
                                </div>
                                ${account.interestRate ? `
                                    <div class="info-item">
                                        <span class="info-label">معدل الفائدة:</span>
                                        <span class="info-value">${account.interestRate}</span>
                                    </div>
                                ` : ''}
                            </div>
                        </div>

                        <div class="account-actions">
                            <button class="btn-action primary" onclick="viewAccountDetails(${account.id})">
                                <i class="fas fa-eye"></i>
                                عرض التفاصيل
                            </button>
                            <button class="btn-action secondary" onclick="manageAccount(${account.id})">
                                <i class="fas fa-cog"></i>
                                إدارة الحساب
                            </button>
                        </div>
                    </div>
                `).join('')}
            </div>
        </div>
    `;

    // تحديث عنوان الصفحة
    document.title = 'الحسابات - بنك مسقط';

    // التمرير إلى أعلى الصفحة
    window.scrollTo({ top: 0, behavior: 'smooth' });
}

// تفعيل صفحة التحويلات
function showTransfersPage() {
    currentPage = 'transfers';
    updateSidebarActiveState();

    const mainContent = document.getElementById('mainContent');
    mainContent.innerHTML = `
        <header class="page-header">
            <div class="header-content">
                <h1 class="page-title">خدمات التحويل</h1>
                <p class="page-subtitle">نقل الأموال بين الحسابات أو لبنوك أخرى</p>
            </div>
            <div class="header-actions">
                <button class="action-btn primary" onclick="showNewTransferModal()">
                    <i class="fas fa-exchange-alt"></i>
                    تحويل جديد
                </button>
            </div>
        </header>

        <div class="transfers-management">
            <div class="transfer-options">
                <div class="transfer-card" onclick="showInternalTransfer()">
                    <div class="transfer-icon">
                        <i class="fas fa-exchange-alt"></i>
                    </div>
                    <h3 class="transfer-title">تحويل داخلي</h3>
                    <p class="transfer-description">تحويل بين حساباتك في بنك مسقط</p>
                    <button class="transfer-btn">بدء التحويل</button>
                </div>

                <div class="transfer-card" onclick="showExternalTransfer()">
                    <div class="transfer-icon">
                        <i class="fas fa-university"></i>
                    </div>
                    <h3 class="transfer-title">تحويل خارجي</h3>
                    <p class="transfer-description">تحويل لبنوك أخرى في السلطنة</p>
                    <button class="transfer-btn">بدء التحويل</button>
                </div>

                <div class="transfer-card" onclick="showInternationalTransfer()">
                    <div class="transfer-icon">
                        <i class="fas fa-globe"></i>
                    </div>
                    <h3 class="transfer-title">تحويل دولي</h3>
                    <p class="transfer-description">تحويل للحسابات الدولية</p>
                    <button class="transfer-btn">بدء التحويل</button>
                </div>
            </div>

            <div class="transfer-history">
                <h3>التحويلات الأخيرة</h3>
                <div class="transfers-list">
                    <div class="transfer-item">
                        <div class="transfer-info">
                            <div class="transfer-header">
                                <span class="transfer-type">تحويل داخلي</span>
                                <span class="transfer-amount">-150.00 ر.ع</span>
                            </div>
                            <div class="transfer-details">
                                <span class="transfer-description">تحويل إلى حساب التوفير</span>
                                <span class="transfer-date">اليوم، 2:30 م</span>
                            </div>
                        </div>
                        <div class="transfer-status success">
                            <i class="fas fa-check-circle"></i>
                            مكتمل
                        </div>
                    </div>

                    <div class="transfer-item">
                        <div class="transfer-info">
                            <div class="transfer-header">
                                <span class="transfer-type">تحويل خارجي</span>
                                <span class="transfer-amount">-500.00 ر.ع</span>
                            </div>
                            <div class="transfer-details">
                                <span class="transfer-description">تحويل لبنك عمان العربي</span>
                                <span class="transfer-date">أمس، 10:15 ص</span>
                            </div>
                        </div>
                        <div class="transfer-status pending">
                            <i class="fas fa-clock"></i>
                            قيد المعالجة
                        </div>
                    </div>
                </div>
            </div>
        </div>
    `;
}

// تفعيل صفحة البطاقات
function showCardsPage() {
    currentPage = 'cards';
    updateSidebarActiveState();

    const mainContent = document.getElementById('mainContent');
    mainContent.innerHTML = `
        <header class="page-header">
            <div class="header-content">
                <h1 class="page-title">إدارة البطاقات</h1>
                <p class="page-subtitle">إدارة ومراقبة جميع بطاقاتك المصرفية</p>
            </div>
            <div class="header-actions">
                <button class="action-btn primary" onclick="requestNewCard()">
                    <i class="fas fa-plus"></i>
                    طلب بطاقة جديدة
                </button>
            </div>
        </header>

        <div class="cards-management">
            <div class="cards-grid">
                ${cardsData.map(card => `
                    <div class="card-management-item">
                        <div class="card-visual">
                            <div class="card-front">
                                <div class="card-header">
                                    <div class="card-logo">
                                        <i class="fas fa-university"></i>
                                        <span>بنك مسقط</span>
                                    </div>
                                    <div class="card-type">
                                        <i class="${card.icon}"></i>
                                        <span>${card.name}</span>
                                    </div>
                                </div>
                                <div class="card-number">
                                    <span>${card.number}</span>
                                </div>
                                <div class="card-footer">
                                    <div class="card-expiry">
                                        <span>صالحة حتى</span>
                                        <span>${card.expiry}</span>
                                    </div>
                                    <div class="card-status ${card.status === 'نشطة' ? 'active' : 'inactive'}">
                                        ${card.status}
                                    </div>
                                </div>
                            </div>
                        </div>

                        <div class="card-details">
                            ${card.type === 'debit' ? `
                                <div class="card-limits">
                                    <div class="limit-item">
                                        <span class="limit-label">الحد اليومي:</span>
                                        <span class="limit-value">${card.dailyLimit}</span>
                                    </div>
                                    <div class="limit-item">
                                        <span class="limit-label">الحد الشهري:</span>
                                        <span class="limit-value">${card.monthlyLimit}</span>
                                    </div>
                                </div>
                            ` : `
                                <div class="card-limits">
                                    <div class="limit-item">
                                        <span class="limit-label">الحد الائتماني:</span>
                                        <span class="limit-value">${card.creditLimit}</span>
                                    </div>
                                    <div class="limit-item">
                                        <span class="limit-label">الرصيد المتاح:</span>
                                        <span class="limit-value">${card.availableCredit}</span>
                                    </div>
                                </div>
                            `}

                            <div class="card-actions">
                                <button class="btn-card-action primary" onclick="viewCardDetails(${card.id})">
                                    <i class="fas fa-eye"></i>
                                    عرض التفاصيل
                                </button>
                                <button class="btn-card-action secondary" onclick="manageCardLimits(${card.id})">
                                    <i class="fas fa-sliders-h"></i>
                                    إدارة الحدود
                                </button>
                                <button class="btn-card-action danger" onclick="toggleCardStatus(${card.id})">
                                    <i class="fas fa-ban"></i>
                                    ${card.status === 'نشطة' ? 'إيقاف مؤقت' : 'تفعيل'}
                                </button>
                            </div>
                        </div>
                    </div>
                `).join('')}
            </div>
        </div>
    `;
}

// تفعيل صفحة الفواتير
function showBillsPage() {
    currentPage = 'bills';
    updateSidebarActiveState();

    const mainContent = document.getElementById('mainContent');
    mainContent.innerHTML = `
        <header class="page-header">
            <div class="header-content">
                <h1 class="page-title">دفع الفواتير</h1>
                <p class="page-subtitle">دفع فواتيرك الإلكترونية بسهولة وأمان</p>
            </div>
            <div class="header-actions">
                <button class="action-btn primary" onclick="addNewBill()">
                    <i class="fas fa-plus"></i>
                    إضافة فاتورة جديدة
                </button>
            </div>
        </header>

        <div class="bills-management">
            <div class="bills-categories">
                <button class="category-tab active" onclick="filterBillsByCategory('all')">
                    <i class="fas fa-receipt"></i>
                    جميع الفواتير
                </button>
                <button class="category-tab" onclick="filterBillsByCategory('utilities')">
                    <i class="fas fa-bolt"></i>
                    المرافق العامة
                </button>
                <button class="category-tab" onclick="filterBillsByCategory('telecom')">
                    <i class="fas fa-phone"></i>
                    الاتصالات
                </button>
                <button class="category-tab" onclick="filterBillsByCategory('paid')">
                    <i class="fas fa-check-circle"></i>
                    المدفوعة
                </button>
            </div>

            <div class="bills-list">
                ${billsData.map(bill => `
                    <div class="bill-item ${bill.status === 'مدفوعة' ? 'paid' : 'unpaid'}">
                        <div class="bill-icon">
                            <i class="fas fa-${bill.type === 'كهرباء' ? 'bolt' : bill.type === 'ماء' ? 'tint' : 'phone'}"></i>
                        </div>
                        <div class="bill-info">
                            <div class="bill-header">
                                <div class="bill-provider">${bill.provider}</div>
                                <div class="bill-amount ${bill.status === 'مدفوعة' ? 'paid' : 'unpaid'}">
                                    ${utils.formatCurrency(bill.amount)}
                                </div>
                            </div>
                            <div class="bill-details">
                                <div class="bill-type">${bill.type}</div>
                                <div class="bill-due-date">تاريخ الاستحقاق: ${new Date(bill.dueDate).toLocaleDateString('ar-OM')}</div>
                                <div class="bill-account">رقم الحساب: ${bill.accountNumber}</div>
                            </div>
                        </div>
                        <div class="bill-actions">
                            ${bill.status === 'مدفوعة' ? `
                                <div class="bill-status paid">
                                    <i class="fas fa-check-circle"></i>
                                    مدفوعة
                                </div>
                                <button class="btn-bill secondary" onclick="viewBillReceipt(${bill.id})">
                                    <i class="fas fa-receipt"></i>
                                    الإيصال
                                </button>
                            ` : `
                                <div class="bill-status unpaid">
                                    <i class="fas fa-clock"></i>
                                    غير مدفوعة
                                </div>
                                <button class="btn-bill primary" onclick="payBill(${bill.id})">
                                    <i class="fas fa-credit-card"></i>
                                    دفع الآن
                                </button>
                            `}
                        </div>
                    </div>
                `).join('')}
            </div>
        </div>
    `;
}

// تفعيل صفحة الفروع والصراف الآلي
function showLocationsPage() {
    currentPage = 'locations';
    updateSidebarActiveState();

    const mainContent = document.getElementById('mainContent');
    mainContent.innerHTML = `
        <header class="page-header">
            <div class="header-content">
                <h1 class="page-title">الفروع والصراف الآلي</h1>
                <p class="page-subtitle">اعثر على أقرب فرع أو صراف آلي لبنك مسقط</p>
            </div>
            <div class="header-actions">
                <button class="action-btn secondary" onclick="showMapView()">
                    <i class="fas fa-map"></i>
                    عرض الخريطة
                </button>
            </div>
        </header>

        <div class="locations-management">
            <div class="location-filters">
                <div class="filter-toggle">
                    <button class="filter-btn active" onclick="filterLocations('all')">
                        <i class="fas fa-list"></i>
                        الكل
                    </button>
                    <button class="filter-btn" onclick="filterLocations('branches')">
                        <i class="fas fa-building"></i>
                        الفروع
                    </button>
                    <button class="filter-btn" onclick="filterLocations('atms')">
                        <i class="fas fa-cash-register"></i>
                        الصراف الآلي
                    </button>
                </div>
                <div class="location-search">
                    <input type="text" placeholder="البحث عن موقع..." id="locationSearch">
                    <i class="fas fa-search"></i>
                </div>
            </div>

            <div class="locations-list">
                ${locationsData.map(location => `
                    <div class="location-item">
                        <div class="location-icon">
                            <i class="fas fa-${location.type === 'branch' ? 'building' : 'cash-register'}"></i>
                        </div>
                        <div class="location-info">
                            <div class="location-header">
                                <h3 class="location-name">${location.name}</h3>
                                <div class="location-distance">
                                    <i class="fas fa-map-marker-alt"></i>
                                    ${location.distance}
                                </div>
                            </div>
                            <div class="location-details">
                                <div class="location-address">
                                    <i class="fas fa-map-marker-alt"></i>
                                    ${location.address}
                                </div>
                                <div class="location-contact">
                                    <i class="fas fa-phone"></i>
                                    ${location.phone}
                                </div>
                                <div class="location-hours">
                                    <i class="fas fa-clock"></i>
                                    ${location.workingHours}
                                </div>
                            </div>
                            <div class="location-services">
                                ${location.services.map(service => `<span class="service-tag">${service}</span>`).join('')}
                            </div>
                        </div>
                        <div class="location-actions">
                            <button class="btn-location primary" onclick="getDirections('${location.name}', '${location.address}')">
                                <i class="fas fa-directions"></i>
                                الاتجاهات
                            </button>
                            <button class="btn-location secondary" onclick="callLocation('${location.phone}')">
                                <i class="fas fa-phone"></i>
                                اتصال
                            </button>
                        </div>
                    </div>
                `).join('')}
            </div>
        </div>
    `;
}

// تفعيل صفحة التقارير
function showReportsPage() {
    currentPage = 'reports';
    updateSidebarActiveState();

    const mainContent = document.getElementById('mainContent');
    mainContent.innerHTML = `
        <header class="page-header">
            <div class="header-content">
                <h1 class="page-title">التقارير المالية</h1>
                <p class="page-subtitle">تحليل شامل لحساباتك ومعاملاتك المالية</p>
            </div>
            <div class="header-actions">
                <button class="action-btn primary" onclick="generateCustomReport()">
                    <i class="fas fa-plus"></i>
                    تقرير مخصص
                </button>
                <button class="action-btn secondary" onclick="exportReport()">
                    <i class="fas fa-download"></i>
                    تصدير التقرير
                </button>
            </div>
        </header>

        <div class="reports-management">
            <div class="report-filters">
                <div class="filter-row">
                    <div class="filter-group">
                        <label>نوع التقرير:</label>
                        <select id="reportType">
                            <option value="account-summary">ملخص الحسابات</option>
                            <option value="transactions">المعاملات</option>
                            <option value="income-expense">الإيرادات والمصروفات</option>
                            <option value="cards">البطاقات</option>
                        </select>
                    </div>
                    <div class="filter-group">
                        <label>الفترة الزمنية:</label>
                        <select id="reportPeriod">
                            <option value="month">الشهر الحالي</option>
                            <option value="3months">3 أشهر</option>
                            <option value="6months">6 أشهر</option>
                            <option value="year">السنة الحالية</option>
                        </select>
                    </div>
                    <button class="btn-generate" onclick="generateReport()">
                        <i class="fas fa-chart-bar"></i>
                        إنشاء التقرير
                    </button>
                </div>
            </div>

            <div class="reports-content">
                <div class="report-summary">
                    <h3>ملخص الفترة الحالية</h3>
                    <div class="summary-stats">
                        <div class="stat-card">
                            <div class="stat-icon income">
                                <i class="fas fa-arrow-up"></i>
                            </div>
                            <div class="stat-info">
                                <span class="stat-value">+2,450 ر.ع</span>
                                <span class="stat-label">إجمالي الإيرادات</span>
                            </div>
                        </div>
                        <div class="stat-card">
                            <div class="stat-icon expense">
                                <i class="fas fa-arrow-down"></i>
                            </div>
                            <div class="stat-info">
                                <span class="stat-value">-1,800 ر.ع</span>
                                <span class="stat-label">إجمالي المصروفات</span>
                            </div>
                        </div>
                        <div class="stat-card">
                            <div class="stat-icon balance">
                                <i class="fas fa-equals"></i>
                            </div>
                            <div class="stat-info">
                                <span class="stat-value">+650 ر.ع</span>
                                <span class="stat-label">صافي التغيير</span>
                            </div>
                        </div>
                    </div>
                </div>

                <div class="report-charts">
                    <div class="chart-container">
                        <h4>اتجاهات المعاملات</h4>
                        <canvas id="transactionsChart" width="400" height="200"></canvas>
                    </div>
                    <div class="chart-container">
                        <h4>توزيع المصروفات</h4>
                        <canvas id="expensesChart" width="400" height="200"></canvas>
                    </div>
                </div>
            </div>
        </div>
    `;

    // إنشاء الرسوم البيانية بعد تحميل الصفحة
    setTimeout(() => {
        createCharts();
    }, 100);
}

// تفعيل صفحة العروض والمزايا
function showOffersPage() {
    currentPage = 'offers';
    updateSidebarActiveState();

    const mainContent = document.getElementById('mainContent');
    mainContent.innerHTML = `
        <header class="page-header">
            <div class="header-content">
                <h1 class="page-title">العروض والمزايا</h1>
                <p class="page-subtitle">اكتشف العروض الحصرية والمزايا الخاصة بك</p>
            </div>
            <div class="header-actions">
                <button class="action-btn secondary" onclick="viewAllOffers()">
                    <i class="fas fa-eye"></i>
                    عرض الكل
                </button>
            </div>
        </header>

        <div class="offers-management">
            <div class="offers-categories">
                <button class="category-tab active" onclick="filterOffers('all')">
                    <i class="fas fa-star"></i>
                    جميع العروض
                </button>
                <button class="category-tab" onclick="filterOffers('featured')">
                    <i class="fas fa-fire"></i>
                    مميزة
                </button>
                <button class="category-tab" onclick="filterOffers('accounts')">
                    <i class="fas fa-wallet"></i>
                    الحسابات
                </button>
                <button class="category-tab" onclick="filterOffers('cards')">
                    <i class="fas fa-credit-card"></i>
                    البطاقات
                </button>
            </div>

            <div class="offers-grid">
                ${offersData.map(offer => `
                    <div class="offer-card ${offer.featured ? 'featured' : ''}">
                        ${offer.featured ? '<div class="featured-badge">عرض مميز</div>' : ''}
                        <div class="offer-header">
                            <div class="offer-icon">
                                <i class="fas fa-${offer.type === 'حسابات' ? 'wallet' : offer.type === 'بطاقات' ? 'credit-card' : 'exchange-alt'}"></i>
                            </div>
                            <div class="offer-title-section">
                                <h3 class="offer-title">${offer.title}</h3>
                                <div class="offer-type">${offer.type}</div>
                            </div>
                        </div>

                        <div class="offer-body">
                            <p class="offer-description">${offer.description}</p>
                            <div class="offer-validity">
                                <i class="fas fa-calendar-alt"></i>
                                <span>صالح حتى: ${new Date(offer.validUntil).toLocaleDateString('ar-OM')}</span>
                            </div>
                            <div class="offer-points">
                                <i class="fas fa-coins"></i>
                                <span>${offer.points} نقطة مكافأة</span>
                            </div>
                        </div>

                        <div class="offer-actions">
                            <button class="btn-offer primary" onclick="activateOffer(${offer.id})">
                                <i class="fas fa-check"></i>
                                تفعيل العرض
                            </button>
                            <button class="btn-offer secondary" onclick="shareOffer(${offer.id})">
                                <i class="fas fa-share"></i>
                                مشاركة
                            </button>
                        </div>
                    </div>
                `).join('')}
            </div>

            <div class="loyalty-program">
                <h3>برنامج المكافآت</h3>
                <div class="loyalty-stats">
                    <div class="loyalty-card">
                        <div class="loyalty-icon">
                            <i class="fas fa-trophy"></i>
                        </div>
                        <div class="loyalty-info">
                            <span class="loyalty-value">1,247</span>
                            <span class="loyalty-label">إجمالي النقاط</span>
                        </div>
                    </div>
                    <div class="loyalty-card">
                        <div class="loyalty-icon">
                            <i class="fas fa-gift"></i>
                        </div>
                        <div class="loyalty-info">
                            <span class="loyalty-value">3</span>
                            <span class="loyalty-label">العروض المتاحة</span>
                        </div>
                    </div>
                    <div class="loyalty-card">
                        <div class="loyalty-icon">
                            <i class="fas fa-calendar"></i>
                        </div>
                        <div class="loyalty-info">
                            <span class="loyalty-value">156</span>
                            <span class="loyalty-label">نقاط الشهر الحالي</span>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    `;
}

// تحديث الحالة النشطة في الشريط الجانبي
function updateSidebarActiveState() {
    const sidebarItems = document.querySelectorAll('.sidebar-nav .nav-item');
    sidebarItems.forEach(item => {
        item.classList.remove('active');
    });

    const activeItem = document.querySelector(`.sidebar-nav .nav-item[onclick*="${currentPage}"]`);
    if (activeItem) {
        activeItem.classList.add('active');
    }

    // تحديث الحالة النشطة في الشريط السفلي للهواتف المحمولة
    updateBottomNavActiveState();
}

// تحديث الحالة النشطة في الشريط السفلي
function updateBottomNavActiveState() {
    const bottomNavItems = document.querySelectorAll('.bottom-nav-item');
    bottomNavItems.forEach(item => {
        item.classList.remove('active');
    });

    // تحديد العنصر النشط بناءً على الصفحة الحالية
    let activeSelector = '';
    switch(currentPage) {
        case 'dashboard':
            activeSelector = '.bottom-nav-item:nth-child(1)';
            break;
        case 'accounts':
            activeSelector = '.bottom-nav-item:nth-child(2)';
            break;
        case 'qr':
            activeSelector = '.bottom-nav-item:nth-child(3)';
            break;
        case 'history':
            activeSelector = '.bottom-nav-item:nth-child(4)';
            break;
        case 'profile':
            activeSelector = '.bottom-nav-item:nth-child(5)';
            break;
    }

    const activeBottomItem = document.querySelector(activeSelector);
    if (activeBottomItem) {
        activeBottomItem.classList.add('active');
    }
}

// دالة للانتقال السلس بين الصفحات مع تأثيرات
function navigateToPage(pageFunction, pageName) {
    const mainContent = document.getElementById('mainContent');

    // إضافة تأثير الخروج
    mainContent.style.opacity = '0';
    mainContent.style.transform = 'translateY(20px)';

    setTimeout(() => {
        // استدعاء دالة الصفحة الجديدة
        pageFunction();

        // إضافة تأثير الدخول
        mainContent.style.opacity = '1';
        mainContent.style.transform = 'translateY(0)';

        // تحديث عنوان الصفحة
        updatePageTitle(pageName);

        // التمرير إلى أعلى الصفحة
        window.scrollTo({ top: 0, behavior: 'smooth' });
    }, 300);
}

// تحديث عنوان الصفحة
function updatePageTitle(pageName) {
    const pageTitles = {
        'dashboard': 'الرئيسية - بنك مسقط',
        'accounts': 'الحسابات - بنك مسقط',
        'transfers': 'التحويلات - بنك مسقط',
        'cards': 'البطاقات - بنك مسقط',
        'bills': 'الفواتير - بنك مسقط',
        'locations': 'الفروع والصراف الآلي - بنك مسقط',
        'reports': 'التقارير - بنك مسقط',
        'offers': 'العروض والمزايا - بنك مسقط'
    };

    document.title = pageTitles[pageName] || 'بنك مسقط';
}

// دوال مساعدة للوظائف الجديدة
function showNewAccountModal() {
    showModal('فتح حساب جديد', `
        <div class="new-account-form">
            <div class="form-section">
                <h4>نوع الحساب</h4>
                <div class="account-type-options">
                    <div class="account-option" onclick="selectAccountType('savings')">
                        <i class="fas fa-piggy-bank"></i>
                        <span>حساب توفير</span>
                    </div>
                    <div class="account-option" onclick="selectAccountType('current')">
                        <i class="fas fa-university"></i>
                        <span>حساب جاري</span>
                    </div>
                    <div class="account-option" onclick="selectAccountType('investment')">
                        <i class="fas fa-chart-line"></i>
                        <span>حساب استثماري</span>
                    </div>
                </div>
            </div>
            <div class="form-section">
                <h4>البيانات الشخصية</h4>
                <div class="form-group">
                    <label>الاسم الكامل:</label>
                    <input type="text" class="form-input" placeholder="أدخل اسمك الكامل">
                </div>
                <div class="form-group">
                    <label>رقم الهوية:</label>
                    <input type="text" class="form-input" placeholder="أدخل رقم الهوية">
                </div>
            </div>
            <div class="form-actions">
                <button class="btn secondary" onclick="closeModal()">إلغاء</button>
                <button class="btn primary" onclick="submitNewAccount()">فتح الحساب</button>
            </div>
        </div>
    `);
}

// دوال إضافية للحسابات
function viewAccountDetails(accountId) {
    const account = accountsDataExtended.find(acc => acc.id === accountId);
    showModal(`تفاصيل ${account.name}`, `
        <div class="account-details-modal">
            <div class="account-overview">
                <div class="account-icon-large">
                    <i class="${account.icon}"></i>
                </div>
                <div class="account-main-info">
                    <h3>${account.name}</h3>
                    <p class="account-number">${account.number}</p>
                    <p class="account-balance">${utils.formatCurrency(account.balance)}</p>
                </div>
            </div>

            <div class="account-full-details">
                <div class="details-section">
                    <h4>معلومات الحساب</h4>
                    <div class="detail-row">
                        <span class="detail-label">نوع الحساب:</span>
                        <span class="detail-value">${account.name}</span>
                    </div>
                    <div class="detail-row">
                        <span class="detail-label">رقم الحساب:</span>
                        <span class="detail-value">${account.number}</span>
                    </div>
                    <div class="detail-row">
                        <span class="detail-label">تاريخ الفتح:</span>
                        <span class="detail-value">${account.openDate}</span>
                    </div>
                    <div class="detail-row">
                        <span class="detail-label">الحالة:</span>
                        <span class="detail-value status ${account.status}">${account.status}</span>
                    </div>
                </div>

                ${account.interestRate ? `
                    <div class="details-section">
                        <h4>معلومات التوفير</h4>
                        <div class="detail-row">
                            <span class="detail-label">معدل الفائدة:</span>
                            <span class="detail-value">${account.interestRate}</span>
                        </div>
                        <div class="detail-row">
                            <span class="detail-label">الفائدة المكتسبة (الشهر الحالي):</span>
                            <span class="detail-value">${utils.formatCurrency(account.balance * (parseFloat(account.interestRate) / 100 / 12))}</span>
                        </div>
                    </div>
                ` : ''}

                ${account.overdraft ? `
                    <div class="details-section">
                        <h4>السحب على المكشوف</h4>
                        <div class="detail-row">
                            <span class="detail-label">الحد المسموح:</span>
                            <span class="detail-value">${account.overdraft}</span>
                        </div>
                        <div class="detail-row">
                            <span class="detail-label">المبلغ المستخدم:</span>
                            <span class="detail-value">0 ر.ع</span>
                        </div>
                    </div>
                ` : ''}
            </div>

            <div class="account-actions">
                <button class="btn primary" onclick="generateAccountStatement(${accountId})">
                    <i class="fas fa-download"></i>
                    كشف حساب
                </button>
                <button class="btn secondary" onclick="closeModal()">
                    إغلاق
                </button>
            </div>
        </div>
    `);
}

function manageAccount(accountId) {
    showModal('إدارة الحساب', `
        <div class="account-management-modal">
            <div class="management-options">
                <button class="management-option" onclick="changeAccountSettings()">
                    <i class="fas fa-cog"></i>
                    <span>إعدادات الحساب</span>
                </button>
                <button class="management-option" onclick="setAccountAlerts()">
                    <i class="fas fa-bell"></i>
                    <span>تنبيهات الحساب</span>
                </button>
                <button class="management-option" onclick="viewAccountLimits()">
                    <i class="fas fa-sliders-h"></i>
                    <span>حدود الحساب</span>
                </button>
                <button class="management-option danger" onclick="closeAccount()">
                    <i class="fas fa-times"></i>
                    <span>إغلاق الحساب</span>
                </button>
            </div>
        </div>
    `);
}

function exportAccountsStatement() {
    showToast('جاري إعداد كشف الحساب...', 'info');
    setTimeout(() => {
        showToast('تم تصدير كشف الحساب بنجاح', 'success');
    }, 2000);
}

// دوال التحويلات
function showInternalTransfer() {
    showModal('تحويل داخلي', `
        <div class="transfer-form">
            <div class="form-group">
                <label>من حساب:</label>
                <select class="form-select" id="fromAccount">
                    ${accountsDataExtended.map(account => `
                        <option value="${account.id}">${account.name} - ${utils.formatCurrency(account.balance)}</option>
                    `).join('')}
                </select>
            </div>
            <div class="form-group">
                <label>إلى حساب:</label>
                <select class="form-select" id="toAccount">
                    ${accountsDataExtended.map(account => `
                        <option value="${account.id}">${account.name} - ${account.number}</option>
                    `).join('')}
                </select>
            </div>
            <div class="form-group">
                <label>المبلغ:</label>
                <input type="number" class="form-input" id="transferAmount" placeholder="أدخل المبلغ" step="0.001">
            </div>
            <div class="form-group">
                <label>الوصف:</label>
                <input type="text" class="form-input" id="transferDescription" placeholder="وصف التحويل (اختياري)">
            </div>
            <div class="transfer-summary">
                <div class="summary-row">
                    <span>رسوم التحويل:</span>
                    <span class="fee">مجاني</span>
                </div>
                <div class="summary-row">
                    <span>وقت التنفيذ:</span>
                    <span class="time">فوري</span>
                </div>
            </div>
            <div class="form-actions">
                <button class="btn secondary" onclick="closeModal()">إلغاء</button>
                <button class="btn primary" onclick="processInternalTransfer()">تأكيد التحويل</button>
            </div>
        </div>
    `);
}

function processInternalTransfer() {
    const fromAccount = document.getElementById('fromAccount').value;
    const toAccount = document.getElementById('toAccount').value;
    const amount = parseFloat(document.getElementById('transferAmount').value);
    const description = document.getElementById('transferDescription').value;

    if (amount <= 0) {
        showToast('يرجى إدخال مبلغ صالح', 'error');
        return;
    }

    const fromAcc = accountsDataExtended.find(acc => acc.id == fromAccount);
    if (amount > fromAcc.balance) {
        showToast('رصيد غير كافي', 'error');
        return;
    }

    utils.showLoading(document.querySelector('.modal'));

    setTimeout(() => {
        fromAcc.balance -= amount;
        const toAcc = accountsDataExtended.find(acc => acc.id == toAccount);
        toAcc.balance += amount;

        utils.hideLoading(document.querySelector('.modal'));
        closeModal();
        showToast(`تم التحويل بنجاح: ${utils.formatCurrency(amount)}`, 'success');

        // تحديث الصفحة إذا كانت صفحة الحسابات مفتوحة
        if (currentPage === 'accounts') {
            showAccountsPage();
        }
    }, 2000);
}

// دوال البطاقات
function viewCardDetails(cardId) {
    const card = cardsData.find(c => c.id === cardId);
    showModal(`تفاصيل ${card.name}`, `
        <div class="card-details-modal">
            <div class="card-overview">
                <div class="card-visual-small">
                    <div class="card-number-display">${card.number}</div>
                    <div class="card-expiry-display">صالحة حتى ${card.expiry}</div>
                </div>
            </div>

            <div class="card-info-sections">
                <div class="info-section">
                    <h4>معلومات البطاقة</h4>
                    <div class="info-row">
                        <span>نوع البطاقة:</span>
                        <span>${card.name}</span>
                    </div>
                    <div class="info-row">
                        <span>رقم البطاقة:</span>
                        <span>${card.number}</span>
                    </div>
                    <div class="info-row">
                        <span>تاريخ الانتهاء:</span>
                        <span>${card.expiry}</span>
                    </div>
                    <div class="info-row">
                        <span>الحالة:</span>
                        <span class="status ${card.status}">${card.status}</span>
                    </div>
                </div>

                ${card.type === 'debit' ? `
                    <div class="info-section">
                        <h4>حدود البطاقة</h4>
                        <div class="info-row">
                            <span>الحد اليومي:</span>
                            <span>${card.dailyLimit}</span>
                        </div>
                        <div class="info-row">
                            <span>الحد الشهري:</span>
                            <span>${card.monthlyLimit}</span>
                        </div>
                        <div class="info-row">
                            <span>المبلغ المستخدم اليوم:</span>
                            <span>150 ر.ع</span>
                        </div>
                    </div>
                ` : `
                    <div class="info-section">
                        <h4>معلومات الائتمان</h4>
                        <div class="info-row">
                            <span>الحد الائتماني:</span>
                            <span>${card.creditLimit}</span>
                        </div>
                        <div class="info-row">
                            <span>الرصيد المتاح:</span>
                            <span>${card.availableCredit}</span>
                        </div>
                        <div class="info-row">
                            <span>الحد الأدنى للدفع:</span>
                            <span>100 ر.ع</span>
                        </div>
                    </div>
                `}
            </div>

            <div class="card-actions">
                <button class="btn primary" onclick="requestCardReplacement(${cardId})">
                    <i class="fas fa-exchange-alt"></i>
                    طلب بديلة
                </button>
                <button class="btn secondary" onclick="viewCardStatement(${cardId})">
                    <i class="fas fa-receipt"></i>
                    كشف البطاقة
                </button>
                <button class="btn secondary" onclick="closeModal()">
                    إغلاق
                </button>
            </div>
        </div>
    `);
}

function toggleCardStatus(cardId) {
    const card = cardsData.find(c => c.id === cardId);
    const newStatus = card.status === 'نشطة' ? 'غير نشطة' : 'نشطة';

    showModal('تأكيد العملية', `
        <div class="confirmation-modal">
            <div class="confirmation-icon">
                <i class="fas fa-question-circle"></i>
            </div>
            <h3>تأكيد ${card.status === 'نشطة' ? 'إيقاف' : 'تفعيل'} البطاقة</h3>
            <p>هل أنت متأكد من أنك تريد ${card.status === 'نشطة' ? 'إيقاف' : 'تفعيل'} البطاقة ${card.number}؟</p>
            <div class="confirmation-actions">
                <button class="btn secondary" onclick="closeModal()">إلغاء</button>
                <button class="btn primary" onclick="confirmToggleCard(${cardId}, '${newStatus}')">تأكيد</button>
            </div>
        </div>
    `);
}

function confirmToggleCard(cardId, newStatus) {
    const card = cardsData.find(c => c.id === cardId);
    card.status = newStatus;

    closeModal();
    showToast(`تم ${newStatus === 'نشطة' ? 'تفعيل' : 'إيقاف'} البطاقة بنجاح`, 'success');

    // تحديث الصفحة إذا كانت صفحة البطاقات مفتوحة
    if (currentPage === 'cards') {
        showCardsPage();
    }
}

// دوال الفواتير
function payBill(billId) {
    const bill = billsData.find(b => b.id === billId);
    showModal(`دفع فاتورة - ${bill.provider}`, `
        <div class="bill-payment-modal">
            <div class="bill-info">
                <h4>تفاصيل الفاتورة</h4>
                <div class="bill-summary">
                    <div class="bill-row">
                        <span>نوع الفاتورة:</span>
                        <span>${bill.type}</span>
                    </div>
                    <div class="bill-row">
                        <span>المقدم:</span>
                        <span>${bill.provider}</span>
                    </div>
                    <div class="bill-row">
                        <span>رقم الحساب:</span>
                        <span>${bill.accountNumber}</span>
                    </div>
                    <div class="bill-row">
                        <span>المبلغ:</span>
                        <span class="amount">${utils.formatCurrency(bill.amount)}</span>
                    </div>
                    <div class="bill-row">
                        <span>تاريخ الاستحقاق:</span>
                        <span>${new Date(bill.dueDate).toLocaleDateString('ar-OM')}</span>
                    </div>
                </div>
            </div>

            <div class="payment-method">
                <h4>طريقة الدفع</h4>
                <div class="payment-options">
                    <div class="payment-option" onclick="selectPaymentMethod('account')">
                        <i class="fas fa-university"></i>
                        <span>حساب بنكي</span>
                    </div>
                    <div class="payment-option" onclick="selectPaymentMethod('card')">
                        <i class="fas fa-credit-card"></i>
                        <span>بطاقة ائتمان</span>
                    </div>
                </div>
                <div class="payment-account" id="paymentAccountSection" style="display: none;">
                    <label>اختر الحساب:</label>
                    <select class="form-select" id="paymentAccount">
                        ${accountsDataExtended.map(account => `
                            <option value="${account.id}">${account.name} - ${utils.formatCurrency(account.balance)}</option>
                        `).join('')}
                    </select>
                </div>
            </div>

            <div class="payment-actions">
                <button class="btn secondary" onclick="closeModal()">إلغاء</button>
                <button class="btn primary" onclick="confirmBillPayment(${billId})">دفع الفاتورة</button>
            </div>
        </div>
    `);
}

function confirmBillPayment(billId) {
    const bill = billsData.find(b => b.id === billId);
    const paymentAccount = document.getElementById('paymentAccount').value;

    utils.showLoading(document.querySelector('.modal'));

    setTimeout(() => {
        bill.status = 'مدفوعة';
        utils.hideLoading(document.querySelector('.modal'));
        closeModal();
        showToast(`تم دفع فاتورة ${bill.provider} بنجاح`, 'success');

        // تحديث الصفحة إذا كانت صفحة الفواتير مفتوحة
        if (currentPage === 'bills') {
            showBillsPage();
        }
    }, 2000);
}

// دوال المواقع
function getDirections(name, address) {
    const url = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(address)}`;
    window.open(url, '_blank');
    showToast(`فتح الخرائط لـ ${name}`, 'info');
}

function callLocation(phone) {
    window.location.href = `tel:${phone}`;
}

// دوال التقارير
function createCharts() {
    // هنا يمكن إضافة مكتبات الرسوم البيانية مثل Chart.js
    // للآن سنعرض رسالة توضيحية
    const charts = document.querySelectorAll('.chart-container');
    charts.forEach(chart => {
        const canvas = chart.querySelector('canvas');
        if (canvas) {
            const ctx = canvas.getContext('2d');
            // رسم بياني بسيط كعنصر نائب
            ctx.fillStyle = 'var(--primary-color)';
            ctx.fillRect(50, 50, canvas.width - 100, canvas.height - 100);
            ctx.fillStyle = 'var(--white)';
            ctx.font = '16px Cairo';
            ctx.textAlign = 'center';
            ctx.fillText('الرسم البياني', canvas.width / 2, canvas.height / 2);
        }
    });
}

function generateReport() {
    showToast('جاري إعداد التقرير...', 'info');
    setTimeout(() => {
        showToast('تم إنشاء التقرير بنجاح', 'success');
    }, 2000);
}

function exportReport() {
    showToast('جاري تصدير التقرير...', 'info');
    setTimeout(() => {
        showToast('تم تصدير التقرير بنجاح', 'success');
    }, 2000);
}

// دوال العروض
function activateOffer(offerId) {
    const offer = offersData.find(o => o.id === offerId);
    showModal('تفعيل العرض', `
        <div class="offer-activation-modal">
            <div class="offer-summary">
                <h4>${offer.title}</h4>
                <p>${offer.description}</p>
                <div class="offer-rewards">
                    <div class="reward-item">
                        <i class="fas fa-coins"></i>
                        <span>${offer.points} نقطة مكافأة</span>
                    </div>
                </div>
            </div>
            <div class="activation-confirmation">
                <p>هل تريد تفعيل هذا العرض؟</p>
                <div class="confirmation-actions">
                    <button class="btn secondary" onclick="closeModal()">إلغاء</button>
                    <button class="btn primary" onclick="confirmOfferActivation(${offerId})">تفعيل العرض</button>
                </div>
            </div>
        </div>
    `);
}

function confirmOfferActivation(offerId) {
    const offer = offersData.find(o => o.id === offerId);
    closeModal();
    showToast(`تم تفعيل العرض: ${offer.title}`, 'success');
    showToast(`تم إضافة ${offer.points} نقطة إلى حسابك`, 'success');
}

// دوال عامة مساعدة
function selectAccountType(type) {
    document.querySelectorAll('.account-option').forEach(option => {
        option.classList.remove('selected');
    });
    event.target.closest('.account-option').classList.add('selected');
}

function submitNewAccount() {
    showToast('جاري فتح الحساب الجديد...', 'info');
    setTimeout(() => {
        closeModal();
        showToast('تم فتح الحساب بنجاح', 'success');
    }, 2000);
}

// تحديث بيانات الصفحة الرئيسية
function updateDashboardData() {
    // تحديث أرصدة الحسابات في الصفحة الرئيسية
    if (accountsDataExtended.length > 0) {
        const savingsBalance = document.querySelector('.accounts-overview .savings .balance-amount');
        const currentBalance = document.querySelector('.accounts-overview .current .balance-amount');

        if (savingsBalance) {
            savingsBalance.textContent = accountsDataExtended[0].balance.toLocaleString('ar-OM');
        }
        if (currentBalance) {
            currentBalance.textContent = accountsDataExtended[1]?.balance.toLocaleString('ar-OM') || '8,750.25';
        }
    }

    // تحديث إحصائيات الشهر بناءً على المعاملات الحديثة
    updateMonthlyStats();
}

// تحديث إحصائيات الشهر
function updateMonthlyStats() {
    const totalIncome = transactionsData
        .filter(t => t.amount > 0)
        .reduce((sum, t) => sum + t.amount, 0);

    const totalExpense = Math.abs(transactionsData
        .filter(t => t.amount < 0)
        .reduce((sum, t) => sum + t.amount, 0));

    const netChange = totalIncome - totalExpense;
    const transactionCount = transactionsData.length;

    // تحديث العرض إذا كانت الإحصائيات موجودة
    const incomeElement = document.querySelector('.quick-stats .stat-card:nth-child(1) .stat-value');
    const expenseElement = document.querySelector('.quick-stats .stat-card:nth-child(2) .stat-value');
    const transactionCountElement = document.querySelector('.quick-stats .stat-card:nth-child(3) .stat-value');

    if (incomeElement) {
        incomeElement.textContent = utils.formatCurrency(totalIncome);
    }
    if (expenseElement) {
        expenseElement.textContent = utils.formatCurrency(totalExpense);
    }
    if (transactionCountElement) {
        transactionCountElement.textContent = transactionCount;
    }
}

// تحديث بيانات المستخدم في الواجهة
function updateUserInterface() {
    if (currentUser) {
        // تحديث اسم المستخدم في الشريط العلوي
        const userDisplayName = document.getElementById('userDisplayName');
        if (userDisplayName) {
            userDisplayName.textContent = currentUser.fullName || currentUser.firstName + ' ' + currentUser.lastName;
        }

        // تحديث عنوان الصفحة الرئيسية
        const welcomeMessage = document.querySelector('.page-title');
        if (welcomeMessage && currentPage === 'dashboard') {
            welcomeMessage.textContent = `مرحباً بك، ${currentUser.fullName || currentUser.firstName + ' ' + currentUser.lastName}`;
        }

        // تحديث بيانات الملف الشخصي
        updateProfileData();
    }
}

// تحديث بيانات الملف الشخصي
function updateProfileData() {
    if (currentUser) {
        // تحديث بيانات الحسابات لتعكس بيانات المستخدم الحالي
        if (accountsDataExtended.length > 0) {
            accountsDataExtended[0].number = currentUser.accountNumber || '****5678';
        }
    }
}

// تصدير الدوال للاستخدام الخارجي
window.bankMuscatDashboard = {
    utils,
    toggleSidebar,
    showModal,
    closeModal,
    showToast,
    handleAccountAction,
    processDeposit,
    processWithdrawal,
    showDashboardPage,
    showAccountsPage,
    showTransfersPage,
    showCardsPage,
    showBillsPage,
    showLocationsPage,
    showReportsPage,
    showOffersPage,
    viewAccountDetails,
    manageAccount,
    showInternalTransfer,
    processInternalTransfer,
    viewCardDetails,
    toggleCardStatus,
    confirmToggleCard,
    payBill,
    confirmBillPayment,
    getDirections,
    callLocation,
    createCharts,
    generateReport,
    exportReport,
    activateOffer,
    confirmOfferActivation,
    checkLoginStatus,
    updateUserInterface,
};