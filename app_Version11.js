// تم تعديل الكود ليتوافق مع اسم الملف: app_Version11.js
window.initialAds = [
    {
        id: 1,
        title: "تويوتا كامري 2015",
        category: "سيارات",
        description: "سيارة كامري موديل 2015، لون فضي، تشغيل ممتاز",
        price: 8500000,
        governorate: "دمشق",
        sellerName: "أحمد محمود",
        whatsapp: "963912345678",
        email: "ahmad@email.com",
        status: "نشط",
        year: 2015,
        brand: "تويوتا",
        model: "كامري",
        kilometers: 125000
    },
    // ... باقي البيانات كما هي
    {id: 2, title: "شقة فاخرة في المعادي", category: "عقارات", description: "شقة حديثة 150 متر، 3 غرف نوم، مطبخ حديث", price: 75000000, governorate: "دمشق", sellerName: "فاطمة العلي", whatsapp: "963923456789", email: "fatima@email.com", status: "نشط", area: 150, rooms: 3, type: "شقة"},
    {id: 3, title: "iPhone 13 Pro Max", category: "إلكترونيات", description: "هاتف جديد", price: 2500000, governorate: "دمشق", sellerName: "محمد علي", whatsapp: "963934567890", email: "mohammed@email.com", status: "نشط", brand: "Apple", condition: "جديد"},
    {id: 4, title: "ملابس نسائية", category: "ملابس", description: "مجموعة ملابس عالية الجودة", price: 150000, governorate: "دمشق", sellerName: "ليلى محمود", whatsapp: "963945678901", email: "leila@email.com", status: "نشط", size: "M", condition: "جديد"},
    {id: 5, title: "خدمات صيانة السيارات", category: "خدمات", description: "تصليح وصيانة السيارات", price: 50000, governorate: "دمشق", sellerName: "علي حسين", whatsapp: "963956789012", email: "ali@email.com", status: "نشط"},
    {id: 6, title: "خدمات التصميم", category: "خدمات", description: "تصميم جرافيكي احترافي", price: 75000, governorate: "دمشق", sellerName: "جمال الدين", whatsapp: "963956789014", email: "jamal@email.com", status: "نشط"},
    {id: 7, title: "نعال جلد اصلي", category: "ملابس", description: "نعال جلد عالي الجودة", price: 45000, governorate: "دمشق", sellerName: "عمر الشام", whatsapp: "963987654321", email: "omar@email.com", status: "نشط", size: "L", condition: "جديد"},
    {id: 8, title: "مرسيدس C200", category: "سيارات", description: "مرسيدس موديل 2016", price: 12000000, governorate: "دمشق", sellerName: "رائد الحسن", whatsapp: "963912345670", email: "raed@email.com", status: "نشط", year: 2016, brand: "مرسيدس", model: "C200", kilometers: 145000},
    {id: 9, title: "Sony Headphones", category: "إلكترونيات", description: "سماعات سوني الفاخرة", price: 650000, governorate: "دمشق", sellerName: "دينا الشام", whatsapp: "963989012346", email: "dina@email.com", status: "نشط", brand: "Sony", condition: "جديد"},
    {id: 10, title: "حقيبة يد ماركة", category: "ملابس", description: "حقيبة يد عالمية", price: 850000, governorate: "دمشق", sellerName: "نور السماء", whatsapp: "963990123457", email: "noor@email.com", status: "نشط", size: "M", condition: "جديد"},
    {id: 11, title: "دروس رياضيات", category: "خدمات", description: "دروس خصوصية فعالة", price: 25000, governorate: "دمشق", sellerName: "خالد إبراهيم", whatsapp: "963901234567", email: "khaled@email.com", status: "نشط"},
    {id: 12, title: "خدمات ترجمة", category: "خدمات", description: "ترجمة احترافية", price: 45000, governorate: "دمشق", sellerName: "ليلى الأسد", whatsapp: "963901234568", email: "leila.alassad@email.com", status: "نشط"},
    {id: 13, title: "بطاطا حلوة", category: "أخرى", description: "بطاطا من الهند", price: 12000, governorate: "دمشق", sellerName: "أبو علي", whatsapp: "963992345678", email: "abuali@email.com", status: "نشط"},
    {id: 14, title: "دراجة نارية", category: "سيارات", description: "دراجة ياماها قوية", price: 3500000, governorate: "دمشق", sellerName: "حسام الدين", whatsapp: "963993456789", email: "hussam@email.com", status: "نشط", year: 2019, brand: "ياماها", model: "YZF", kilometers: 5000},
    {id: 15, title: "آيباد برو", category: "إلكترونيات", description: "آيباد 11 بوصة", price: 1200000, governorate: "دمشق", sellerName: "نور الدين", whatsapp: "963934567892", email: "noor@email.com", status: "نشط", brand: "Apple", condition: "مستخدم - ممتاز"}
];

document.addEventListener("DOMContentLoaded", function() {
    if (!localStorage.getItem("adsData")) {
        localStorage.setItem("adsData", JSON.stringify(window.initialAds));
    }
    displayAds();
    setupEventListeners();
});

// باقي كود الوظائف (setupEventListeners, displayAds, createAdCard, showAdDetails) يبقى كما هو.
