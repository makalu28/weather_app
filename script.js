const apiKey = "71a5c2e37f72abd79d8b637ba50ca7f4"; 
const apiUrl = "https://api.openweathermap.org/data/2.5/weather?units=metric&q=";

const cityInput = document.getElementById("cityInput");
const searchBtn = document.getElementById("searchBtn");
const weatherBox = document.getElementById("weatherBox");
const errorDisplay = document.getElementById("error");

async function checkWeather(city) {
    try {
        const response = await fetch(apiUrl + city + `&appid=${apiKey}`);
        
        if (response.status == 404) {
            errorDisplay.style.display = "block";
            weatherBox.style.display = "none";
        } else {
            var data = await response.json();


            document.querySelector(".city").innerHTML = data.name;
            document.querySelector(".temp").innerHTML = Math.round(data.main.temp) + "°C";
            document.querySelector(".humidity").innerHTML = data.main.humidity + "%";
            document.querySelector(".wind").innerHTML = data.wind.speed + " km/h";

          
            weatherBox.style.display = "block";
            errorDisplay.style.display = "none";
            
            console.log(data); 
        }
    } catch (err) {
        console.error("Greška pri dohvaćanju podataka:", err);
    }
}

// Poziv funkcije na klik gumba
searchBtn.addEventListener("click", () => {
    if (cityInput.value.trim() !== "") {
        checkWeather(cityInput.value);
    }
});

// Omogući pritisak tipke "Enter" za pretragu
cityInput.addEventListener("keydown", (event) => {
    if (event.key === "Enter") {
        checkWeather(cityInput.value);
    }
});