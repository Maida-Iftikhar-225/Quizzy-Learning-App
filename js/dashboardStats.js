const stats = [
    {
        title: "Total Quizzes",
        value: "2,543",
        change: "+12.5%",
        positive: true,
        icon: "/assets/Brain.png"
    },

    {
        title: "Active Events",
        value: "2,543",
        change: "+12.5%",
        positive: true,
        icon: "/assets/cup.png"
    },

    {
        title: "Students",
        value: "2,543",
        change: "+12.5%",
        positive: true,
        icon: "/assets/user.png"
    },

    {
        title: "Avg. Completion",
        value: "2,543",
        change: "-12.5%",
        positive: false,
        icon: "/assets//progress.png"
    }
];


export function loadStats() {

    const container = document.getElementById("stats-container");

    stats.forEach((stat) => {

        container.innerHTML += `

            <div
                class="bg-[#18181b]
                border border-white/10
                rounded-lg
                p-4"
            >

                <div class="flex items-center justify-between">

                    <p class="text-xs text-gray-400">
                        ${stat.title}
                    </p>

                    <div
                        class="w-8 h-8
                        rounded-full
                        bg-purple-500/10
                        flex items-center justify-center"
                    >

                        <img
                            src="${stat.icon}"
                            alt=""
                            class="w-8 h-8"
                        >

                    </div>

                </div>


                <div class="flex items-end gap-2 mt-2">

                    <p class="text-2xl font-bold text-white">
                        ${stat.value}
                    </p>

                    <span
                        class="${stat.positive
                            ? "text-green-400"
                            : "text-red-400"
                        }
                        text-[10px] font-medium mb-1"
                    >
                        ${stat.change}
                    </span>

                </div>

            </div>

        `;

    });

}