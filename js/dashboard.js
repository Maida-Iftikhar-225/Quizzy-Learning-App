import "./../src/style.css";
import { loadComponent } from "./loadComponents.js";
import { dashboardhamburger } from "./dashboard-hamburger.js";
import { loadStats } from "./dashboardStats.js";
import { loadEvents } from "./dashboardEvents.js";
import { loadStudents } from "./dashboardStudents.js";
import { loadQuizzes } from "./dashboardQuizzes.js";


async function loadDashboard() {

    await loadComponent(
        "sidebar",
        "/components/dashboard/sidebar.html"
    );

    await loadComponent(
        "dashboard-topbar",
        "/components/dashboard/topbar.html"

    );
dashboardhamburger();
     await loadComponent(
        "dashboard-header",
        "/components/dashboard/dashboard-header.html"
    );
    loadStats();

    await loadComponent(
    "events-students",
    "/components/dashboard/events-students.html"
);

loadEvents();
loadStudents();

await loadComponent(
    "recent-quizzes",
    "/components/dashboard/recent-quizzes.html"
);

loadQuizzes();

    
}

loadDashboard();
