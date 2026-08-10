document.addEventListener('DOMContentLoaded', () => {
    // 1. Mobile Menu Toggle
    const menuToggle = document.getElementById('menuToggle');
    const navMenu = document.getElementById('navMenu');

    if (menuToggle && navMenu) {
        menuToggle.addEventListener('click', () => {
            navMenu.classList.toggle('active');
        });
    }

    // 2. Smooth Scroll & Active Nav State
    const navLinks = document.querySelectorAll('.nav-menu a[href^="#"]');
    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            navMenu.classList.remove('active');
        });
    });

    // 3. Simple Form Handling
   // const contactForm = document.getElementById('contactForm');
   // if (contactForm) {
        //contactForm.addEventListener('submit', (e) => {
          //  e.preventDefault();
            //alert('شكراً لتواكلك معنا! تم استلام رسالتك بنجاح وسيقوم فريق شركة الصخرة بالتواصل معك قريباً.');
           // contactForm.reset();
        //});
    //}
});
function sendToWhatsApp() {
    // 1. رقم الواتساب الخاص بالشركة (بدون علامة + أو أصفار زيادات في البداية)
    const companyPhone = "201004780007"; 

    // 2. قراءة القيم من الخانات
    const name = document.getElementById("userName").value.trim();
    const phone = document.getElementById("userPhone").value.trim();
    const message = document.getElementById("userMessage").value.trim();

    // 3. التحقق من أن المستخدم قَام بملء الحقول
    if (name === "" || phone === "" || message === "") {
        alert("يرجى ملء جميع الحقول المطلوبة قبل الإرسال.");
        return;
    }

    // 4. صياغة النص بشكل احترافي للواتساب
    const formattedMessage = `مرحباً شركة الصخرة للأنظمة والأعمال المتكاملة،%0A%0A` +
        `*طلب تواصل جديد من الموقع:*%0A` +
        `👤 *الاسم:* ${encodeURIComponent(name)}%0A` +
        `📞 *رقم الهاتف:* ${encodeURIComponent(phone)}%0A` +
        `💬 *الرسالة:* ${encodeURIComponent(message)}`;

    // 5. إنشاء رابط الواتساب وفتحه في نافذة جديدة
    const whatsappUrl = `https://wa.me/${companyPhone}?text=${formattedMessage}`;
    window.open(whatsappUrl, "_blank");
}