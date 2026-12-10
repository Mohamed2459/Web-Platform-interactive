const welcomeBtn = document.getElementById("welcomeBtn");
const bgBtn = document.getElementById("bgBtn");
const stagesBtn = document.getElementById("stagesBtn");
const toolsBtn = document.getElementById("toolsBtn");
const importanceBtn = document.getElementById("importanceBtn");

const stagesText = document.getElementById("stagesText");
const toolsText = document.getElementById("toolsText");
const importanceText = document.getElementById("importanceText");

welcomeBtn.addEventListener("click", function () {
    alert("التخطيط للمواقع الإلكترونية: أهميته ومراحله قبل كتابة الأكواد");
});

let isBackgroundChanged = false;

bgBtn.addEventListener("click", function () {
    if (isBackgroundChanged === false) {
        document.body.style.backgroundColor = "#22292c";
        isBackgroundChanged = true;
    } else {
        document.body.style.backgroundColor = "#f4f6f8";
        isBackgroundChanged = false;
    }
});

function toggleText(element, text) {
    if (element.style.display === "none") {
        element.textContent = text;
        element.style.display = "block";
    } else {
        element.style.display = "none";
    }
}

stagesBtn.addEventListener("click", function () {
    toggleText(stagesText, "تحديد الهدف و الجمهور ثم هيكلة الموقع ثم تحديد المحتوى ثم التخطيط والرسم ثم تخطيط (UI) و (UX)");
});

toolsBtn.addEventListener("click", function () {
    toggleText(toolsText, "من أدوات التخطيط: Figma وAdobe XD لتصميم الواجهات، وBalsamiq لعمل الرسومات الهيكلية، وMiro وDraw.io لرسم خرائط الموقع ومسارات المستخدم.");
});

importanceBtn.addEventListener("click", function () {
    toggleText(importanceText, "التخطيط قبل كتابة الأكواد يوفر الوقت والجهد، ويقلل الأخطاء المنطقية، ويساعد على تحديد التكلفة وبناء موقع سهل الاستخدام وقابل للتطوير.");
});