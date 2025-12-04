function setLanguage(lang) {
    var body = document.body;
    var btnEn = document.getElementById("btn-en");
    var btnAr = document.getElementById("btn-ar");
    if (!body || !btnEn || !btnAr) {
        return;
    }
    if (lang === "ar") {
        body.classList.remove("lang-en");
        body.classList.add("lang-ar");
        btnEn.classList.remove("active");
        btnAr.classList.add("active");
        localStorage.setItem("siteLang", "ar");
    } else {
        body.classList.remove("lang-ar");
        body.classList.add("lang-en");
        btnAr.classList.remove("active");
        btnEn.classList.add("active");
        localStorage.setItem("siteLang", "en");
    }
}

document.addEventListener("DOMContentLoaded", function () {
    var saved = localStorage.getItem("siteLang");
    var initial = saved === "ar" ? "ar" : "en";
    setLanguage(initial);

    var btnEn = document.getElementById("btn-en");
    var btnAr = document.getElementById("btn-ar");

    if (btnEn) {
        btnEn.addEventListener("click", function () {
            setLanguage("en");
        });
    }

    if (btnAr) {
        btnAr.addEventListener("click", function () {
            setLanguage("ar");
        });
    }
});
