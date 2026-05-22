
const searchInput = document.getElementById("searchInput");

if (searchInput) {

    searchInput.addEventListener("keyup", function () {

        let filter = searchInput.value.toLowerCase();

        let cards = document.querySelectorAll(".flower-card");

        cards.forEach(function (card) {

            let title = card.querySelector("h3").textContent.toLowerCase();

            if (title.includes(filter)) {
                card.style.display = "block";
            }
            else {
                card.style.display = "none";
            }

        });

    });

}


const contactForm = document.getElementById("contactForm");

if (contactForm) {

    contactForm.addEventListener("submit", function (event) {

        event.preventDefault();


        let name = document.getElementById("name").value.trim();

        let email = document.getElementById("email").value.trim();

        let message = document.getElementById("message").value.trim();

        let formMessage = document.getElementById("formMessage");


        if (name.length < 3) {

            formMessage.textContent =
                "Name must contain at least 3 characters.";

            formMessage.style.color = "red";

            return;
        }


        if (!email.includes("@")) {

            formMessage.textContent =
                "Please enter a valid email address.";

            formMessage.style.color = "red";

            return;
        }


        if (message.length < 10) {

            formMessage.textContent =
                "Message must contain at least 10 characters.";

            formMessage.style.color = "red";

            return;
        }



        const suggestion = {

            name: name,

            email: email,

            message: message
        };

        let suggestions =
            JSON.parse(localStorage.getItem("suggestions"))
            || [];



        suggestions.push(suggestion);


        localStorage.setItem(
            "suggestions",
            JSON.stringify(suggestions)
        );


        formMessage.textContent =
            "Suggestion sent successfully 🌸";

        formMessage.style.color = "green";


        contactForm.reset();

        loadSuggestions();

    });

}


function openFlower(flowerName){

    // Save Selected Flower

    localStorage.setItem(
        "selectedFlower",
        flowerName
    );


    let flowerClicks =
        JSON.parse(localStorage.getItem("flowerClicks"))
        || {};


    if(!flowerClicks[flowerName]){

        flowerClicks[flowerName] = 0;
    }


    flowerClicks[flowerName]++;


    localStorage.setItem(
        "flowerClicks",
        JSON.stringify(flowerClicks)
    );

  
    window.location.href = "details.html";
}



const flowers = {

    Rose: {

        image: "images/rose.jpg",

        description:
            "Roses are woody, perennial flowering plants belonging to the family Rosaceae. Famous for their exquisite fragrance and showy blooms, they are traditionally defined by their thorny stems, pinnately compound leaves, and fleshy, fruit-like structures called rose hips.",

        sunlight:
            "Roses thrive in locations that receive ample sunlight! Needs at least 6 hours of sunlight daily.",
        water:
            "Roses thrive in locations that receive ample sunlight and have well-drained, fertile soil. They respond well to regular feeding and mulching, but generally dislike waterlogged or deeply shaded environments.Water regularly during warm weather.",

        uses:
            "Beyond their primary use as ornamental garden plants and cut flowers, roses are utilized in perfumery for their essential oils, and rose hips are frequently used for teas and jams due to their high vitamin C content.",
       
        warning:
            "While rose petals are generally safe, the thorns can cause skin irritation or injury. Additionally, some people may be allergic to rose pollen, which can lead to respiratory issues. Always handle with care and keep away from pets and children. Even though roses aren't classified as toxic, ingesting parts of the plant can still lead to unwanted health effects."
        },

    Tulip: {

        image: "images/tulip.jpg",

        description:
            "Tulips are spring-blooming perennial bulbs native to Central Asia, prized for their large, cup-shaped flowers and broad, strap-like leaves. Available in almost every color except true blue, they thrive in sunny, well-drained soils and have symbolized spring, rebirth, and deep affection for centuries.",

        sunlight:
            "Tulips thrive in full sun, requiring at least 6 hours of direct sunlight every day. While they can tolerate partial shade or half-day sun, full sun ensures the strongest stems, largest flowers, and most vibrant colors.",

        water:
            "Tulips prefer to be kept evenly moist but not waterlogged. Overwatering is the easiest way to cause bulb rot.",

        uses:
            "Tulips are primarily used as ornamental flowers for gardens and floral arrangements. Beyond aesthetics, their sweet petals are edible and used in salads or as bite-sized cups for dips. Historically, they also served as a staple for folk medicine and emergency wartime food.",

        warning:
            "While the petals are generally safe, tulip bulbs can be toxic and may cause severe stomach distress if eaten. Tulips contain toxic compounds called tulipalin A and B, which can cause skin irritation and gastrointestinal distress if ingested. Always handle with care and keep away from pets and children."
    },

    Sunflower: {

        image: "images/sunflower.jpg",

        description:
            "Sunflowers are tall, annual plants known for their large, bright yellow flower heads that follow the sun's movement across the sky. They are native to North America and are widely cultivated for their seeds, oil, and ornamental value.",

        sunlight:
            "Sunflowers thrive in full sun, requiring at least 6 hours of direct sunlight every day. They are heliotropic, meaning they can track the sun's movement across the sky, which helps them maximize photosynthesis and growth.",

        water:
            "Sunflowers prefer well-drained soil and should be watered deeply but infrequently. They are drought-tolerant once established, but regular watering during dry periods will promote healthy growth and abundant flowering.",

        uses:
            "Sunflowers are widely cultivated for their seeds, which are used for snacks and oil production. The seeds are rich in nutrients and can be eaten raw, roasted, or used in baking. Sunflower oil is a popular cooking oil known for its light flavor and high smoke point. Additionally, sunflowers are often grown as ornamental plants in gardens and floral arrangements.",

        warning:
            "Sunflowers are generally safe, but the seeds can be toxic if consumed in large quantities. Always handle with care and keep away from pets and children."
    },

    Lily: {

        image: "images/lily.jpg",

        description:
            "Lilies are a diverse group of flowering plants known for their large, fragrant blooms and striking colors. They belong to the genus Lilium and are native to the temperate regions of the Northern Hemisphere. Lilies are popular in gardens and floral arrangements due to their beauty and symbolism.",

        sunlight:
            "Lilies prefer full sun to partial shade. They thrive in locations that receive at least 6 hours of direct sunlight daily, but they can tolerate some afternoon shade, especially in hotter climates.",

        water:
            "Lilies require well-drained soil and should be watered regularly to keep the soil consistently moist, especially during their growing season. However, they do not like waterlogged conditions, so good drainage is essential to prevent bulb rot.",

        uses:
            "Lilies are primarily used as ornamental plants in gardens and floral arrangements. They are also popular in religious and cultural ceremonies due to their symbolic meanings of purity, renewal, and transience. Some species of lilies have been used in traditional medicine for their purported healing properties.",

        warning:
            "While lilies are beautiful, they can be toxic, especially to pets. Ingesting any part of the plant can cause severe kidney failure in cats, and symptoms in humans may include nausea, vomiting, and abdominal pain. Always handle with care and keep away from pets and children."
    }

};


