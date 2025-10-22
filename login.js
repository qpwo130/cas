// سكريبت صفحة تسجيل الدخول لبنك مسقط

// العناصر الرئيسية
const loginForm = document.getElementById('loginForm');
const signupForm = document.getElementById('signupForm');
const emailInput = document.getElementById('email');
const passwordInput = document.getElementById('password');
const passwordToggle = document.getElementById('passwordToggle');
const loginButton = document.getElementById('loginButton');
const loadingIcon = document.getElementById('loadingIcon');
const errorToast = document.getElementById('errorToast');
const errorMessage = document.getElementById('errorMessage');
const closeToast = document.getElementById('closeToast');

// عناصر إنشاء الحساب الجديدة
const signupToggleBtn = document.getElementById('signupToggleBtn');
const firstNameInput = document.getElementById('firstName');
const lastNameInput = document.getElementById('lastName');
const phoneInput = document.getElementById('phone');
const createAccountBtn = document.getElementById('createAccountBtn');
const createLoadingIcon = document.getElementById('createLoadingIcon');
const backToLoginBtn = document.getElementById('backToLoginBtn');

// دوال مساعدة
const utils = {
    // التحقق من البريد الإلكتروني
    validateEmail: (email) => {
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        return emailRegex.test(email);
    },

    // التحقق من كلمة المرور
    validatePassword: (password) => {
        return password.length >= 8;
    },

    // التحقق من الاسم
    validateName: (name) => {
        return name.length >= 2 && name.length <= 50;
    },

    // التحقق من رقم الهاتف العماني
    validateOmanPhone: (phone) => {
        const phoneRegex = /^\+968[0-9]{8}$/;
        return phoneRegex.test(phone);
    },

    // إظهار رسالة خطأ
    showError: (message, elementId = null) => {
        if (elementId) {
            const errorElement = document.getElementById(elementId);
            if (errorElement) {
                errorElement.textContent = message;
                errorElement.style.display = 'flex';
            }
        } else {
            errorMessage.textContent = message;
            errorToast.classList.add('show');
            setTimeout(() => {
                errorToast.classList.remove('show');
            }, 5000);
        }
    },

    // إخفاء رسالة خطأ
    hideError: (elementId = null) => {
        if (elementId) {
            const errorElement = document.getElementById(elementId);
            if (errorElement) {
                errorElement.style.display = 'none';
            }
        } else {
            errorToast.classList.remove('show');
        }
    },

    // إظهار حالة التحميل
    showLoading: () => {
        loginButton.classList.add('loading');
        loginButton.disabled = true;
    },

    // إخفاء حالة التحميل
    hideLoading: () => {
        loginButton.classList.remove('loading');
        loginButton.disabled = false;
    },

    // إضافة تأثير الاهتزاز
    shakeElement: (element) => {
        element.style.animation = 'shake 0.5s ease-in-out';
        setTimeout(() => {
            element.style.animation = '';
        }, 500);
    }
};

// إضافة تأثير الاهتزاز في CSS
const style = document.createElement('style');
style.textContent = `
    @keyframes shake {
        0%, 100% { transform: translateX(0); }
        25% { transform: translateX(-5px); }
        75% { transform: translateX(5px); }
    }
`;
document.head.appendChild(style);

// معالج أحداث النموذج
loginForm.addEventListener('submit', async (e) => {
    e.preventDefault();

    // إخفاء الأخطاء السابقة
    utils.hideError('emailError');
    utils.hideError('passwordError');
    utils.hideError();

    // الحصول على البيانات
    const email = emailInput.value.trim();
    const password = passwordInput.value.trim();

    // التحقق من البيانات
    let hasError = false;

    if (!email) {
        utils.showError('البريد الإلكتروني مطلوب', 'emailError');
        utils.shakeElement(emailInput);
        hasError = true;
    } else if (!utils.validateEmail(email)) {
        utils.showError('البريد الإلكتروني غير صالح', 'emailError');
        utils.shakeElement(emailInput);
        hasError = true;
    }

    if (!password) {
        utils.showError('كلمة المرور مطلوبة', 'passwordError');
        utils.shakeElement(passwordInput);
        hasError = true;
    } else if (!utils.validatePassword(password)) {
        utils.showError('كلمة المرور يجب أن تكون 8 أحرف على الأقل', 'passwordError');
        utils.shakeElement(passwordInput);
        hasError = true;
    }

    if (hasError) {
        return;
    }

    // إظهار حالة التحميل
    utils.showLoading();

    try {
        // محاكاة طلب API
        await simulateLogin(email, password);

        // نجاح تسجيل الدخول
        const welcomeMessage = `مرحباً بك، ${userInfo.firstName}!`;
        showSuccess(welcomeMessage);

        // إعادة توجيه بعد تأخير قصير
        setTimeout(() => {
            window.location.href = 'dashboard.html';
        }, 1500);

    } catch (error) {
        // فشل تسجيل الدخول
        utils.showError(error.message);
        utils.hideLoading();
    }
});

