
const menuToggle = document.getElementById("menuToggle");
const navMenu = document.getElementById("navMenu");

if (menuToggle && navMenu) {

    menuToggle.addEventListener("click", function () {

        menuToggle.classList.toggle("active");
        navMenu.classList.toggle("open");

        const isOpen = navMenu.classList.contains("open");

        menuToggle.setAttribute("aria-expanded", isOpen);

    });

    navMenu.querySelectorAll("a").forEach(link => {

        link.addEventListener("click", function () {
            menuToggle.classList.remove("active");
            navMenu.classList.remove("open");
            menuToggle.setAttribute("aria-expanded", "false");
        });

    });

} else {
    console.error("Navigation elements not found!");
}
