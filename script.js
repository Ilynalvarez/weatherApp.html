

    try {
        const response = await fetch(url);
        const data = await response.json();

        if (data.cod === 200) {
            const result = `
            <div>
                <h2>${data.name}, ${data.sys.country}</h2>
                <p>Temperature: ${data.main.temp}°C</p>
                <p>Weather: ${data.weather[0].description}</p>
                <p>Humidity: ${data.main.humidity}%</p>
                <p>Wind Speed: ${data.wind.speed}m/s</p>
            </div>
            `;
            document.getElementById("weatherResult").innerHTML = result;
        } else {
            document.getElementById("weatherResult").innerHTML = '<p>City not found.</p>';         
        }
    } catch (error) {
        document.getElementById("weatherResult").innerHTML = '<p>Error fetching data.</p>';
    }
