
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


function openFlower(flowerName) {


    localStorage.setItem(
        "selectedFlower",
        flowerName
    );


    let flowerClicks =
        JSON.parse(localStorage.getItem("flowerClicks"))
        || {};


    if (!flowerClicks[flowerName]) {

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
            "While rose petals are generally safe, the thorns can cause skin irritation or injury. Additionally, some people may be allergic to rose pollen, which can lead to respiratory issues. Always handle with care and keep away from pets and children. Even though roses aren't classified as toxic, ingesting parts of the plant can still lead to unwanted health effects.",
        symbolism:
            "Roses have long been symbols of love, beauty, and passion. Different colors of roses carry various meanings: red for love and romance, white for purity and innocence, yellow for friendship and joy, pink for admiration and gratitude, and orange for enthusiasm and desire."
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
            "While the petals are generally safe, tulip bulbs can be toxic and may cause severe stomach distress if eaten. Tulips contain toxic compounds called tulipalin A and B, which can cause skin irritation and gastrointestinal distress if ingested. Always handle with care and keep away from pets and children.",
        symbolism:
            "Tulips symbolize perfect love and are often associated with deep emotions. Red tulips represent true love, while yellow tulips can signify cheerful thoughts and sunshine. Purple tulips are linked to royalty and elegance, and white tulips can symbolize forgiveness or purity."    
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
            "Sunflowers are generally safe, but the seeds can be toxic if consumed in large quantities. Always handle with care and keep away from pets and children.",
        symbolism:
            "Sunflowers symbolize adoration, loyalty, and longevity. Their bright yellow petals and sun-like appearance make them a symbol of happiness and positivity. In some cultures, sunflowers are also associated with spiritual faith and worship."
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
            "While lilies are beautiful, they can be toxic, especially to pets. Ingesting any part of the plant can cause severe kidney failure in cats, and symptoms in humans may include nausea, vomiting, and abdominal pain. Always handle with care and keep away from pets and children.",
        symbolism:
            "Lilies symbolize purity, renewal, and transience. They are often associated with funerals and the afterlife in Western cultures, while in Eastern cultures, they can represent good fortune and prosperity. White lilies are particularly linked to purity and virtue, while other colors can carry different meanings."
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
            "Daisies are generally safe, but some people may experience allergic reactions to the pollen. Always handle with care and keep away from pets and children.",
        symbolism:
            "Daisies symbolize innocence and purity. They are often associated with new beginnings and the arrival of spring."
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
            "While orchids are generally safe, some species can cause skin irritation or allergic reactions in sensitive individuals. Always handle with care and keep away from pets and children.",
        symbolism:
            "Orchids symbolize love, beauty, and strength. They are often associated with luxury and refinement due to their exotic appearance and rarity."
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
            "While lavender is generally safe, some people may experience allergic reactions to the plant or its essential oil. Ingesting large amounts of lavender can also cause nausea and vomiting. Always handle with care and keep away from pets and children.",
        symbolism:
            "Lavender symbolizes tranquility, serenity, and peace. It is often associated with relaxation and is used in aromatherapy to promote a sense of calm and well-being."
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
            "While marigolds are generally safe, some people may experience allergic reactions to the plant. Always handle with care and keep away from pets and children.",
        symbolism:
            "Marigolds symbolize passion, creativity, and the joy of life. They are often associated with celebrations and are used in various cultural traditions."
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
            "While hydrangeas are generally safe, some people may experience allergic reactions to the plant. Always handle with care and keep away from pets and children.",
        symbolism:
            "Hydrangeas symbolize gratitude, understanding, and heartfelt emotions. They are often associated with appreciation and are used in various cultural traditions."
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
            "While peonies are generally safe, some people may experience allergic reactions to the plant. Always handle with care and keep away from pets and children.",
        symbolism:
            "Peonies symbolize romance, prosperity, and good fortune. They are often associated with love and are used in various cultural traditions."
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
            "While irises are generally safe, some people may experience allergic reactions to the plant. Always handle with care and keep away from pets and children.",
        symbolism:
            "Irises symbolize faith, hope, and wisdom. They are often associated with spiritual growth and are used in various cultural traditions."
    },

    "Forget-me-not": {

        image: "images/forget_me_not.jpg",

        description:
            "Forget-me-nots are small, delicate flowers known for their blue petals and yellow centers. They belong to the genus Myosotis and are native to Europe and Asia. Forget-me-nots are popular in gardens and floral arrangements for their symbolism of true love and remembrance.",

        sunlight:
            "Forget-me-nots thrive in full sun to partial shade, requiring at least 4 hours of direct sunlight daily. They can tolerate some light shade, but too much shade may result in fewer blooms and leggy growth.",

        water:
            "Forget-me-nots prefer well-drained soil and should be watered regularly to keep the soil consistently moist, especially during dry periods. However, they do not like waterlogged conditions, so good drainage is essential to prevent root rot.",

        uses:
            "Forget-me-nots are commonly used in gardens and floral arrangements for their beauty and symbolism of true love and remembrance.",

        warning:
            "While forget-me-nots are generally safe, some people may experience allergic reactions to the plant. Always handle with care and keep away from pets and children.",
        symbolism:
            "Forget-me-nots symbolize true love, remembrance, and faithfulness. They are often associated with loyalty and are used in various cultural traditions."
    },

    Wisteria: {

        image: "images/wisteria.jpg",
        description:
            "Wisteria is a genus of flowering plants known for their cascading clusters of fragrant, pea-like flowers. They belong to the family Fabaceae and are native to China, Japan, and the United States. Wisteria is popular in gardens and floral arrangements for its beauty and symbolism of love and longevity.",
        sunlight: 
            "Wisteria thrives in full sun, requiring at least 6 hours of direct sunlight daily. They can tolerate some light shade, but too much shade may result in fewer blooms and leggy growth.",
        water:
            "Wisteria prefers well-drained soil and should be watered regularly to keep the soil consistently moist, especially during dry periods. However, they do not like waterlogged conditions, so good drainage is essential to prevent root rot.",  
        uses:
            "Wisteria is commonly used in gardens and floral arrangements for its beauty and symbolism of love and longevity. It is also used in traditional medicine for its purported healing properties.",
        warning:
            "While wisteria is generally safe, some people may experience allergic reactions to the plant. Always handle with care and keep away from pets and children.",
        symbolism:
            "Wisteria symbolizes love, longevity, and immortality. It is often associated with romance and is used in various cultural traditions."
    },

    Begonia: {

        image: "images/begonia.jpg",
        description:
            "Begonias are a diverse group of flowering plants known for their colorful blooms and attractive foliage. They belong to the genus Begonia and are native to tropical and subtropical regions around the world. Begonias are popular in gardens and floral arrangements for their beauty and symbolism of individuality and uniqueness.",
        sunlight:
            "Begonias thrive in bright, indirect light. They can tolerate some direct sunlight, especially in the morning or late afternoon, but they should be protected from harsh midday sun, which can scorch their leaves.",
        water:
            "Begonias prefer well-drained soil and should be watered regularly to keep the soil consistently moist, especially during their growing season. However, they do not like waterlogged conditions, so good drainage is essential to prevent root rot.",
        uses:
            "Begonias are commonly used in gardens and floral arrangements for their beauty and symbolism of individuality and uniqueness. They are also used in traditional medicine for their purported healing properties.",
        warning:
            "While begonias are generally safe, some people may experience allergic reactions to the plant. Always handle with care and keep away from pets and children.",
        symbolism:
            "Begonias symbolize individuality, uniqueness, and creativity. They are often associated with self-expression and are used in various cultural traditions."
    },

    Zinnia: {
        image: "images/zinnia.jpg",
        description:
            "Zinnias are vibrant, annual flowering plants known for their bright, daisy-like blooms and long-lasting flowers. They belong to the genus Zinnia and are native to Mexico and the southwestern United States. Zinnias are popular in gardens and floral arrangements for their beauty and symbolism of endurance and lasting affection.",
        sunlight:
            "Zinnias thrive in full sun, requiring at least 6 hours of direct sunlight daily. They can tolerate some light shade, but too much shade may result in fewer blooms and leggy growth.",
        water:
            "Zinnias prefer well-drained soil and should be watered regularly to keep the soil consistently moist, especially during dry periods. However, they do not like waterlogged conditions, so good drainage is essential to prevent root rot.",
        uses:
            "Zinnias are commonly used in gardens and floral arrangements for their beauty and symbolism of endurance and lasting affection. They are also used in traditional medicine for their purported healing properties.",
        warning:
            "While zinnias are generally safe, some people may experience allergic reactions to the plant. Always handle with care and keep away from pets and children.",
        symbolism:
            "Zinnias symbolize endurance, lasting affection, and remembrance. They are often associated with friendship and are used in various cultural traditions."
    },

    Camellia: {
        image: "images/camellia.jpg",
        description:
            "Camellias are evergreen shrubs known for their glossy leaves and large, showy flowers. They belong to the genus Camellia and are native to eastern and southern Asia. Camellias are popular in gardens and floral arrangements for their beauty and symbolism of admiration and perfection.",
        sunlight:
            "Camellias prefer partial shade to full sun, requiring at least 4-6 hours of direct sunlight daily. They can tolerate some light shade, but too much shade may result in fewer blooms and weak growth.",
        water:
            "Camellias prefer well-drained soil and should be watered regularly to keep the soil consistently moist, especially during dry periods. However, they do not like waterlogged conditions, so good drainage is essential to prevent root rot.",
        uses:
            "Camellias are commonly used in gardens and floral arrangements for their beauty and symbolism of admiration and perfection. They are also used in traditional medicine for their purported healing properties.",
        warning:
            "While camellias are generally safe, some people may experience allergic reactions to the plant. Always handle with care and keep away from pets and children.",
        symbolism:
            "Camellias symbolize admiration, perfection, and excellence. They are often associated with love and are used in various cultural traditions."
    },

    Chrysanthemum: {
        image: "images/chrysanthemum.jpg",
        description:
            "Chrysanthemums, often called mums, are a diverse group of flowering plants known for their vibrant blooms and long-lasting flowers. They belong to the genus Chrysanthemum and are native to Asia and northeastern Europe. Chrysanthemums are popular in gardens and floral arrangements for their beauty and symbolism of optimism and joy.",
        sunlight:
            "Chrysanthemums thrive in full sun, requiring at least 6 hours of direct sunlight daily. They can tolerate some light shade, but too much shade may result in fewer blooms and leggy growth.",
        water:
            "Chrysanthemums prefer well-drained soil and should be watered regularly to keep the soil consistently moist, especially during dry periods. However, they do not like waterlogged conditions, so good drainage is essential to prevent root rot.",
        uses:   
            "Chrysanthemums are commonly used in gardens and floral arrangements for their beauty and symbolism of optimism and joy. They are also used in traditional medicine for their purported healing properties.",
        warning:
            "While chrysanthemums are generally safe, some people may experience allergic reactions to the plant. Always handle with care and keep away from pets and children.",
        symbolism:
            "Chrysanthemums symbolize optimism, joy, and longevity. They are often associated with happiness and are used in various cultural traditions."
    },

    Geranium: {
        image: "images/geranium.jpg",
        description:
            "Geraniums are a diverse group of flowering plants known for their colorful blooms and attractive foliage. They belong to the genus Geranium and are native to temperate regions around the world. Geraniums are popular in gardens and floral arrangements for their beauty and symbolism of friendship and happiness.",
        sunlight:
            "Geraniums thrive in full sun, requiring at least 6 hours of direct sunlight daily. They can tolerate some light shade, but too much shade may result in fewer blooms and leggy growth.",
        water:
            "Geraniums prefer well-drained soil and should be watered regularly to keep the soil consistently moist, especially during dry periods. However, they do not like waterlogged conditions, so good drainage is essential to prevent root rot.",
        uses:
            "Geraniums are commonly used in gardens and floral arrangements for their beauty and symbolism of friendship and happiness. They are also used in traditional medicine for their purported healing properties.",
        warning:
            "While geraniums are generally safe, some people may experience allergic reactions to the plant. Always handle with care and keep away from pets and children.",
        symbolism:
            "Geraniums symbolize friendship, happiness, and positive emotions. They are often associated with good health and are used in various cultural traditions."
    },

    Carnation: {
        image: "images/carnation.jpg",
        description:
            "Carnations are popular flowering plants known for their ruffled petals and wide range of colors. They belong to the genus Dianthus and are native to the Mediterranean region. Carnations are widely cultivated for their beauty and symbolism of love, fascination, and distinction.",
        sunlight:
            "Carnations thrive in full sun, requiring at least 6 hours of direct sunlight daily. They can tolerate some light shade, but too much shade may result in fewer blooms and leggy growth.",
        water:
            "Carnations prefer well-drained soil and should be watered regularly to keep the soil consistently moist, especially during dry periods. However, they do not like waterlogged conditions, so good drainage is essential to prevent root rot.",
        uses:
            "Carnations are commonly used in gardens and floral arrangements for their beauty and symbolism of love, fascination, and distinction. They are also used in traditional medicine for their purported healing properties.",
        warning:
            "While carnations are generally safe, some people may experience allergic reactions to the plant. Always handle with care and keep away from pets and children.",
        symbolism:
            "Carnations symbolize love, fascination, and distinction. Different colors of carnations carry various meanings: red for love and admiration, white for purity and good luck, pink for gratitude and affection, and yellow for friendship and joy."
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

        document.getElementById("flowerSymbolism").textContent =
            flower.symbolism;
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

        document.documentElement.classList.add("dark-mode");
    }

    themeToggle.addEventListener("click", function () {

        document.documentElement.classList.toggle("dark-mode");

        if (document.documentElement.classList.contains("dark-mode")) {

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



function rearrangeFlowers() {

    const flowerContainer =
        document.getElementById("flowerContainer");



    if (!flowerContainer) return;


    let cards =
        Array.from(
            flowerContainer.querySelectorAll(".flower-card")
        );



    let flowerClicks =
        JSON.parse(localStorage.getItem("flowerClicks"))
        || {};


    cards.sort(function (a, b) {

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



    cards.forEach(function (card) {

        flowerContainer.appendChild(card);
    });

}


rearrangeFlowers();