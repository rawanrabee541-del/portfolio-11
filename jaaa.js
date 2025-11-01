// 1. تحديد تاريخ الميلاد القادم (يرجى التعديل!)
// الصيغة: "السنة-الشهر-اليوم" (مثال: 2026-03-20)
const targetDate = new Date("2026-06-15").getTime(); 

// الحصول على العناصر التي سنقوم بتحديثها
const daysEl = document.getElementById('days');
const hoursEl = document.getElementById('hours');
const minutesEl = document.getElementById('minutes');
const secondsEl = document.getElementById('seconds');
const cardEl = document.querySelector('.birthday-card');


function updateCountdown() {
    const now = new Date().getTime();
    let distance = targetDate - now;

    // إذا كان تاريخ الميلاد قد مر بالفعل هذا العام
    if (distance < 0) {
        // يتم حساب التاريخ للسنة القادمة تلقائياً
        const nextYear = new Date(targetDate);
        nextYear.setFullYear(nextYear.getFullYear() + 1);
        distance = nextYear.getTime() - now;
    }

    // حساب الأوقات للأيام والساعات والدقائق والثواني
    const days = Math.floor(distance / (1000 * 60 * 60 * 24));
    const hours = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
    const minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
    const seconds = Math.floor((distance % (1000 * 60)) / 1000);

    // عرض الأوقات في الصفحة
    daysEl.textContent = days;
    hoursEl.textContent = hours;
    minutesEl.textContent = minutes;
    secondsEl.textContent = seconds;
}

// تحديث العداد كل ثانية
setInterval(updateCountdown, 1000);

// تحديث العداد فوراً عند تحميل الصفحة (لتجنب التأخير)
updateCountdown();


// 2. كود المفاجأة عند الضغط على الزر
document.getElementById('surpriseBtn').onclick = function() {
    // تغيير الرسائل في الصفحة
    document.querySelector('h1').textContent = 'أمنية خاصة جداً:';
    document.querySelector('p').innerHTML = 'كل عام وأنت بألف خير! نتمنى لك سنة مليئة بالضحكات والإنجازات.';
    
    // إخفاء العداد والزر
    document.getElementById('countdown').style.display = 'none';
    this.style.display = 'none';
    
    // إظهار تنبيه بسيط كنوع من المفاجأة
    alert('🎉 مفاجأة! اضغط OK لتكمل.'); 
};















