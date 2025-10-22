# هيكل مشروع تطبيق بنك مسقط

## نظرة عامة على البنية
```
بنك مسقط/
├── 📁 backend/                          # الواجهة الخلفية (Node.js)
│   ├── 📁 src/
│   │   ├── 📁 controllers/              # معالجات الطلبات
│   │   │   ├── authController.js        # المصادقة وإدارة المستخدمين
│   │   │   ├── accountController.js     # إدارة الحسابات البنكية
│   │   │   ├── transactionController.js # التحويلات والمعاملات
│   │   │   ├── cardController.js        # إدارة البطاقات
│   │   │   └── locationController.js    # تحديد المواقع والفروع
│   │   ├── 📁 models/                   # نماذج قاعدة البيانات
│   │   │   ├── User.js                  # نموذج المستخدم
│   │   │   ├── Account.js               # نموذج الحساب البنكي
│   │   │   ├── Transaction.js           # نموذج المعاملات
│   │   │   ├── Card.js                  # نموذج البطاقات
│   │   │   └── Branch.js                # نموذج الفروع والمواقع
│   │   ├── 📁 routes/                   # مسارات API
│   │   │   ├── auth.js                  # مسارات المصادقة
│   │   │   ├── accounts.js              # مسارات الحسابات
│   │   │   ├── transactions.js          # مسارات المعاملات
│   │   │   ├── cards.js                 # مسارات البطاقات
│   │   │   └── locations.js             # مسارات المواقع
│   │   ├── 📁 middleware/               # البرمجيات الوسيطة
│   │   │   ├── auth.js                  # التحقق من المصادقة
│   │   │   ├── validation.js            # التحقق من صحة البيانات
│   │   │   ├── security.js              # إجراءات الأمان
│   │   │   └── rateLimit.js             # تحديد معدل الطلبات
│   │   ├── 📁 services/                 # الخدمات والأدوات المساعدة
│   │   │   ├── encryptionService.js     # خدمة التشفير
│   │   │   ├── notificationService.js   # خدمة الإشعارات
│   │   │   ├── paymentService.js        # خدمة الدفع
│   │   │   └── locationService.js       # خدمة تحديد المواقع
│   │   ├── 📁 utils/                    # الأدوات المساعدة
│   │   │   ├── constants.js             # الثوابت
│   │   │   ├── helpers.js               # الدوال المساعدة
│   │   │   └── validators.js            # أدوات التحقق
│   │   ├── 📁 config/                   # إعدادات التطبيق
│   │   │   ├── database.js              # إعدادات قاعدة البيانات
│   │   │   ├── jwt.js                   # إعدادات JWT
│   │   │   └── app.js                   # إعدادات التطبيق الأساسية
│   │   ├── app.js                       # نقطة البداية للتطبيق
│   │   └── server.js                    # خادم التطبيق
│   ├── 📁 tests/                        # ملفات الاختبار
│   │   ├── unit/                        # اختبارات الوحدات
│   │   └── integration/                 # اختبارات التكامل
│   ├── 📁 docs/                         # التوثيق
│   │   ├── API.md                       # توثيق API
│   │   └── setup.md                     # تعليمات الإعداد
│   ├── package.json                     # ملف تبعيات Node.js
│   ├── .env.example                     # مثال على متغيرات البيئة
│   └── README.md                        # ملف تعريفي للواجهة الخلفية
├── 📁 frontend/                         # الواجهة الأمامية (React Native)
│   ├── 📁 src/
│   │   ├── 📁 components/               # المكونات القابلة لإعادة الاستخدام
│   │   │   ├── CustomButton.js          # زر مخصص
│   │   │   ├── CustomInput.js           # حقل إدخال مخصص
│   │   │   ├── AccountCard.js           # بطاقة الحساب
│   │   │   ├── TransactionItem.js       # عنصر المعاملة
│   │   │   └── LoadingSpinner.js        # مؤشر التحميل
│   │   ├── 📁 screens/                  # شاشات التطبيق
│   │   │   ├── AuthScreen.js            # شاشة المصادقة
│   │   │   ├── HomeScreen.js            # الشاشة الرئيسية
│   │   │   ├── AccountsScreen.js        # شاشة الحسابات
│   │   │   ├── TransactionsScreen.js    # شاشة المعاملات
│   │   │   ├── CardsScreen.js           # شاشة البطاقات
│   │   │   ├── LocationsScreen.js       # شاشة المواقع
│   │   │   └── ProfileScreen.js         # شاشة الملف الشخصي
│   │   ├── 📁 navigation/               # نظام التنقل
│   │   │   ├── AppNavigator.js          # التنقل الرئيسي
│   │   │   ├── AuthNavigator.js         # تنقل المصادقة
│   │   │   └── TabNavigator.js          # تنقل الألسنة
│   │   ├── 📁 services/                 # خدمات API
│   │   │   ├── apiService.js            # خدمة API الأساسية
│   │   │   ├── authService.js           # خدمة المصادقة
│   │   │   ├── accountService.js        # خدمة الحسابات
│   │   │   └── storageService.js        # خدمة التخزين المحلي
│   │   ├── 📁 utils/                    # الأدوات المساعدة
│   │   │   ├── constants.js             # الثوابت
│   │   │   ├── helpers.js               # الدوال المساعدة
│   │   │   ├── validation.js            # التحقق من البيانات
│   │   │   └── biometric.js             # دعم البيومترية
│   │   ├── 📁 assets/                   # الموارد الثابتة
│   │   │   ├── images/                  # الصور والأيقونات
│   │   │   ├── fonts/                   # الخطوط المخصصة
│   │   │   └── animations/              # الرسوم المتحركة
│   │   ├── 📁 styles/                   # ملفات التنسيق
│   │   │   ├── colors.js                # ألوان التطبيق
│   │   │   ├── typography.js            # إعدادات الخطوط
│   │   │   └── common.js                # التنسيقات المشتركة
│   │   ├── App.js                       # نقطة البداية للتطبيق
│   │   └── index.js                     # ملف الدخول
│   ├── 📁 android/                      # ملفات Android
│   ├── 📁 ios/                          # ملفات iOS
│   ├── 📁 tests/                        # ملفات الاختبار
│   ├── package.json                     # ملف تبعيات React Native
│   ├── metro.config.js                  # إعدادات Metro bundler
│   └── README.md                        # ملف تعريفي للواجهة الأمامية
├── 📁 database/                         # ملفات قاعدة البيانات
│   ├── 📁 migrations/                   # ترحيل قاعدة البيانات
│   ├── 📁 seeds/                        # البيانات الأولية
│   └── schema.sql                       # مخطط قاعدة البيانات
├── 📁 docs/                             # التوثيق العام
│   ├── 📁 api/                          # توثيق API
│   ├── 📁 user-guide/                   # دليل المستخدم
│   ├── 📁 developer-guide/              # دليل المطور
│   └── deployment.md                    # تعليمات النشر
├── 📁 deployment/                       # ملفات النشر
│   ├── 📁 docker/                       # ملفات Docker
│   ├── 📁 kubernetes/                   # ملفات Kubernetes
│   └── .env.production                  # متغيرات البيئة للإنتاج
├── 📁 scripts/                          # السكريبتات المساعدة
│   ├── setup.sh                         # سكريبت الإعداد
│   ├── deploy.sh                        # سكريبت النشر
│   └── backup.sh                        # سكريبت النسخ الاحتياطي
├── .gitignore                          # ملف تجاهل Git
├── README.md                           # الملف التعريفي الرئيسي
└── docker-compose.yml                  # إعدادات Docker Compose
```

