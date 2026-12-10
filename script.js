const cover = document.getElementById("cover");
const diary = document.getElementById("diary");

const openBtn = document.getElementById("openBtn");
const navigation = document.getElementById("navigation");

const prevBtn = document.getElementById("prevBtn");
const nextBtn = document.getElementById("nextBtn");
const closeBtn = document.getElementById("closeBtn");

const pageIndicator = document.getElementById("pageIndicator");

const spreads = document.querySelectorAll(".spread");

let currentPage = 0;

function updateDiary() {

    spreads.forEach((spread, index) => {
        spread.classList.toggle("active", index === currentPage);
    });

    pageIndicator.textContent =
        `${currentPage + 1} / ${spreads.length}`;

    prevBtn.disabled = currentPage === 0;
    nextBtn.disabled = currentPage === spreads.length - 1;

    diary.scrollTop = 0;
}

openBtn.addEventListener("click", () => {

    cover.classList.add("open");

    setTimeout(() => {
        diary.classList.add("visible");
        navigation.classList.add("visible");
    }, 500);

});

nextBtn.addEventListener("click", () => {

    if (currentPage < spreads.length - 1) {
        currentPage++;
        updateDiary();
    }

});

prevBtn.addEventListener("click", () => {

    if (currentPage > 0) {
        currentPage--;
        updateDiary();
    }

});

closeBtn.addEventListener("click", () => {

    navigation.classList.remove("visible");
    diary.classList.remove("visible");

    setTimeout(() => {
        cover.classList.remove("open");
        currentPage = 0;
        updateDiary();
    }, 500);

});

updateDiary();

const photos = document.querySelectorAll(".scrapbook-image");

const lightbox = document.getElementById("lightbox");
const lightboxImage = document.getElementById("lightboxImage");
const lightboxClose = document.getElementById("lightboxClose");

// Open photograph
photos.forEach(photo => {

    photo.addEventListener("click", () => {

        lightboxImage.src = photo.src;
        lightbox.classList.add("active");

    });

});

// Close using X
lightboxClose.addEventListener("click", () => {

    lightbox.classList.remove("active");

});

// Close by clicking outside photograph
lightbox.addEventListener("click", (event) => {

    if (event.target === lightbox) {
        lightbox.classList.remove("active");
    }

});

// Close using Escape key
document.addEventListener("keydown", (event) => {

    if (event.key === "Escape") {
        lightbox.classList.remove("active");
    }

});