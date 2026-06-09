async function getWeather() {

    const city = document.getElementById("city").value;

    const apiKey = "618e57d4bf2de8902d7ba9f283bb98f8";

    const url =
    `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric`;

    try {

        const response = await fetch(url);

        const data = await response.json();

        console.log(data);

        if(data.cod != 200){
            alert("City not found");
            return;
        }

        // Update Temperature
        document.getElementById("temperature").innerHTML =
        Math.round(data.main.temp) + "°C";

        // Update City
        document.getElementById("city-name").innerHTML =
        data.name;

        // Update Weather Description
        const weatherStatus = data.weather[0].main;

        document.getElementById("description").innerHTML =
        weatherStatus;

        // Change Weather Icon
        const icon = document.getElementById("weather-icon");

        const weatherImages = {
            Clear: "../assets/icons/sunny.png",
            Snow: "../assets/icons/snowy.png",
            Rain: "../assets/icons/rainy.png",
            Clouds: "../assets/icons/cloudy.png",
            Thunderstorm: "../assets/icons/thunderstorm.png",
            Drizzle: "../assets/icons/drizzle.png",
            Mist: "../assets/icons/mist.png"
        };

        icon.src = weatherImages[weatherStatus] || "default.png";

        // =========================
        // COUNTRY BACKGROUND IMAGES
        // =========================

        const country = data.sys.country;

        const backgrounds = {

            IN: "../assets/images/imageindia.jpg",

            JP: "../assets/images/imagejapan.jpg",

            CN: "../assets/images/imagechina.jpg",

            AU: "../assets/images/imageaustralia.jpg",

            US: "../assets/images/imageusa.jpg",

            CA: "../assets/images/imagecanada.jpg",

            FR: "../assets/images/imagefrance.jpg",

            DE: "../assets/images/imagegermany.jpg",

            RU: "../assets/images/imagerussia.jpg",

            BR: "../assets/images/imagebrazil.jpg",

            GB: "../assets/images/imageuk.jpg",

            KR: "../assets/images/imagekorea.jpg",

            IT: "../assets/images/imageitaly.jpg",

            ES: "../assets/images/imagespain.jpg",

            MX: "../assets/images/imagemexico.jpg"
        };

        document.body.style.backgroundImage =
        `url('${backgrounds[country] || "images/default.jpg"}')`;

        
    } catch(error){

        console.log(error);

        alert(error);
    }
}