## وصف المجلدات والملفات الرئيسية

### مجلد Backend
- **controllers/**: يحتوي على منطق معالجة طلبات HTTP
- **models/**: نماذج البيانات وعلاقاتها مع قاعدة البيانات
- **routes/**: تعريف مسارات API والـ endpoints
- **middleware/**: البرمجيات الوسيطة للأمان والتحقق
- **services/**: الخدمات المساعدة مثل التشفير والإشعارات
- **utils/**: الأدوات والدوال المساعدة
- **config/**: إعدادات التطبيق وقاعدة البيانات

### مجلد Frontend
- **components/**: المكونات القابلة لإعادة الاستخدام
- **screens/**: شاشات التطبيق الرئيسية
- **navigation/**: نظام التنقل بين الشاشات
- **services/**: خدمات التواصل مع API
- **utils/**: الأدوات المساعدة والبيومترية
- **assets/**: الصور والخطوط والرسوم المتحركة
- **styles/**: ملفات التنسيق والألوان

### ملفات الجذر
- **README.md**: دليل شامل للمشروع
- **package.json**: تبعيات المشروع
- **docker-compose.yml**: إعدادات الحاويات
- **.gitignore**: ملفات يتم تجاهلها في Git

هذا الهيكل يوفر تنظيمًا منطقيًا وسهولة في الصيانة والتطوير المستقبلي.