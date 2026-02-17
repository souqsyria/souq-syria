window.initialAds=[{id:1,title:"تويوتا كامري 2015",category:"سيارات",description:"سيارة كامري موديل 2015، لون فضي، تشغيل ممتاز",price:8500000,governorate:"دمشق",sellerName:"أحمد محمود",whatsapp:"963912345678",email:"ahmad@email.com",status:"نشط",year:2015,brand:"تويوتا",model:"كامري",kilometers:125000},{id:2,title:"شقة فاخرة في المعادي",category:"عقارات",description:"شقة حديثة 150 متر، 3 غرف نوم، مطبخ حديث",price:75000000,governorate:"دمشق",sellerName:"فاطمة العلي",whatsapp:"963923456789",email:"fatima@email.com",status:"نشط",area:150,rooms:3,type:"شقة"},{id:3,title:"iPhone 13 Pro Max",category:"إلكترونيات",description:"هاتف جديد",price:2500000,governorate:"دمشق",sellerName:"محمد علي",whatsapp:"963934567890",email:"mohammed@email.com",status:"نشط",brand:"Apple",condition:"جديد"},{id:4,title:"ملابس نسائية",category:"ملابس",description:"مجموعة ملابس عالية الجودة",price:150000,governorate:"دمشق",sellerName:"ليلى محمود",whatsapp:"963945678901",email:"leila@email.com",status:"نشط",size:"M",condition:"جديد"},{id:5,title:"خدمات صيانة السيارات",category:"خدمات",description:"تصليح وصيانة السيارات",price:50000,governorate:"دمشق",sellerName:"علي حسين",whatsapp:"963956789012",email:"ali@email.com",status:"نشط"},{id:6,title:"خدمات التصميم",category:"خدمات",description:"تصميم جرافيكي احترافي",price:75000,governorate:"دمشق",sellerName:"جمال الدين",whatsapp:"963956789014",email:"jamal@email.com",status:"نشط"},{id:7,title:"نعال جلد اصلي",category:"ملابس",description:"نعال جلد عالي الجودة",price:45000,governorate:"دمشق",sellerName:"عمر الشام",whatsapp:"963987654321",email:"omar@email.com",status:"نشط",size:"L",condition:"جديد"},{id:8,title:"مرسيدس C200",category:"سيارات",description:"مرسيدس موديل 2016",price:12000000,governorate:"دمشق",sellerName:"رائد الحسن",whatsapp:"963912345670",email:"raed@email.com",status:"نشط",year:2016,brand:"مرسيدس",model:"C200",kilometers:145000},{id:9,title:"Sony Headphones",category:"إلكترونيات",description:"سماعات سوني الفاخرة",price:650000,governorate:"دمشق",sellerName:"دينا الشام",whatsapp:"963989012346",email:"dina@email.com",status:"نشط",brand:"Sony",condition:"جديد"},{id:10,title:"حقيبة يد ماركة",category:"ملابس",description:"حقيبة يد عالمية",price:850000,governorate:"دمشق",sellerName:"نور السماء",whatsapp:"963990123457",email:"noor@email.com",status:"نشط",size:"M",condition:"جديد"},{id:11,title:"دروس رياضيات",category:"خدمات",description:"دروس خصوصية فعالة",price:25000,governorate:"دمشق",sellerName:"خالد إبراهيم",whatsapp:"963901234567",email:"khaled@email.com",status:"نشط"},{id:12,title:"خدمات ترجمة",category:"خدمات",description:"ترجمة احترافية",price:45000,governorate:"دمشق",sellerName:"ليلى الأسد",whatsapp:"963901234568",email:"leila.alassad@email.com",status:"نشط"},{id:13,title:"بطاطا حلوة",category:"أخرى",description:"بطاطا من الهند",price:12000,governorate:"دمشق",sellerName:"أبو علي",whatsapp:"963992345678",email:"abuali@email.com",status:"نشط"},{id:14,title:"دراجة نارية",category:"سيارات",description:"دراجة ياماها قوية",price:3500000,governorate:"دمشق",sellerName:"حسام الدين",whatsapp:"963993456789",email:"hussam@email.com",status:"نشط",year:2019,brand:"ياماها",model:"YZF",kilometers:5000},{id:15,title:"آيباد برو",category:"إلكترونيات",description:"آيباد 11 بوصة",price:1200000,governorate:"دمشق",sellerName:"نور الدين",whatsapp:"963934567892",email:"noor@email.com",status:"نشط",brand:"Apple",condition:"مستخدم - ممتاز"}];

