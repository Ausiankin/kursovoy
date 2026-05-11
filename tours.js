document.addEventListener("DOMContentLoaded", () => {
    initTourModal();
});

document.addEventListener("DOMContentLoaded", async () => {
    const container = document.getElementById('tours-container');

    try {
        const doc = await loadXML('tours.xml');
        const tours = doc.querySelectorAll('tour');

        container.innerHTML = '';

        tours.forEach(tour => {
            const category    = getText(tour, 'category');
            const title       = getText(tour, 'title');
            const city        = getText(tour, 'city');
            const rating      = getText(tour, 'rating');
            const trips       = getText(tour, 'trips');
            const image       = getText(tour, 'image');
            const description = getText(tour, 'description');
            const price       = getText(tour, 'price');
            const duration    = getText(tour, 'duration') || 'Уточняйте при бронировании';
            const season      = getText(tour, 'season') || 'Круглый год';
            const audience    = getText(tour, 'audience') || 'Все желающие';

            const card = document.createElement('article');
            card.className = 'tour-block tour-card';
            card.setAttribute('data-category', category);
            card.setAttribute('role', 'button');
            card.setAttribute('tabindex', '0');
            card.setAttribute('aria-label', `Открыть детали тура ${title}`);

            card.innerHTML = `
                <img src="${image}" alt="${city}">
                <div class="tour-card-content">
                    <h3>${title}</h3>
                    <p class="tour-card-rating">${starsHTML(rating)} • ${trips} поездок</p>
                    <p class="tour-card-price">${Number(price).toLocaleString('ru-RU')} Br</p>
                </div>
            `;

            const openCardModal = () => {
                openTourModal({
                    title,
                    city,
                    rating,
                    trips,
                    image,
                    description,
                    price,
                    duration,
                    season,
                    audience
                });
            };

            card.addEventListener('click', openCardModal);
            card.addEventListener('keydown', (e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    openCardModal();
                }
            });

            container.appendChild(card);
        });

        initFilter();
        applyFilterFromQuery();

    } catch (e) {
        container.innerHTML = `
            <p style="text-align:center;color:#c00;">
                Не удалось загрузить туры из XML.<br>
                Откройте страницу через локальный сервер (например, Live Server в VS Code).
            </p>`;
        console.error('Ошибка загрузки tours.xml:', e);
    }
});

function initFilter() {
    const buttons = document.querySelectorAll(".filter-btn");

    buttons.forEach(btn => {
        btn.addEventListener("click", () => {
            const filter = btn.getAttribute("data-filter");
            applyFilter(filter);
        });
    });
}

function applyFilter(filter) {
    const buttons = document.querySelectorAll(".filter-btn");
    const tours = document.querySelectorAll(".tour-block");

    buttons.forEach(b => {
        b.classList.toggle("active", b.getAttribute("data-filter") === filter);
    });

    tours.forEach(tour => {
        const category = tour.getAttribute("data-category");
        tour.style.display = (filter === "all" || filter === category) ? "block" : "none";
    });
}

function applyFilterFromQuery() {
    const params = new URLSearchParams(window.location.search);
    const filter = params.get("filter");
    const allowed = ["all", "sea", "city"];

    if (filter && allowed.includes(filter)) {
        applyFilter(filter);
    }
}

function initTourModal() {
    const modal = document.getElementById('tour-modal');
    if (!modal) return;

    modal.querySelectorAll('[data-modal-close]').forEach(el => {
        el.addEventListener('click', () => closeTourModal());
    });

    const dialog = modal.querySelector('.tour-modal-dialog');
    if (dialog) {
        dialog.addEventListener('click', (e) => e.stopPropagation());
    }
}

function onTourModalEsc(e) {
    if (e.key === 'Escape') closeTourModal();
}

function openTourModal(tour) {
    const modal = document.getElementById('tour-modal');
    if (!modal) return;

    const img = document.getElementById('tour-modal-img');
    const titleEl = document.getElementById('tour-modal-title');
    const cityEl = document.getElementById('tour-modal-city');
    const durationEl = document.getElementById('tour-modal-duration');
    const seasonEl = document.getElementById('tour-modal-season');
    const audienceEl = document.getElementById('tour-modal-audience');
    const ratingEl = document.getElementById('tour-modal-rating');
    const priceEl = document.getElementById('tour-modal-price');
    const descEl = document.getElementById('tour-modal-description');
    const cta = document.getElementById('tour-modal-cta');

    if (img) {
        img.src = tour.image;
        img.alt = tour.city;
    }
    if (titleEl) titleEl.textContent = tour.title;
    if (cityEl) cityEl.textContent = tour.city;
    if (durationEl) durationEl.textContent = tour.duration;
    if (seasonEl) seasonEl.textContent = tour.season;
    if (audienceEl) audienceEl.textContent = tour.audience;
    if (ratingEl) ratingEl.innerHTML = starsHTML(tour.rating);
    if (priceEl) {
        const n = Number(tour.price);
        priceEl.textContent = Number.isFinite(n)
            ? `${n.toLocaleString('ru-RU')} Br`
            : `${tour.price} Br`;
    }
    if (descEl) descEl.textContent = tour.description;

    if (cta) {
        const q = new URLSearchParams({ tour: tour.title, city: tour.city });
        cta.href = `contacts.html?${q.toString()}`;
    }

    modal.classList.add('is-open');
    modal.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
    document.addEventListener('keydown', onTourModalEsc);
}

function closeTourModal() {
    const modal = document.getElementById('tour-modal');
    if (!modal || !modal.classList.contains('is-open')) return;

    modal.classList.remove('is-open');
    modal.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
    document.removeEventListener('keydown', onTourModalEsc);
}

document.addEventListener("DOMContentLoaded", () => {
    const counters = document.querySelectorAll('.counter');

    counters.forEach(counter => {
        const target = +counter.getAttribute('data-target');
        let value = 0;
        const step = target / 100;

        const update = () => {
            value += step;
            if (value < target) {
                counter.textContent = Math.floor(value);
                requestAnimationFrame(update);
            } else {
                counter.textContent = target;
            }
        };

        update();
    });
});
