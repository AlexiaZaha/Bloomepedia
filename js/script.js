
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
    },

    Daisy: {

        image: "images/daisy.jpg",

        description:
            "Daisies are cheerful, perennial flowering plants characterized by their white petals and yellow centers. They belong to the family Asteraceae and are native to Europe and Asia. Daisies are popular in gardens and floral arrangements for their simple beauty and symbolism of innocence and purity.",

        sunlight:
            "Daisies thrive in full sun, requiring at least 6 hours of direct sunlight daily. They can tolerate some light shade, but too much shade may result in fewer blooms and leggy growth.",
        
        water:
            "Daisies prefer well-drained soil and should be watered regularly to keep the soil consistently moist, especially during dry periods. However, they do not like waterlogged conditions, so good drainage is essential to prevent root rot.",

        uses:
            "Daisies are primarily used as ornamental plants in gardens and floral arrangements. They are also popular in herbal medicine for their anti-inflammatory and wound-healing properties. Additionally, daisy petals can be used in salads or as a garnish for their mild, slightly bitter flavor.", 

        warning:
            "Daisies are generally safe, but some people may experience allergic reactions to the pollen. Always handle with care and keep away from pets and children."
    },

    Orchid: {

        image: "images/orchid.jpg",

        description:
            "Orchids are a diverse and widespread family of flowering plants known for their intricate and often fragrant blooms. They belong to the family Orchidaceae and are found in almost every habitat, from tropical rainforests to arid deserts. Orchids are prized for their beauty and are popular in horticulture and floral arrangements.",
        
        sunlight:
            "Orchids prefer bright, indirect light. They thrive in locations that receive filtered sunlight or morning sun, but they should be protected from harsh afternoon sun, which can scorch their leaves.",

        water:
            "Orchids require well-drained soil and should be watered regularly to keep the soil consistently moist, especially during their growing season. However, they do not like waterlogged conditions, so good drainage is essential to prevent root rot.",

        uses:
            "Orchids are primarily used as ornamental plants in gardens and floral arrangements. They are also popular in traditional medicine for their purported healing properties, and some species are used in the production of vanilla flavoring.",
        warning:
            "While orchids are generally safe, some species can cause skin irritation or allergic reactions in sensitive individuals. Always handle with care and keep away from pets and children."
    },

    Lavender: {

        image: "images/lavender.jpg",

        description:
            "Lavender is a fragrant, perennial flowering plant belonging to the mint family, Lamiaceae. It is native to the Mediterranean region and is widely cultivated for its aromatic flowers and essential oils. Lavender is known for its calming scent and is often used in aromatherapy, cosmetics, and culinary applications.",

        sunlight:
            "Lavender thrives in full sun, requiring at least 6 hours of direct sunlight daily. It can tolerate some light shade, but too much shade may result in fewer blooms and leggy growth.", 

        water:
            "Lavender prefers well-drained soil and should be watered regularly to keep the soil consistently moist, especially during dry periods. However, it does not like waterlogged conditions, so good drainage is essential to prevent root rot.",

        uses: 
            "Lavender is widely used in aromatherapy for its calming and relaxing properties. It is also used in cosmetics, perfumes, and skincare products for its pleasant scent and potential skin benefits. Additionally, lavender can be used in culinary applications, such as flavoring desserts, teas, and savory dishes.",

        warning:
            "While lavender is generally safe, some people may experience allergic reactions to the plant or its essential oil. Ingesting large amounts of lavender can also cause nausea and vomiting. Always handle with care and keep away from pets and children."
    },

    Marigold: {

        image: "images/marigold.jpg",  

        description:
            "Marigolds are vibrant, annual flowering plants known for their bright orange and yellow blooms. They belong to the genus Tagetes and are native to the Americas. Marigolds are popular in gardens and floral arrangements for their cheerful appearance and symbolism of warmth and creativity.",

        sunlight:
            "Marigolds thrive in full sun, requiring at least 6 hours of direct sunlight daily. They can tolerate some light shade, but too much shade may result in fewer blooms and leggy growth.",

        water:
            "Marigolds prefer well-drained soil and should be watered regularly to keep the soil consistently moist, especially during dry periods. However, they do not like waterlogged conditions, so good drainage is essential to prevent root rot.",

        uses:
            "Marigolds are commonly used in gardens and floral arrangements for their vibrant colors and symbolic meaning. They are also used in traditional medicine for their purported healing properties.",
        warning:
            "While marigolds are generally safe, some people may experience allergic reactions to the plant. Always handle with care and keep away from pets and children."
    },
    
    Hydrangea: {

        image: "images/hydrangea.jpg",

        description:
            "Hydrangeas are large, showy perennial flowering plants known for their distinctive, globe-shaped flower clusters. They belong to the genus Hydrangea and are native to Asia and the Americas. Hydrangeas are popular in gardens and floral arrangements for their beauty and ability to change flower color based on soil pH.",

        sunlight:
            "Hydrangeas prefer partial shade to full sun, requiring at least 4-6 hours of direct sunlight daily. They can tolerate some light shade, but too much shade may result in fewer blooms and weak growth.",

        water:
            "Hydrangeas prefer well-drained soil and should be watered regularly to keep the soil consistently moist, especially during dry periods. However, they do not like waterlogged conditions, so good drainage is essential to prevent root rot.",

        uses:
            "Hydrangeas are commonly used in gardens and floral arrangements for their beauty and distinctive appearance. They are also used in traditional medicine for their purported healing properties.",
        warning:
            "While hydrangeas are generally safe, some people may experience allergic reactions to the plant. Always handle with care and keep away from pets and children."
    },

    Peony: {

        image: "images/peony.jpg",

        description:
            "Peonies are large, showy perennial flowering plants known for their lush, fragrant blooms. They belong to the genus Paeonia and are native to Asia, Europe, and Western North America. Peonies are popular in gardens and floral arrangements for their beauty and symbolism of romance and prosperity.",

        sunlight:
            "Peonies thrive in full sun, requiring at least 6 hours of direct sunlight daily. They can tolerate some light shade, but too much shade may result in fewer blooms and leggy growth.",

        water:
            "Peonies prefer well-drained soil and should be watered regularly to keep the soil consistently moist, especially during dry periods. However, they do not like waterlogged conditions, so good drainage is essential to prevent root rot.",

        uses:
            "Peonies are commonly used in gardens and floral arrangements for their beauty and symbolism of romance and prosperity.",
        warning:
            "While peonies are generally safe, some people may experience allergic reactions to the plant. Always handle with care and keep away from pets and children."
    },

    Iris: {

        image: "images/iris.jpg",

        description:
            "Irises are perennial flowering plants known for their striking, colorful blooms and sword-shaped leaves. They belong to the genus Iris and are native to temperate regions of the Northern Hemisphere. Irises are popular in gardens and floral arrangements for their beauty and symbolism of faith, hope, and wisdom.",
        
        sunlight:
            "Irises thrive in full sun, requiring at least 6 hours of direct sunlight daily. They can tolerate some light shade, but too much shade may result in fewer blooms and leggy growth.",
     
       water:
            "Irises prefer well-drained soil and should be watered regularly to keep the soil consistently moist, especially during dry periods. However, they do not like waterlogged conditions, so good drainage is essential to prevent root rot.",
        
        uses:
            "Irises are commonly used in gardens and floral arrangements for their beauty and symbolism of faith, hope, and wisdom.",
        
        warning:
            "While irises are generally safe, some people may experience allergic reactions to the plant. Always handle with care and keep away from pets and children."
    },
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

            themeToggle.innerHTML =
                  "☀️ Light Mode";

            localStorage.setItem(
                "darkMode",
                "enabled"
            );
        }
        else {

            themeToggle.innerHTML =
                  "🌙 Dark Mode";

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