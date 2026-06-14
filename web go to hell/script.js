// 1. كود الزرار السحري (شغال في الصفحة الرئيسية)
const magicBtn = document.querySelector('.magic-btn');
if (magicBtn) {
    magicBtn.addEventListener('click', function() {
        window.location.href = "memories.html";
    });
}

// 2. كود العداد التنازلي (مأمن: مش بيشتغل غير لو عناصر العداد موجودة في الصفحة)
if (document.getElementById("days")) {
    const countdownDate = new Date("August 16, 2026 00:00:00").getTime();

    const timer = setInterval(function() {
        const now = new Date().getTime();
        const distance = countdownDate - now;

        const days = Math.floor(distance / (1000 * 60 * 60 * 24));
        const hours = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
        const minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
        const seconds = Math.floor((distance % (1000 * 60)) / 1000);

        document.getElementById("days").innerHTML = days;
        document.getElementById("hours").innerHTML = hours;
        document.getElementById("minutes").innerHTML = minutes;
        document.getElementById("seconds").innerHTML = seconds;

        if (distance < 0) {
            clearInterval(timer);
            document.getElementById("countdown").innerHTML = "<h2 style='color:#ff4b5c;'>Happy Birthday! 🎂🎉</h2>";
        }
    }, 1000);
}
// كود تشغيل صندوق الصور الكبير (Lightbox)
document.addEventListener("DOMContentLoaded", function() {
    const lightbox = document.getElementById("lightbox");
    const lightboxImg = document.getElementById("lightbox-img");
    const closeBtn = document.querySelector(".close-btn");
    const galleryImages = document.querySelectorAll(".memory-card img");

    // لما تضغط على أي صورة جوه الكروت
    galleryImages.forEach(img => {
        img.addEventListener("click", function() {
            lightbox.style.display = "flex"; // يظهر الصندوق
            lightboxImg.src = this.src; // ياخد نفس مسار الصورة المفتوحة
        });
    });

    // لما تضغط على زرار الـ (X) يقفل
    closeBtn.addEventListener("click", function() {
        lightbox.style.display = "none";
    });

    // لو ضغطت في أي حتة فاضية سوداء برة الصورة يقفل برضه
    lightbox.addEventListener("click", function(e) {
        if (e.target !== lightboxImg && e.target !== closeBtn) {
            lightbox.style.display = "none";
        }
    });
});
