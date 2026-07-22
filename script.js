
let input = document.querySelector(".input");
let feels = document.querySelector(".feels");
let pressure = document.querySelector(".pressure");
let country = document.querySelector(".country");
let search = document.querySelector(".search");
let icon = document.querySelector(".icon");
let city = document.querySelector(".city");
let temp = document.querySelector(".temp");
let humidity = document.querySelector(".humidity");
let wind = document.querySelector(".wind");
let apiKey = "b30e67be3115bcd0708fd676f3088350";
async function getWeather() {
    let cityName = input.value;
    localStorage.setItem("city",cityName);
    city.innerText = "Loading";
    temp.innerText = "";
    humidity.innerText = ""
    wind.innerText = "";
    feels.innerText = "";
    icon.src = "";
    
    let response = await fetch(`https://api.openweathermap.org/data/2.5/weather?q=${cityName}&appid=${apiKey}&units=metric`);

    let data = await response.json();
    console.log(data.weather[0].main);
    console.log(data.weather[0].description);
if(data.cod!= 200){
    city.innerText = "City Not Found";
    temp.innerText = "";
    humidity.innerText = "";
    wind.innerText = "";
    icon.src = "";
    feels.innerText = "";
    return;
}
    console.log(data);
    

    city.innerText = data.name;
pressure.innerText = "Pressure ;" +
data.main.pressure + "hPa";
country.innerText = "Country :" +
data.sys.country;
temp.innerText = "Temperature : " + data.main.temp + " °C";

humidity.innerText = "Humidity : " + data.main.humidity + " %";

wind.innerText = "Wind : " + data.wind.speed + " m/s";
feels.innerText = "Feels Like : " +
data.main.feels_like + "C";
let iconCode = data.weather[0].icon;
icon.src = `https://openweathermap.org/img/wn/${iconCode}@2x.png`;
let weather = data.weather[0].main;
console.log(weather);

if (weather === "Clouds") {
    document.body.style.backgroundColor = "#B0BEC5";
}
else if (weather === "Clear") {
    document.body.style.backgroundColor = "#87CEEB";
}
else if (weather === "Rain") {
    document.body.style.backgroundColor = "#546E7A";
}
else if (weather === "Snow") {
    document.body.style.backgroundColor = "#E1F5FE";
}
else if (weather === "Thunderstorm") {
    document.body.style.backgroundColor = "#37474F";
}
else {
    document.body.style.backgroundColor = "#FFFFFF";
}}

search.addEventListener("click", getWeather);
input.addEventListener("keypress",function(e){
if(e.key === "Enter"){
getWeather();
}
});
let lastCity = localStorage.getItem("city");
if(lastCity){
    input.value = lastCity;
    getWeather();
    document.body.stylebackgroundColor = "#FFFFFF";
    document.body.style.backgroundColor = "red";
}