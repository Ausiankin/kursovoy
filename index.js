const galleryImages = document.querySelectorAll(".gallery img");
const lightbox = document.getElementById("lightbox");
const lightboxImg = document.getElementById("lightbox-img");

galleryImages.forEach(img => {
    img.addEventListener("click", () => {
        lightboxImg.src = img.src;
        lightbox.style.display = "flex";
    });
});

lightbox.addEventListener("click", () => {
    lightbox.style.display = "none";
});
document.querySelectorAll(".faq-question").forEach(q => {
    q.addEventListener("click", () => {
        q.parentElement.classList.toggle("active");
    });
});

const pickTourBtn = document.getElementById("pickTourBtn");
const tripType = document.getElementById("tripType");
const tripBudget = document.getElementById("tripBudget");
const pickTourResult = document.getElementById("pickTourResult");
const pickTourLink = document.getElementById("pickTourLink");

if (pickTourBtn && tripType && tripBudget && pickTourResult && pickTourLink) {
    pickTourBtn.addEventListener("click", () => {
        const type = tripType.value;
        const budget = tripBudget.value;

        if (!type || !budget) {
            pickTourResult.textContent = "Выберите формат отдыха и бюджет, чтобы получить рекомендацию.";
            pickTourLink.classList.remove("visible");
            return;
        }

        const recommendations = {
            sea: {
                low: "Рекомендуем короткий тур в Сочи: доступно и с морем.",
                mid: "Рекомендуем расширенный морской тур в Сочи с экскурсиями.",
                high: "Рекомендуем комфортный пакет у моря с отелем повышенного класса."
            },
            city: {
                low: "Рекомендуем городской уикенд в Минске или ближайших столицах.",
                mid: "Рекомендуем экскурсионный тур в Санкт-Петербург на несколько дней.",
                high: "Рекомендуем насыщенный европейский уикенд с расширенной программой."
            },
            mountains: {
                low: "Рекомендуем бюджетный тур в Карпаты для перезагрузки на природе.",
                mid: "Рекомендуем активный горный тур с прогулками и экскурсиями.",
                high: "Рекомендуем комфортный горный отдых с индивидуальной программой."
            }
        };

        pickTourResult.textContent = recommendations[type][budget];

        const toursFilterByType = {
            sea: "sea",
            city: "city",
            mountains: "city"
        };
        const filter = toursFilterByType[type] || "all";
        pickTourLink.href = `tours.html?filter=${encodeURIComponent(filter)}`;
        pickTourLink.classList.add("visible");
    });
}
