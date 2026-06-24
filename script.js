async function getWeather() {

    const city = document.getElementById("city").value;

    const apiKey = "9a0f497d02847a22a4233ff0047873d5";

    const url =
    `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric`;

    try {

        const response = await fetch(url);

        console.log(response);

        if(!response.ok){
            throw new Error("City not found");
        }

        const data = await response.json();

        document.getElementById("weatherResult").innerHTML = `
            <h2>${data.name}</h2>
            <p>Temperature: ${data.main.temp} °C</p>
            <p>Humidity: ${data.main.humidity}%</p>
            <p>Weather: ${data.weather[0].description}</p>
        `;

    } catch(error){

        document.getElementById("weatherResult").innerHTML =
        `<p>${error.message}</p>`;

    }
}