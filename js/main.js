import "./../src/style.css";

import { loadComponent } from "./loadComponents.js";
import { loadCategories } from "./categories.js";
import { setupdropdown } from "./dropdown.js";
import { loadFeatures } from "./features.js";


async function loadPage() {

    await loadComponent(
        "navbar",
        "/components/navbar.html"
    );

    setupdropdown();


    await loadComponent(
        "hero",
        "/components/hero.html"
    );

    await loadComponent(
        "categories",
        "/components/categories.html"
    );

    loadCategories();


    await loadComponent(
        "features",
        "/components/features.html"
    );

    loadFeatures();

    await loadComponent(
        "footer",
        "/components/footer.html"
    );

}


loadPage();