document.addEventListener("DOMContentLoaded",function(){
    if(!localStorage.getItem("adsData")){
        localStorage.setItem("adsData",JSON.stringify(window.initialAds));
    }
    displayAds();
    setupEventListeners();
});

function setupEventListeners(){
    const searchInput=document.getElementById("searchInput");
    if(searchInput){
        searchInput.addEventListener("input",displayAds);
        searchInput.addEventListener("keypress",e=>{if(e.key==="Enter")displayAds();});
    }
    
    const categoryButtons=document.querySelectorAll(".category-btn");
    categoryButtons.forEach(btn=>{
        btn.addEventListener("click",function(e){
            e.preventDefault();
            categoryButtons.forEach(b=>{
                b.classList.remove("border-primary","bg-green-50");
                b.classList.add("border-gray-200");
            });
            this.classList.remove("border-gray-200");
            this.classList.add("border-primary","bg-green-50");
            displayAds();
        });
    });
    
    if(categoryButtons.length>0){
        categoryButtons[0].classList.add("border-primary","bg-green-50");
        categoryButtons[0].classList.remove("border-gray-200");
    }
}

function displayAds(){
    const adsData=JSON.parse(localStorage.getItem("adsData"))||window.initialAds||[];
    const searchTerm=(document.getElementById("searchInput")?.value||"").toLowerCase().trim();
    const selectedCategory=document.querySelector(".category-btn.border-primary")?.getAttribute("data-category")||"all";
    
    let filtered=adsData.filter(ad=>{
        const matchesSearch=!searchTerm||ad.title.toLowerCase().includes(searchTerm)||ad.description.toLowerCase().includes(searchTerm)||ad.sellerName.toLowerCase().includes(searchTerm)||ad.governorate.toLowerCase().includes(searchTerm);
        const matchesCategory=selectedCategory==="all"||ad.category===selectedCategory;
        const isActive=ad.status==="نشط";
        return matchesSearch&&matchesCategory&&isActive;
    });

    const grid=document.getElementById("adsGrid");
    const noResults=document.getElementById("noResults");

    if(!grid)return;

    if(filtered.length===0){
        grid.innerHTML="";
        noResults.classList.remove("hidden");
    }else{
        grid.innerHTML="";
        noResults.classList.add("hidden");
        filtered.forEach(ad=>{grid.appendChild(createAdCard(ad));});
    }
}

function createAdCard(ad){
    const emojis={'سيارات':'🚗','عقارات':'🏠','إلكترونيات':'📱','ملابس':'👕','خدمات':'🔧','أخرى':'📦'};
    const emoji=emojis[ad.category]||'📋';
    const card=document.createElement("div");
    card.className="bg-white rounded-lg border border-gray-200 overflow-hidden ad-card h-full flex flex-col shadow-sm";
    card.innerHTML=`<div class="p-4 sm:p-6 flex flex-col h-full"><div class="flex justify-between mb-3 gap-2"><span class="badge-category">${emoji} ${ad.category}</span><span class="text-gray-500 text-xs sm:text-sm flex-shrink-0">${ad.governorate}</span></div><h3 class="text-base sm:text-lg font-bold text-gray-900 mb-2 line-clamp-2">${ad.title}</h3><p class="text-gray-600 text-xs sm:text-sm mb-4 line-clamp-2 flex-grow">${ad.description}</p><p class="text-primary text-xl sm:text-2xl font-bold mb-4">${ad.price.toLocaleString()} ل.س</p><div class="flex items-center gap-2 mb-4 text-xs sm:text-sm text-gray-600 flex-shrink-0"><span>👤 ${ad.sellerName}</span></div><div class="flex gap-2 flex-shrink-0"><a href="https://wa.me/${ad.whatsapp}?text=${encodeURIComponent("مرحبا، أنا مهتم بـ: "+ad.title)}" target="_blank" rel="noopener noreferrer" class="flex-1 bg-green-500 hover:bg-green-600 text-white px-3 py-2 rounded-lg font-semibold text-center text-xs sm:text-sm transition">💬 WhatsApp</a><button onclick="showAdDetails(${ad.id})" class="flex-1 border-2 border-primary text-primary hover:bg-green-50 px-3 py-2 rounded-lg font-semibold text-xs sm:text-sm transition">📋 التفاصيل</button></div></div>`;
    return card;
}

