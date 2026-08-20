// Menu animation

const foodItems = document.querySelectorAll(".food-item");

foodItems.forEach((item) => {

    item.addEventListener("mouseenter", () => {
        item.style.transform = "scale(1.02)";
        item.style.transition = "0.3s ease";
    });

    item.addEventListener("mouseleave", () => {
        item.style.transform = "scale(1)";
    });

});