const advCards = document.querySelectorAll(".adv-card");

function showAdvCards() {
    advCards.forEach((card, index) => {
        const rect = card.getBoundingClientRect().top;
        const screenHeight = window.innerHeight;

        if (rect < screenHeight - 50) {
            setTimeout(() => {
                card.classList.add("visible");
            }, index * 150);
        }
    });
}

window.addEventListener("scroll", showAdvCards);
window.addEventListener("DOMContentLoaded", showAdvCards);

// Анимация появления таймлайна
const timelineSteps = document.querySelectorAll(".timeline-step");

function showTimeline() {
    timelineSteps.forEach((step, index) => {
        const rect = step.getBoundingClientRect().top;
        const screenHeight = window.innerHeight;

        if (rect < screenHeight - 50) {
            setTimeout(() => {
                step.classList.add("visible");
            }, index * 200);
        }
    });
}

window.addEventListener("scroll", showTimeline);
window.addEventListener("DOMContentLoaded", showTimeline);
