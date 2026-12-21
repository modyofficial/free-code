<div align="center">
  <img src="assets/app-icon.png" alt="Mix Free Code" width="140" />
  <h1>Mix Free Code</h1>
  <p><strong>تطبيق أندرويد (APK) كامل ومستقل بهوية Mix — يجمع الـ 61 مزوّد AI بنفس السيرفرات والأيقونات الأصلية من Free Claude Code.</strong></p>
</div>

## المميزات الأساسية
- **جميع الـ 61 مزوّد AI بنفس عناوين السيرفرات الأصلية** (58 مزوّد سحابي + 3 محلي: Ollama, LM Studio, LLaMA.cpp) مع الأيقونات الرسمية لكل مزوّد.
- **دعم البروتوكولات الثلاثة مباشرة بدون قيود CORS** عبر جسر OkHttp الأصلي (`MainActivity.kt`):
  - OpenAI Chat Completions (`/chat/completions`)
  - Anthropic Messages (`/messages`)
  - Google Gemini (`streamGenerateContent`)
- **مفاتيح API متعددة + Fallback تلقائي**: أضف أكثر من مفتاح أو سلسلة موديلات احتياطية للتحويل التلقائي عند أخطاء `429` أو `5xx`.
- **وضع السيرفر (FCC Proxy Mode)**: اربط التطبيق مباشرة بسيرفر `free-claude-code` على الكمبيوتر أو VPS للتحكم الكامل وفتح لوحة الأدمن المباشرة.
- **شات برمجي كامل (Code Sessions)**: بث مباشر (Streaming)، تلوين ونسخ الأكواد بضغطة واحدة، إرفاق ملفات كود، إدارة الجلسات، وواجهة ثنائية اللغة (عربي RTL / إنجليزي LTR).
- **أيقونة وهوية Mix Free Code**: نفس تصميم اللوجو الأصلي مع علامة **MIX** الداكنة.
- **النسخ الاحتياطي**: تصدير واستيراد جميع المفاتيح والإعدادات والجلسات كملف JSON.

## طريقة رفع المشروع وبناء ملف APK على GitHub
1. أنشئ مستودع جديد (Repository) على GitHub.
2. ارفع جميع ملفات هذا المجلد (وتأكد من رفع مجلد `.github/workflows/build-apk.yml`).
3. ادخل إلى تبويب **Actions** في المستودع.
4. سيبدأ Workflow باسم **Build Mix Free Code APK** تلقائياً (أو اضغط **Run workflow**).
5. بعد اكتمال البناء، انزل لأسفل الصفحة تحت **Artifacts** وحمّل ملف **`Mix-Free-Code-APK`** (ستجد بداخله `Mix-Free-Code-v1.0.0.apk`).
6. انقل ملف الـ APK لهاتفك الأندرويد وثبّته مباشرة!

## ملاحظة تقنية
المشروع الأصلي `free-claude-code` مبني بلغة Python 3.14 (خادم بروكسي محلي لأجهزة الكمبيوتر). تم تحويله هنا إلى **تطبيق أندرويد Kotlin/WebView أصلي** مستقل تماماً للعمل على الموبايل بدون الحاجة لتشغيل Python على الهاتف، مع الاحتفاظ بكل المزودين الـ61، عناوين السيرفرات، أيقونات المزودين، منطق الـ Fallback، وخيار الربط المباشر بأي سيرفر `fcc-server` شغال عندك.

---
Developed & Branded by [Mohamed Hasan](https://www.facebook.com/share/1AH62sDVk5/) · Based on [free-claude-code](https://github.com/Alishahryar1/free-claude-code) (AGPL-3.0).
