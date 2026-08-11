const colors = {
    blue: {
        border: "border-blue-500",
        text: "text-blue-400"
    },

    green: {
        border: "border-green-500",
        text: "text-green-400"
    },

    purple: {
        border: "border-purple-500",
        text: "text-purple-400"
    },

    pink: {
        border: "border-pink-500",
        text: "text-pink-400"
    },

    yellow: {
        border: "border-yellow-500",
        text: "text-yellow-400"
    },
     red: {
        border: "border-red-500",
        text: "text-red-400"
    }
};

const categories = [
     {
        title: "Science & Tech",
        description: "Test your knowledge in science & tech with our challenging quizzes",
        icon: "/assets/science.png",
        color:"blue",
    },

    {
        title: "Mathematics",
        description: "Test your knowledge in mathematics with our challenging quizzes",
        icon: "/assets/mathematics.png",
        color:"green",
    },

    {
        title: "Chemistry",
        description: "Test your knowledge in chemistry with our challenging quizzes",
        icon: "/assets/chemistry.png",
        color:"purple",
    },

    {
        title: "Biology",
        description: "Test your knowledge in biology with our challenging quizzes",
        icon: "/assets/biology.png",
        color:"pink",
    },

    {
        title: "General Knowledge",
        description: "Test your knowledge in general knowledge with our challenging quizzes",
        icon: "/assets/general.png",
        color:"yellow",
    },

    {
        title: "Current Affairs",
        description: "Test your knowledge in current affairs with our challenging quizzes",
        icon: "/assets/current.png",
        color:"red",
    }
];


export function loadCategories ()
{
    const container = document.getElementById("category-container");
   categories.forEach(category => {

    container.innerHTML += `

        <div class="bg-[#242122]
                    ${colors[category.color].border}
                    border-t-2
                    rounded-md
                    p-4">

            <div class="flex items-start gap-3">

        
                <img
                    src="${category.icon}"
                    alt="${category.title}"
                    class="w-9 h-9 object-contain"
                >

                <div>

                    <h3 class="text-white font-semibold text-sm">
                        ${category.title}
                    </h3>

                    <p class="text-gray-400 text-[13px] mt-1">
                        ${category.description}
                    </p>

                    <a
                        href="#"
                        class=" ${colors[category.color].text} 
                        text-[11px] inline-block mt-2 font-medium"
                    >
                        Explore Quizzes →
                    </a>

                </div>

            </div>

        </div>
      `;

    });

}