function showAdDetails(adId){
    const adsData=JSON.parse(localStorage.getItem("adsData"))||window.initialAds||[];
    const ad=adsData.find(a=>a.id===adId);
    if(!ad)return alert("الإعلان غير موجود");
    
    const emojis={'سيارات':'🚗','عقارات':'🏠','إلكترونيات':'📱','ملابس':'👕','خدمات':'🔧','أخرى':'📦'};
    const emoji=emojis[ad.category]||'📋';
    const modal=document.createElement("div");
    modal.className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4";
    modal.onclick=e=>{if(e.target===modal)modal.remove();};
    
    modal.innerHTML=`<div class="bg-white rounded-lg max-w-2xl w-full max-h-[90vh] overflow-y-auto"><div class="sticky top-0 bg-white border-b border-gray-200 p-4 sm:p-6 flex items-center justify-between gap-4"><h2 class="text-xl sm:text-2xl font-bold text-gray-900 flex-1">${ad.title}</h2><button onclick="this.closest('.fixed').remove()" class="text-2xl text-gray-500 hover:text-gray-700 flex-shrink-0">✕</button></div><div class="p-4 sm:p-6"><span class="badge-category">${emoji} ${ad.category}</span><p class="text-gray-600 mt-2 text-sm">📍 ${ad.governorate}</p><p class="text-primary text-2xl sm:text-3xl font-bold mt-4 mb-6">${ad.price.toLocaleString()} ل.س</p><div class="mb-6 p-4 bg-gray-50 rounded-lg"><h3 class="font-bold text-gray-900 mb-2">الوصف</h3><p class="text-gray-700 text-sm sm:text-base">${ad.description}</p></div><div class="mb-6 space-y-2 text-sm sm:text-base">${ad.year?`<p><strong>سنة الصنع:</strong> ${ad.year}</p>`:""}${ad.brand?`<p><strong>الماركة:</strong> ${ad.brand}</p>`:""}${ad.model?`<p><strong>الموديل:</strong> ${ad.model}</p>`:""}${ad.kilometers?`<p><strong>المسافة:</strong> ${ad.kilometers.toLocaleString()} كم</p>`:""}${ad.area?`<p><strong>المساحة:</strong> ${ad.area} متر مربع</p>`:""}${ad.rooms!==undefined&&ad.rooms!==null?`<p><strong>عدد الغرف:</strong> ${ad.rooms}</p>`:""}${ad.type?`<p><strong>النوع:</strong> ${ad.type}</p>`:""}${ad.size?`<p><strong>المقاس:</strong> ${ad.size}</p>`:""}${ad.condition?`<p><strong>الحالة:</strong> ${ad.condition}</p>`:""}
</div><div class="border-t border-gray-200 pt-6 mt-6"><h3 class="text-lg sm:text-xl font-bold text-gray-900 mb-4">معلومات البائع</h3><p class="text-sm sm:text-base mb-2"><strong>الاسم:</strong> ${ad.sellerName}</p><p class="text-sm sm:text-base mb-2 break-all"><strong>الهاتف:</strong> ${ad.whatsapp}</p>${ad.email?`<p class="text-sm sm:text-base break-all"><strong>البريد:</strong> ${ad.email}</p>`:""}</div><a href="https://wa.me/${ad.whatsapp}?text=${encodeURIComponent("مرحبا، أنا مهتم بهذا الإعلان: "+ad.title)}" target="_blank" rel="noopener noreferrer" class="mt-6 block w-full bg-green-500 hover:bg-green-600 text-white px-6 py-3 rounded-lg font-bold text-center transition">💬 تواصل عبر WhatsApp</a></div></div>`;
    document.body.appendChild(modal);
}