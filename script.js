// const { data } = require("react-router-dom");

const search = document.getElementById("searchBtn");
const cityName = document.getElementById("cityInput")
const weatherTemp = document.getElementById("weather")

const API_KEY = '02c4268cf59acdea896a6883cc6d0e8d';

search.addEventListener("click", function() {
   handelSearch();
});

function handelSearch() {
    let city = cityName.value.trim();
    
    if (city === "") {
        console.log("Enter a city name");
    } else {
       fetchWeather(city)
    }
}



function fetchWeather(city) {
    const url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${API_KEY}`;

fetch(url)
  .then(res => res.json())
  .then(data => {
    let temp = data.main.temp - 273.1;
    temp.toFixed(1)
    weather.innerText =
    "city:" +  data.name + "\n " +
     "Temp:" + temp
     "Weather:" + data.weather[0].description;
  });
}
//   What confused me 
// Bhai akhir city dekhaya temp dekhaya lakin weather kuy nhi dekh rha hai usma kay dikkat hai


// What i understand: 
// ek simple data function pass karna sai sab kuch dekha sakta hai. 

// What i struggle with:
// Bhai akhir ya weather wala kaam kuy nhi kar rha hai or tho ott ya temp fix
// Pahala bar dekha hu uspar sai let Temp = data.main..temp - 273.1 kay hai 
// Or yaa tofixed mai 1 kuy likha hai and weather mai [0] 
// iska kay matlab hai 


