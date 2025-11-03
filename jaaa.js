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
    document.querySelector('h1').textContent= '   اًمنيتي الخاصه:';
    document.querySelector('p').innerHTML = ' كل سنه وانت طيب يااكروم وبتمني ليك السنه الجديده تبقا سعيده يارب وتفرح فيها من كل قلبك عارفه انك مستغرب من الفكره دي بس انا روان اكيد هعملك حاجه مجنونه او جديده اول مره تتعمل ليك  وبما اني مبرمجه قد الدنيا عملت ليك ده عارف اخد مني وق كبير اووي واكواد كتيره اووي ..كنت عايزه اخد رئيك في حاجات كتيره اووي كنت كل ما احتاج اكلمك مكنتش بتبقي موجود عارف انا مفروض ازعل من اخر مره منك مزعلتش لاني كنت غلط اما اتعشمت فيك بزياده وده كان اكبر غلط انا ممكن معتش هتكلم عموما وهخاليك براحتك اللي بيحرق قبي بتبق فاتح وشايف رسلتي ومتردش دي لوحدها كبيره اووي بالنسبه ليه متعوعدش ادي لحد حاجه غير لما اخد زيها انا بديك كل حاجه انت الوحيد مستنتش منك مقابل غير وجودك فحياتي ويومي ...سيبك من كل الكلام اللي فات ده المهم السنه الجديده خدها بتفائل ورضا ربنا وفكر كويس وصح هااا صححح ووالدك بيحبك اووي علفكرا  وان شاءالله اسلوبه هيتحسن معاك وكل حاجه هتتحسن خالي عندك امل كدا واهدا كداا وكفايا وجع دماغ علفكرا طظ فيك كفايه كدا ايدي اتشلت حرفيا من كتر الكتابه علي لاب واخر الكلام كوتيي كبرت سنهه وهتبق اكروم كبير خلاص حقيقي فخوره بيك لاف يوو ...استودعتك الله يضى عيوني   .';
    
    // إخفاء العداد والزر
    document.getElementById('countdown').style.display = 'none';
    this.style.display = 'none';
    
    // إظهار تنبيه بسيط كنوع من المفاجأة
    alert('اعمل اوكيه يااكرووم بثرعه.'); 
};















