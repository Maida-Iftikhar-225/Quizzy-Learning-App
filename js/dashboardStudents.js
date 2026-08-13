const students = [

    {
        name: "Alex John",
        subject: "Science",
        score: "950",
        image: "/assets/Dashboard-assets/student1.png"
    },

    {
        name: "Emma Watson",
        subject: "Mathematics",
        score: "920",
        image: "/assets/Dashboard-assets/student2.png"
    },

    {
        name: "Michael Clark",
        subject: "Physics",
        score: "980",
        image: "/assets/Dashboard-assets/student3.png"
    },

    {
        name: "Sophia Green",
        subject: "English",
        score: "890",
        image: "/assets/Dashboard-assets/student2.png"
    },

    {
        name: "Lucia Wilde",
        subject: "Science",
        score: "870",
        image: "/assets/Dashboard-assets/student3.png"
    }

];


export function loadStudents() {

    const container = document.getElementById("students-container");


    students.forEach((student, index) => {

        container.innerHTML += `

            <div
                class="flex items-center gap-3
                py-2"
            >
                <!-- Rank -->

                <div
                    class="w-6 h-6
                    shrink-0
                    rounded-full
                    bg-white/5
                    flex items-center justify-center
                    text-[10px]
                    text-gray-300"
                >
                    ${index + 1}
                </div>


                <!-- Student image -->

                <img
                    src="${student.image}"
                    alt="${student.name}"
                    class="w-8 h-8
                    rounded-full
                    object-cover"
                >


                <!-- Student information -->

                <div class="flex-1 min-w-0">

                    <p
                        class="text-sm
                        font-medium
                        text-white
                        truncate"
                    >
                        ${student.name}
                    </p>

                    <p
                        class="text-[12px]
                        text-gray-400"
                    >
                        ${student.subject}
                    </p>

                </div>


                <!-- Score -->

                <div
                    class=" flex items-center gap-2 text-xs
                    font-semibold
                    text-orange-400"
                >
                    <svg  xmlns="http://www.w3.org/2000/svg" width="12" height="12" fill="currentColor" class="bi bi-trophy-fill" viewBox="0 0 16 16">
  <path d="M2.5.5A.5.5 0 0 1 3 0h10a.5.5 0 0 1 .5.5q0 .807-.034 1.536a3 3 0 1 1-1.133 5.89c-.79 1.865-1.878 2.777-2.833 3.011v2.173l1.425.356c.194.048.377.135.537.255L13.3 15.1a.5.5 0 0 1-.3.9H3a.5.5 0 0 1-.3-.9l1.838-1.379c.16-.12.343-.207.537-.255L6.5 13.11v-2.173c-.955-.234-2.043-1.146-2.833-3.012a3 3 0 1 1-1.132-5.89A33 33 0 0 1 2.5.5m.099 2.54a2 2 0 0 0 .72 3.935c-.333-1.05-.588-2.346-.72-3.935m10.083 3.935a2 2 0 0 0 .72-3.935c-.133 1.59-.388 2.885-.72 3.935"/>
</svg> ${student.score}
                </div>

            </div>

        `;

    });

}