// بيانات المستخدمين المسجلين
const registeredUsers = JSON.parse(localStorage.getItem('bankMuscatUsers')) || {
    'admin@bankmuscat.com': {
        password: 'SecurePass123',
        firstName: 'أحمد',
        lastName: 'محمد',
        phone: '+968 91234567',
        accountNumber: '****5678',
        joinDate: 'يناير 2020',
        totalBalance: '23,750.75',
        points: 156
    },
    'user@bankmuscat.com': {
        password: 'Password123',
        firstName: 'فاطمة',
        lastName: 'علي',
        phone: '+968 98765432',
        accountNumber: '****4321',
        joinDate: 'مارس 2019',
        totalBalance: '15,200.00',
        points: 89
    }
};

// محاكاة طلب تسجيل الدخول
async function simulateLogin(email, password) {
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            // البحث عن المستخدم
            const user = registeredUsers[email];

            if (user && user.password === password) {
                // نجح تسجيل الدخول
                const userInfo = {
                    email: email,
                    firstName: user.firstName,
                    lastName: user.lastName,
                    fullName: `${user.firstName} ${user.lastName}`,
                    phone: user.phone,
                    accountNumber: user.accountNumber,
                    joinDate: user.joinDate,
                    totalBalance: user.totalBalance,
                    points: user.points
                };

                // حفظ بيانات المستخدم في localStorage
                localStorage.setItem('currentUser', JSON.stringify(userInfo));
                localStorage.setItem('isLoggedIn', 'true');

                resolve({ success: true, user: userInfo });
            } else {
                reject(new Error('بيانات الدخول غير صحيحة'));
            }
        }, 2000);
    });
}

// إظهار رسالة نجاح
function showSuccess(message) {
    const successToast = document.createElement('div');
    successToast.className = 'error-toast';
    successToast.style.background = 'var(--success-color)';
    successToast.style.boxShadow = '0 8px 20px rgba(16, 185, 129, 0.3)';
    successToast.innerHTML = `
        <i class="fas fa-check-circle"></i>
        <span>${message}</span>
    `;

    document.body.appendChild(successToast);

    setTimeout(() => {
        successToast.classList.add('show');
    }, 100);

    setTimeout(() => {
        successToast.classList.remove('show');
        setTimeout(() => {
            document.body.removeChild(successToast);
        }, 300);
    }, 3000);
}

// تبديل إظهار/إخفاء كلمة المرور
passwordToggle.addEventListener('click', () => {
    const isPassword = passwordInput.type === 'password';

    passwordInput.type = isPassword ? 'text' : 'password';
    passwordToggle.innerHTML = isPassword ? '<i class="fas fa-eye-slash"></i>' : '<i class="fas fa-eye"></i>';

    // تحديث aria-label لإمكانية الوصول
    passwordToggle.setAttribute('aria-label',
        isPassword ? 'إخفاء كلمة المرور' : 'إظهار كلمة المرور'
    );
});

// التحقق من الحقول أثناء الكتابة
emailInput.addEventListener('input', () => {
    const email = emailInput.value.trim();

    if (email && !utils.validateEmail(email)) {
        utils.showError('البريد الإلكتروني غير صالح', 'emailError');
    } else {
        utils.hideError('emailError');
    }
});

passwordInput.addEventListener('input', () => {
    const password = passwordInput.value.trim();

    if (password && !utils.validatePassword(password)) {
        utils.showError('كلمة المرور يجب أن تكون 8 أحرف على الأقل', 'passwordError');
    } else {
        utils.hideError('passwordError');
    }
});

// إغلاق رسالة الخطأ
closeToast.addEventListener('click', () => {
    errorToast.classList.remove('show');
});

// إضافة تأثيرات بصرية للحقول
const inputWrappers = document.querySelectorAll('.input-wrapper');

inputWrappers.forEach(wrapper => {
    const input = wrapper.querySelector('.form-input');
    const icon = wrapper.querySelector('.input-icon');

    input.addEventListener('focus', () => {
        wrapper.style.transform = 'scale(1.02)';
        wrapper.style.transition = 'transform 0.2s ease';

        if (icon) {
            icon.style.color = 'var(--primary-color)';
            icon.style.transform = 'scale(1.1)';
        }
    });

    input.addEventListener('blur', () => {
        wrapper.style.transform = 'scale(1)';

        if (icon) {
            icon.style.color = 'var(--gray-400)';
            icon.style.transform = 'scale(1)';
        }
    });
});

