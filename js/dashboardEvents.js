const events = [

    {
        title: "Science Mid-term Quiz",
        date: "Today, 2:30 PM",
        participants: "32 participants",
        live: true
    },

    {
        title: "Mathematics Weekly Test",
        date: "Tomorrow, 10:00 AM",
        participants: "28 participants",
        live: false
    },

    {
        title: "History Final Exam",
        date: "May 20, 9:00 AM",
        participants: "45 participants",
        live: false
    }

];


export function loadEvents() {

    const container = document.getElementById("events-container");

    events.forEach((event) => {
        container.innerHTML += `

            <div
                class="flex items-center justify-between
                gap-3
                p-5
                rounded-lg
                border border-white/10
                bg-white/2
                hover:bg-white/4
                transition"
            >

                <div class="flex items-center gap-3 min-w-0">

                    <!-- Calendar icon -->

                    <div
                        class=" w-5 h-5  md:w-8 md:h-8
                        shrink-0
                        rounded-full
                        bg-green-500/20
                        flex items-center justify-center"
                    >

                        <img
                            src="/assets/Dashboard-assets/events.png"
                            alt=""
                            class="w-3 h-3 md:w-5 md:h-5"
                        >

                    </div>


                    <!-- Text -->

                    <div class="min-w-0">

                        <h3
                            class="text-sm md:text-base
                            font-medium
                            text-white
                            truncate"
                        >
                            ${event.title}
                        </h3>


                        <div
                            class="flex items-center
                            gap-3 
                            mt-0.5
                            md:text-[11px]
                            text-[9px]
                            text-gray-400"
                        >

                            <span class="flex items-center gap-1">
                             <svg  xmlns="http://www.w3.org/2000/svg" width="8" height="8" fill="currentColor" class="bi bi-clock" viewBox="0 0 16 16">
                             <path d="M8 3.5a.5.5 0 0 0-1 0V9a.5.5 0 0 0 .252.434l3.5 2a.5.5 0 0 0 .496-.868L8 8.71z"/>
                             <path d="M8 16A8 8 0 1 0 8 0a8 8 0 0 0 0 16m7-8A7 7 0 1 1 1 8a7 7 0 0 1 14 0"/>
                             </svg> ${event.date}
                            </span>


                            <span class="flex items-center gap-1">
                                <svg xmlns="http://www.w3.org/2000/svg" width="12" height="12" fill="currentColor" class="bi bi-person" viewBox="0 0 16 16">
                          <path d="M8 8a3 3 0 1 0 0-6 3 3 0 0 0 0 6m2-3a2 2 0 1 1-4 0 2 2 0 0 1 4 0m4 8c0 1-1 1-1 1H3s-1 0-1-1 1-4 6-4 6 3 6 4m-1-.004c-.001-.246-.154-.986-.832-1.664C11.516 10.68 10.289 10 8 10s-3.516.68-4.168 1.332c-.678.678-.83 1.418-.832 1.664z"/>
                          </svg> ${event.participants}
                            </span>

                        </div>

                    </div>

                </div>


                <!-- Button -->

                <button
                    class="
                    px-1.5
                    py-1.5
                    text-[10px]
                    cursor-pointer
                    shrink-0
                    md:px-3
                    md:py-2.5
                    rounded-md

                    md:text-[15px]
                    font-medium
                    transition

                    ${
                        event.live
                        ? "bg-purple-600 hover:bg-purple-500 text-white"
                        : "border border-white/20 hover:bg-white/10 text-white"
                    }
                    "
                >

                    ${event.live ? "View Live" : "Manage"}

                </button>

            </div>

        `;

    });

}