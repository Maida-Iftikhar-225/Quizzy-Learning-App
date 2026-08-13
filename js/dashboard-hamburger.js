export function dashboardhamburger() {

    const menuBtn = document.getElementById("menu-btn");
    const mobileMenu = document.getElementById("mobile-menu");


    menuBtn.addEventListener("click", () => {

        mobileMenu.classList.toggle("hidden");

    });


    // Close menu when any link is clicked
    const menuLinks = mobileMenu.querySelectorAll("a");

    menuLinks.forEach(link => {

        link.addEventListener("click", () => {

            mobileMenu.classList.add("hidden");

        });

    });

}