// إضافة حركة للخلفية
function addBackgroundAnimation() {
    const background = document.querySelector('.background-gradient');

    if (background) {
        let mouseX = 0;
        let mouseY = 0;

        document.addEventListener('mousemove', (e) => {
            mouseX = e.clientX / window.innerWidth;
            mouseY = e.clientY / window.innerHeight;

            background.style.background = `
                radial-gradient(circle at ${mouseX * 100}% ${mouseY * 100}%,
                rgba(255,255,255,0.1) 0%,
                transparent 50%),
                linear-gradient(135deg, var(--primary-color) 0%, var(--primary-dark) 100%)
            `;
        });
    }
}

// تهيئة التطبيق
document.addEventListener('DOMContentLoaded', () => {
    // إضافة الرسوم المتحركة للخلفية
    addBackgroundAnimation();

    // تركيز على حقل البريد الإلكتروني
    emailInput.focus();

    // إضافة تأثيرات للأزرار
    const buttons = document.querySelectorAll('.login-button, .signup-button');

    buttons.forEach(button => {
        button.addEventListener('mouseenter', () => {
            button.style.transform = 'translateY(-2px)';
        });

        button.addEventListener('mouseleave', () => {
            button.style.transform = 'translateY(0)';
        });
    });

    // إضافة تأثير للشعار
    const logoIcon = document.querySelector('.logo-icon');
    if (logoIcon) {
        logoIcon.addEventListener('mouseenter', () => {
            logoIcon.style.transform = 'rotate(5deg) scale(1.1)';
        });

        logoIcon.addEventListener('mouseleave', () => {
            logoIcon.style.transform = 'rotate(0deg) scale(1)';
        });
    }

    // التحقق من البيانات المحفوظة (تذكرني)
    const savedEmail = localStorage.getItem('rememberedEmail');
    if (savedEmail) {
        emailInput.value = savedEmail;
        document.getElementById('rememberMe').checked = true;
    }
});

// حفظ بيانات تسجيل الدخول إذا طُلب ذلك
function saveLoginData(email) {
    const rememberMe = document.getElementById('rememberMe').checked;

    if (rememberMe) {
        localStorage.setItem('rememberedEmail', email);
    } else {
        localStorage.removeItem('rememberedEmail');
    }
}

// اختصارات لوحة المفاتيح
document.addEventListener('keydown', (e) => {
    // Ctrl/Cmd + Enter لتسجيل الدخول
    if ((e.ctrlKey || e.metaKey) && e.key === 'Enter') {
        loginForm.dispatchEvent(new Event('submit'));
    }

    // Escape لإغلاق رسائل الخطأ
    if (e.key === 'Escape') {
        utils.hideError();
    }
});

// تحسين إمكانية الوصول
document.addEventListener('DOMContentLoaded', () => {
    // إضافة aria-labels للأيقونات
    const icons = document.querySelectorAll('.input-icon, .logo-icon');
    icons.forEach(icon => {
        if (!icon.getAttribute('aria-label')) {
            icon.setAttribute('aria-hidden', 'true');
        }
    });

    // إضافة aria-describedby للحقول ذات الأخطاء
    const errorElements = document.querySelectorAll('[id$="Error"]');
    errorElements.forEach(errorElement => {
        const fieldId = errorElement.id.replace('Error', '');
        const field = document.getElementById(fieldId);
        if (field) {
            field.setAttribute('aria-describedby', errorElement.id);
        }
    });
});

// مراقبة حالة الشبكة
window.addEventListener('online', () => {
    utils.hideError();
});

window.addEventListener('offline', () => {
    utils.showError('لا يوجد اتصال بالإنترنت');
});

// إضافة CSS للرسوم المتحركة الإضافية
const additionalStyles = document.createElement('style');
additionalStyles.textContent = `
    .form-input {
        transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
    }

    .input-wrapper {
        transition: transform 0.2s ease;
    }

    .login-button {
        position: relative;
        overflow: hidden;
    }

    .login-button::before {
        content: '';
        position: absolute;
        top: 0;
        left: -100%;
        width: 100%;
        height: 100%;
        background: linear-gradient(90deg, transparent, rgba(255,255,255,0.2), transparent);
        transition: left 0.5s;
    }

    .login-button:hover::before {
        left: 100%;
    }

    .logo-icon {
        transition: all 0.3s ease;
    }

    .bank-name {
        animation: fadeInUp 0.8s ease-out;
    }

    .bank-tagline {
        animation: fadeInUp 0.8s ease-out 0.2s both;
    }

    @keyframes fadeInUp {
        from {
            opacity: 0;
            transform: translateY(30px);
        }
        to {
            opacity: 1;
            transform: translateY(0);
        }
    }

    .form-input:focus {
        animation: pulse 0.3s ease-in-out;
    }

    @keyframes pulse {
        0% { box-shadow: 0 0 0 0 rgba(30, 58, 138, 0.7); }
        70% { box-shadow: 0 0 0 10px rgba(30, 58, 138, 0); }
        100% { box-shadow: 0 0 0 0 rgba(30, 58, 138, 0); }
    }
`;

