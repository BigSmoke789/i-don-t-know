document.getElementById('surpriseButton').addEventListener('click', function() {
    const button = this;
    const message = document.getElementById('message');

    // 1. إظهار العبارة
    message.classList.remove('hidden');

    // 2. إخفاء الزر بعد الضغط عليه
    button.style.display = 'none';

    // 3. بدء تأثير القلوب المتساقطة
    startHeartFall();
});

function startHeartFall() {
    const heartSymbols = ['💗', '❤️', '💕', '💖']; // رموز مختلفة للقلوب
    const totalHearts = 50; // عدد القلوب التي ستتساقط

    for (let i = 0; i < totalHearts; i++) {
        // إنشاء عنصر قلب جديد
        const heart = document.createElement('div');
        heart.classList.add('heart');
        
        // اختيار رمز قلب عشوائي
        const symbolIndex = Math.floor(Math.random() * heartSymbols.length);
        heart.textContent = heartSymbols[symbolIndex];

        // تحديد موقع أفقي عشوائي للقلب (من 0% إلى 100% من عرض الشاشة)
        const leftPosition = Math.random() * 100;
        heart.style.left = leftPosition + 'vw';

        // تحديد حجم عشوائي (لتنوع المظهر)
        const randomSize = 1 + Math.random() * 1.5; // من 1em إلى 2.5em
        heart.style.fontSize = randomSize + 'em';

        // تحديد سرعة وزمن سقوط عشوائي (لتنوع الحركة)
        const randomDuration = 5 + Math.random() * 5; // من 5 ثوان إلى 10 ثوان
        heart.style.animationDuration = randomDuration + 's';

        // تحديد تأخير عشوائي (لجعلها تتساقط بمرور الوقت بدلاً من مرة واحدة)
        const randomDelay = Math.random() * 3; // من 0 ثانية إلى 3 ثوان
        heart.style.animationDelay = randomDelay + 's';

        // إضافته إلى جسم الصفحة
        document.body.appendChild(heart);
        
        // إزالة القلب من DOM بعد الانتهاء من حركته لتنظيف الذاكرة
        setTimeout(() => {
            heart.remove();
        }, (randomDuration + randomDelay) * 1000);
    }
}