const apiKey = "98065edd96e0f84985aa6bb14e76550f";

function getWeather() {
    const city = document.getElementById("city").value;

    if (city === "") {
        alert("Please enter city name");
        return;
    }

    const url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric`;

    fetch(url)
        .then(response => response.json())
        .then(data => {
            if (data.cod !== 200) {
                alert("City not found");
                return;
            }

            document.getElementById("cityName").innerText = data.name;
            document.getElementById("temp").innerText =
                "Temperature: " + data.main.temp + " °C";
            document.getElementById("humidity").innerText =
                "Humidity: " + data.main.humidity + " %";
            document.getElementById("wind").innerText =
                "Wind Speed: " + data.wind.speed + " m/s";
        })
        .catch(error => {
            alert("Something went wrong");
        });
}

