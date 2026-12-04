const galleryItems = document.querySelectorAll(".gallery-item");
const lightboxArea = document.querySelector(".lightbox")
const lightboxImage = document.getElementById("lightbox-image")
const closeBtn = document.getElementById("close-btn")

galleryItems.forEach((item) => {
    item.addEventListener("click", () => {
        const imgSrc = item.src.replace("-thumbnail", "");
        lightboxImage.src = imgSrc;
        lightboxArea.style.display = "flex";
    });
});

closeBtn.addEventListener("click", () => {
    lightboxArea.style.display = "none";
    lightboxImage.src = "";
})

lightboxArea.addEventListener("click", () => {
    lightboxArea.style.display = "none";
    lightboxImage.src = "";
})