document.head.appendChild(additionalStyles);

// وظائف إنشاء الحساب الجديد
function showSignupForm() {
    // إخفاء نموذج تسجيل الدخول
    loginForm.style.display = 'none';

    // إظهار نموذج إنشاء الحساب
    signupForm.style.display = 'block';

    // تحديث نص زر التبديل
    signupToggleBtn.innerHTML = `
        <i class="fas fa-sign-in-alt"></i>
        <span>تسجيل الدخول</span>
    `;

    // تحديث وظيفة الزر
    signupToggleBtn.onclick = hideSignupForm;

    // تركيز على الحقل الأول
    setTimeout(() => {
        firstNameInput.focus();
    }, 300);
}

function hideSignupForm() {
    // إخفاء نموذج إنشاء الحساب
    signupForm.style.display = 'none';

    // إظهار نموذج تسجيل الدخول
    loginForm.style.display = 'block';

    // تحديث نص زر التبديل
    signupToggleBtn.innerHTML = `
        <i class="fas fa-user-plus"></i>
        <span>إنشاء حساب جديد</span>
    `;

    // تحديث وظيفة الزر
    signupToggleBtn.onclick = showSignupForm;

    // إخفاء أخطاء نموذج إنشاء الحساب
    utils.hideError('firstNameError');
    utils.hideError('lastNameError');
    utils.hideError('phoneError');

    // تركيز على حقل البريد الإلكتروني
    setTimeout(() => {
        emailInput.focus();
    }, 300);
}

// إضافة مستمع أحداث لزر التبديل
signupToggleBtn.addEventListener('click', showSignupForm);

// إضافة مستمع أحداث لزر العودة
backToLoginBtn.addEventListener('click', hideSignupForm);

// وظيفة إنشاء الحساب
async function createAccount() {
    // إخفاء الأخطاء السابقة
    utils.hideError('firstNameError');
    utils.hideError('lastNameError');
    utils.hideError('phoneError');

    // الحصول على البيانات
    const firstName = firstNameInput.value.trim();
    const lastName = lastNameInput.value.trim();
    const phone = phoneInput.value.trim();

    // التحقق من البيانات
    let hasError = false;

    if (!firstName) {
        utils.showError('الاسم الأول مطلوب', 'firstNameError');
        utils.shakeElement(firstNameInput);
        hasError = true;
    } else if (!utils.validateName(firstName)) {
        utils.showError('الاسم الأول يجب أن يكون بين 2 و 50 حرف', 'firstNameError');
        utils.shakeElement(firstNameInput);
        hasError = true;
    }

    if (!lastName) {
        utils.showError('الاسم الأخير مطلوب', 'lastNameError');
        utils.shakeElement(lastNameInput);
        hasError = true;
    } else if (!utils.validateName(lastName)) {
        utils.showError('الاسم الأخير يجب أن يكون بين 2 و 50 حرف', 'lastNameError');
        utils.shakeElement(lastNameInput);
        hasError = true;
    }

    if (!phone) {
        utils.showError('رقم الهاتف مطلوب', 'phoneError');
        utils.shakeElement(phoneInput);
        hasError = true;
    } else if (!utils.validateOmanPhone(phone)) {
        utils.showError('رقم الهاتف يجب أن يكون صالح في عمان (+968xxxxxxxx)', 'phoneError');
        utils.shakeElement(phoneInput);
        hasError = true;
    }

    if (hasError) {
        return;
    }

    // إظهار حالة التحميل
    createAccountBtn.classList.add('loading');
    createAccountBtn.disabled = true;

    try {
        // محاكاة طلب API لإنشاء الحساب
        await simulateAccountCreation(firstName, lastName, phone);

        // نجاح إنشاء الحساب
        const successMessage = `تم إنشاء الحساب بنجاح! يمكنك تسجيل الدخول باستخدام:
        البريد الإلكتروني: ${result.email}
        كلمة المرور: ${result.password}`;

        showSuccess(successMessage);

        // العودة لنموذج تسجيل الدخول بعد تأخير قصير
        setTimeout(() => {
            hideSignupForm();
            utils.hideLoading();
            // ملء حقل البريد الإلكتروني بالبريد الجديد
            emailInput.value = result.email;
        }, 3000);

    } catch (error) {
        // فشل إنشاء الحساب
        utils.showError(error.message);
        createAccountBtn.classList.remove('loading');
        createAccountBtn.disabled = false;
    }
}

