export function setupdropdown() {

    const menuBtn = document.getElementById("menu-btn");
    const mobileMenu = document.getElementById("mobile-menu");

    const navLinks = document.querySelectorAll(".nav-link");


    menuBtn.addEventListener("click", () => {

        mobileMenu.classList.toggle("hidden");

    });


    navLinks.forEach((link) => {

        link.addEventListener("click", () => {

            // Close mobile menu
            mobileMenu.classList.add("hidden");

        });

    });

}