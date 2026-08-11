
const features = [
     {
        title: "Personalized Learning",
        description: "Test your knowledge in science & tech with our challenging quizzes",
        icon: "/assets/Brain.png",
    
    },

    {
        title: "Reward System",
        description: "Test your knowledge in mathematics with our challenging quizzes",
        icon: "/assets/gift.png",
      
    },

    {
        title: "Teacher DashBoard",
        description: "Test your knowledge in chemistry with our challenging quizzes",
        icon: "/assets/user.png",
        
    },

    {
        title: "Progress Tracking",
        description: "Test your knowledge in biology with our challenging quizzes",
        icon: "/assets/progress.png",
       
    },

    {
        title: "Competitive LeaderBoards",
        description: "Test your knowledge in general knowledge with our challenging quizzes",
        icon: "/assets/cup.png",
       
    },

    {
        title: "Mobile Friendly",
        description: "Test your knowledge in current affairs with our challenging quizzes",
        icon: "/assets/mobile.png",
        
    }
];


export function loadFeatures ()
{
    const container = document.getElementById("feature-container");
   features.forEach(feature => {

    container.innerHTML += `

            <div class=" bg-[#242122] 
                    rounded-md border
                    p-6 gap-4 border-white/10">

        
                <img
                    src="${feature.icon}"
                    alt="${feature.title}"
                    class=" object-contain"
                >

                <div>

                    <h3 class="text-white font-bold text-[18px] mt-2">
                        ${feature.title}
                    </h3>

                    <p class="text-gray-400 text-[14px] mt-1">
                        ${feature.description}
                    </p>

                </div>

            </div>

        </div>
      `;

    });

}