// محاكاة طلب إنشاء الحساب
async function simulateAccountCreation(firstName, lastName, phone) {
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            // إنشاء بريد إلكتروني مؤقت للمستخدم الجديد
            const tempEmail = `${firstName.toLowerCase()}.${lastName.toLowerCase()}@bankmuscat.com`;
            const tempPassword = 'TempPass123';

            // التحقق من عدم وجود المستخدم مسبقاً
            if (registeredUsers[tempEmail]) {
                reject(new Error('البريد الإلكتروني موجود مسبقاً'));
                return;
            }

            // محاكاة نجاح أو فشل عشوائي للاختبار
            if (Math.random() > 0.1) { // 90% نجاح
                // إضافة المستخدم الجديد
                registeredUsers[tempEmail] = {
                    password: tempPassword,
                    firstName: firstName,
                    lastName: lastName,
                    phone: phone,
                    accountNumber: `****${Math.floor(Math.random() * 9000) + 1000}`,
                    joinDate: new Date().toLocaleDateString('ar-OM', { month: 'long', year: 'numeric' }),
                    totalBalance: '5,000.00',
                    points: 50
                };

                // حفظ البيانات المحدثة في localStorage
                localStorage.setItem('bankMuscatUsers', JSON.stringify(registeredUsers));

                resolve({
                    success: true,
                    message: 'تم إنشاء الحساب بنجاح',
                    email: tempEmail,
                    password: tempPassword
                });
            } else {
                reject(new Error('فشل في إنشاء الحساب، يرجى المحاولة مرة أخرى'));
            }
        }, 2000);
    });
}

// إضافة مستمع أحداث لزر إنشاء الحساب
createAccountBtn.addEventListener('click', createAccount);

// التحقق من الحقول أثناء الكتابة في نموذج إنشاء الحساب
firstNameInput.addEventListener('input', () => {
    const firstName = firstNameInput.value.trim();

    if (firstName && !utils.validateName(firstName)) {
        utils.showError('الاسم الأول يجب أن يكون بين 2 و 50 حرف', 'firstNameError');
    } else {
        utils.hideError('firstNameError');
    }
});

lastNameInput.addEventListener('input', () => {
    const lastName = lastNameInput.value.trim();

    if (lastName && !utils.validateName(lastName)) {
        utils.showError('الاسم الأخير يجب أن يكون بين 2 و 50 حرف', 'lastNameError');
    } else {
        utils.hideError('lastNameError');
    }
});

phoneInput.addEventListener('input', () => {
    const phone = phoneInput.value.trim();

    if (phone && !utils.validateOmanPhone(phone)) {
        utils.showError('رقم الهاتف يجب أن يكون صالح في عمان (+968xxxxxxxx)', 'phoneError');
    } else {
        utils.hideError('phoneError');
    }
});

// تحسين تجربة المستخدم للهواتف المحمولة
function optimizeForMobile() {
    // إضافة تأثيرات للأزرار الجديدة
    const signupButtons = document.querySelectorAll('.signup-toggle-btn, .create-account-btn, .back-to-login-btn');

    signupButtons.forEach(button => {
        button.addEventListener('touchstart', () => {
            button.style.transform = 'scale(0.98)';
        });

        button.addEventListener('touchend', () => {
            button.style.transform = 'scale(1)';
        });
    });

    // تحسين التنقل بين الحقول في نموذج إنشاء الحساب
    const signupInputs = [firstNameInput, lastNameInput, phoneInput];

    signupInputs.forEach((input, index) => {
        input.addEventListener('keydown', (e) => {
            if (e.key === 'Enter') {
                e.preventDefault();
                const nextInput = signupInputs[index + 1];
                if (nextInput) {
                    nextInput.focus();
                } else {
                    createAccountBtn.click();
                }
            }
        });
    });
}

// تهيئة تحسينات الهواتف المحمولة
document.addEventListener('DOMContentLoaded', () => {
    optimizeForMobile();
});

// تصدير الدوال للاستخدام الخارجي إذا لزم الأمر
window.bankMuscatLogin = {
    utils,
    simulateLogin,
    showSuccess,
    showSignupForm,
    hideSignupForm,
    createAccount,
};