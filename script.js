const carsData = [
   {
        id: 1,
        name: "تويوتا كامري",
        model: "تويوتا كامري - 2020",
        price: "150 ريال/يوم",
        fuel: "هجين",
        transmission: "أوتوماتيك",
        year: "2020",
        seats: "4 مقاعد",
        image: "images/images (2).jpeg",
        description: "خيارك المثالي لراحة يومية واقتصاد في الوقود مع أداء موثوق وأناقة هادئة.",
        features: ["نظام ملاحة GPS", "بلوتوث و USB", "حساسات وقوف", "كاميرا خلفية"]
    },
    {
        id: 2,
        name: "مرسيدس بنز GLE",
        model: "مرسيدس بنز 2015 - GLE",
        price: "250 ريال/يوم",
        fuel: "ينزين",
        transmission: "أوتوماتيك",
        year: "2015",
        seats: "4 مقاعد",
        image: "images/images (3).jpeg",
        description: "سيارة دفع رباعي فاخرة تجمع بين الأداء القوي والتكنولوجيا المتقدمة وتوفر راحة استثنائية لك ولعائلتك.",
        features: ["نظام دفع رباعي 4MATIC", "شاشات عرض مزدوجة", "مقاعد جلدية مبردة", "نظام صوتي محيطي"]
    },
     {
        id: 3,
        name: "هيونداي اكسنت",
        model: "هيونداي اكسنت - 2023",
        price: "120 ريال/يوم",
        fuel: "بنزين",
        transmission: "أوتوماتيك",
        year: "2023",
        seats: "4 مقاعد",
        image: "images/images (1).jpeg",
        description: "سيارة عملية واقتصادية جداً، مثالية للمشاوير داخل المدينة مع تصميم عصري ومدمج يسهل قيادتها.",
        features: ["مكيف هواء قوي", "شاشة تعمل باللمس", "استهلاك وقود ممتاز", "مدخل USB و AUX"]
    },
     {
        id: 4,
        name: "مرسيدس AMG GT",
        model: "مرسيدس AMG GT - 2023",
        price: "600 ريال/يوم",
        fuel: "بنزين",
        transmission: "أوتوماتيك",
        year: "2023",
        seats: "2 مقاعد",
        image: "images/mercedes-benz-3.webp",
        description: "تجربة قيادة رياضية لا مثيل لها، محرك جبار وتصميم ديناميكي يخطف الأنظار أينما ذهبت.",
        features: ["محرك V8 تيربو", "نظام عادم رياضي", "مقاعد رياضية", "نظام تعليق متكيف"]
    },
    {
        id: 5,
        name: "شيفروليه كمارو",
        model: "شيفروليه كمارو - 2023",
        price: "400 ريال/يوم",
        fuel: "بنزين",
        transmission: "أوتوماتيك",
        year: "2023",
        seats: "2 مقاعد",
        image: "images/Screenshot__Gallery.jpg",
        description: "رمز القوة الأمريكية الكلاسيكية بتصميم عصري وأداء مذهل يضخ الأدرينالين لمحبي السيارات العضلية.",
        features: ["قوة حصانية عالية", "نظام انطلاق Launch Control", "جنوط رياضية", "عجلة قيادة بتصميم رياضي"]
    },
     {
        id: 6,
        name: "BMW M4",
        model: "BMW M4 - 2021",
        price: "550 ريال/يوم",
        fuel: "ينزين",
        transmission: "أوتوماتيك",
        year: "2021",
        seats: "2 مقاعد",
        image: "images/Screenshot_Gallery.jpg",
        description: "مزيج مثالي بين الفخامة والأداء الرياضي الشرس، تقنيات ألمانية متطورة لقيادة حماسية وثبات عالي.",
        features: ["نظام دفع خلفي رياضي", "تصميم M الخاص", "شاشة عرض رقمية حديثة", "نظام إضاءة ليزر"]
    }
];

document.addEventListener("DOMContentLoaded", () => {
    const carsGrid = document.getElementById("carsGrid");
    
    if (carsGrid) {
        carsGrid.innerHTML = carsData.map(car => `
            <div class="car-card">
                <div class="card-image-wrap">
                    <img src="${car.image}" alt="${car.name}">
                    <div class="price-badge">${car.price}</div>
                </div>
                <div class="card-content">
                    <h3>${car.name}</h3>
                    <span class="car-subtitle">${car.model}</span>
                    <div class="specs">
                        <div class="spec-item">
                            <i class="fa-solid fa-gas-pump"></i>
                            <span>${car.fuel}</span>
                        </div>
                        <div class="spec-item">
                            <i class="fa-solid fa-gear"></i>
                            <span>${car.transmission}</span>
                        </div>
                        <div class="spec-item">
                            <i class="fa-regular fa-calendar"></i>
                            <span>${car.year}</span>
                        </div>
                        <div class="spec-item">
                            <i class="fa-solid fa-user-group"></i>
                            <span>${car.seats}</span>
                        </div>
                    </div>
                    <!-- Redirects to details.html -->
                    <a href="details.html?id=${car.id}" class="btn-details">عرض التفاصيل</a>
                </div>
            </div>
        `).join('');
    }

    // Logic for details.html page
    if (window.location.pathname.includes("details.html")) {
        const urlParams = new URLSearchParams(window.location.search);
        let carId = parseInt(urlParams.get('id'));
        if (!carId || isNaN(carId)) {
            carId = 1; // Default to first car
        }
        
        const car = carsData.find(c => c.id === carId);
        
        if (car) {
            document.title = `${car.name} - معرض السيارات`;
            
            const detailName = document.getElementById("detail-name");
            if (detailName) detailName.textContent = car.name;
            
            const detailModel = document.getElementById("detail-model");
            if (detailModel) detailModel.textContent = car.model;
            
            const detailDesc = document.getElementById("detail-desc");
            if (detailDesc) detailDesc.textContent = car.description;
            
            const detailFuel = document.getElementById("detail-fuel");
            if (detailFuel) detailFuel.textContent = car.fuel;
            
            const detailTrans = document.getElementById("detail-transmission");
            if (detailTrans) detailTrans.textContent = car.transmission;
            
            const detailYear = document.getElementById("detail-year");
            if (detailYear) detailYear.textContent = car.year;
            
            const detailSeats = document.getElementById("detail-seats");
            if (detailSeats) detailSeats.textContent = car.seats;
            
            const detailImage = document.getElementById("detail-image");
            if (detailImage) {
                detailImage.src = car.image;
                detailImage.alt = car.name;
            }
            
            const detailPrice = document.getElementById("detail-price");
            if (detailPrice) detailPrice.textContent = car.price;
            
            const detailFeatures = document.getElementById("detail-features");
            if (detailFeatures && car.features) {
                detailFeatures.innerHTML = car.features.map(f => `<li><i class="fa-regular fa-circle-check"></i> ${f}</li>`).join('');
            }
        }
    }

    const phoneInput = document.querySelector('.phone-input input');
    if (phoneInput) {
        phoneInput.addEventListener('input', function(e) {
            this.value = this.value.replace(/[^0-9]/g, '');
        });
        
        const form = document.querySelector('.booking-form');
        const submitBtn = document.querySelector('.btn-confirm');
        
        if (form && submitBtn) {
           form.addEventListener('input', () => {
               if (form.checkValidity()) {
                   submitBtn.classList.add('active');
               } else {
                   submitBtn.classList.remove('active');
               }
           });
        }
    }
});
