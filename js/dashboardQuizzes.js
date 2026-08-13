const quizzes = [

    {
        title: "Introduction to Biology",
        questions: 15,
        completions: 28,
        completionRate: 75
    },

    {
        title: "Introduction to Mathematics",
        questions: 20,
        completions: 28,
        completionRate: 40
    },

    {
        title: "History Final Exam",
        questions: 25,
        completions: 28,
        completionRate: 90
    }

];


export function loadQuizzes() {

    const container = document.getElementById("quizzes-container");


    quizzes.forEach((quiz) => {

        container.innerHTML += `

           <div
                class="bg-[#18181b]
                border border-white/10
                rounded-lg
                p-4
                hover:border-purple-500/40
                transition cursor-pointer"
            >

        

                <div class="flex items-center justify-between">

                    <h3 class="text-sm font-medium text-white">
                        ${quiz.title}
                    </h3>

                    <span class="text-white text-lg h-4 w-4">
                        <img src="/assets/Dashboard-assets/greater.png " alt= "":
                    </span>

                </div>


                <!-- Quiz information -->

                <div
                    class="flex items-center gap-4
                    mt-3
                    text-xs text-gray-400"
                >
                       <span class="flex items-center gap-1.5">
                        <img class=" text-white h-2 w-2 " src="/assets/Dashboard-assets/book.png " alt= "">

                        ${quiz.questions} questions
                       </span>
                        


                        <span class="flex items-center gap-1">
                        <svg xmlns="http://www.w3.org/2000/svg" width="12" height="12" fill="currentColor" class="bi bi-person" viewBox="0 0 16 16">
                          <path d="M8 8a3 3 0 1 0 0-6 3 3 0 0 0 0 6m2-3a2 2 0 1 1-4 0 2 2 0 0 1 4 0m4 8c0 1-1 1-1 1H3s-1 0-1-1 1-4 6-4 6 3 6 4m-1-.004c-.001-.246-.154-.986-.832-1.664C11.516 10.68 10.289 10 8 10s-3.516.68-4.168 1.332c-.678.678-.83 1.418-.832 1.664z"/>
                          </svg>
                            ${quiz.completions} completions

                            </span>
                      


                </div>

                <div class="mt-3">

                    <div
                        class="flex justify-between
                        text-[10px]
                        text-gray-400
                        mb-1"
                    >

                        <span>
                            Completion Rate
                        </span>

                        <span>
                            ${quiz.completionRate}%
                        </span>

                    </div>


                    <div
                        class="h-1
                        w-full
                        rounded-full
                        bg-white/10
                        overflow-hidden"
                    >

                        <div
                            class="h-full
                            rounded-full
                            bg-purple-600"
                            style="width: ${quiz.completionRate}%"
                        ></div>

                    </div>

                </div>

            </div>

        `;

    });



    container.innerHTML += `

        <div
            class="border border-dashed
            border-white/20
            rounded-lg
            p-4
            min-h-32.5
            flex flex-col
            items-center
            justify-center
            text-center
            hover:border-purple-500
            transition
            cursor-pointer"
        >

            <div
                class="w-8 h-8
                rounded-full
                bg-purple-500/10
                flex items-center
                justify-center
                mb-2"
            >

                <span class="text-purple-500 text-lg">
                    +
                </span>

            </div>


            <h3 class="text-sm text-white font-medium">
                Create New Quiz
            </h3>


            <p class="text-[10px] text-gray-500 mt-1">
                Add questions, set time limits and more
            </p>

        </div> `;

    }