const flowerName = document.getElementById("flowerName");

if (flowerName) {

    const selectedFlower =
        localStorage.getItem("selectedFlower");

    const flower = flowers[selectedFlower];

    if (flower) {

        document.getElementById("flowerImage").src =
            flower.image;

        document.getElementById("flowerName").textContent =
            selectedFlower;

        document.getElementById("flowerDescription").textContent =
            flower.description;

        document.getElementById("flowerSunlight").textContent =
            flower.sunlight;

        document.getElementById("flowerWater").textContent =
            flower.water;

        document.getElementById("flowerUses").textContent =
            flower.uses;

        document.getElementById("flowerWarning").textContent =
            flower.warning;
    }

}


function goBack() {

    window.location.href = "flowers.html";
}



function loadSuggestions() {

    const suggestionsList =
        document.getElementById("suggestionsList");


    if (!suggestionsList) return;

    suggestionsList.innerHTML = "";


    let suggestions =
        JSON.parse(localStorage.getItem("suggestions"))
        || [];


    suggestions.forEach(function (suggestion) {

        suggestionsList.innerHTML += `

            <div class="suggestion-card">

                <h4>${suggestion.name}</h4>

                <p>${suggestion.message}</p>

            </div>

        `;
    });

}


loadSuggestions();





const themeToggle =
    document.getElementById("themeToggle");

if (themeToggle) {


    let darkMode =
        localStorage.getItem("darkMode");

    if (darkMode === "enabled") {

        document.body.classList.add("dark-mode");
    }

    themeToggle.addEventListener("click", function () {

        document.body.classList.toggle("dark-mode");

        if (document.body.classList.contains("dark-mode")) {

            themeToggle.textContent = "☀️ Light Mode";

            localStorage.setItem(
                "darkMode",
                "enabled"
            );
        }
        else {

            themeToggle.textContent = "🌙 Dark Mode";

            localStorage.setItem(
                "darkMode",
                "disabled"
            );
        }

    });



}



// Rearrange Flowers by Popularity

function rearrangeFlowers(){

    const flowerContainer =
        document.getElementById("flowerContainer");



    if(!flowerContainer) return;


    let cards =
        Array.from(
            flowerContainer.querySelectorAll(".flower-card")
        );

  

    let flowerClicks =
        JSON.parse(localStorage.getItem("flowerClicks"))
        || {};

    
    cards.sort(function(a, b){

        let flowerA =
            a.dataset.flower;

        let flowerB =
            b.dataset.flower;

        let clicksA =
            flowerClicks[flowerA] || 0;

        let clicksB =
            flowerClicks[flowerB] || 0;

        return clicksB - clicksA;
    });



    cards.forEach(function(card){

        flowerContainer.appendChild(card);
    });

}


rearrangeFlowers();