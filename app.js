
const apiKey = "208b5e0097b94c99b3e184836252207";
const baseUrl = `http://api.weatherapi.com/v1/current.json?key=${apiKey}&q=India&aqi=no`;
const btn = document.getElementById("search-button");
const input = document.getElementById("search-bar");
const tempature = document.getElementById("actual-temp");
const conditon = document.getElementById("type-of-temp");
const humidity = document.getElementById("extra-info-c1-B-1");
const wind = document.getElementById("extra-info-c2-B-1");
const img = document.getElementById("main-image");
async function showWheather(city){
   let currUrl = `http://api.weatherapi.com/v1/current.json?key=${apiKey}&q=${city}&aqi=no`;
   let response = await fetch(currUrl);
   let ans = await response.json();
   let temp = ans.current.temp_c;
   let wheather_con = ans.current.condition.text;
   let humidity_data = ans.current.humidity;
   let wind_speed = ans.current.wind_kph;
   tempature.innerHTML = temp + "°c";
   conditon.innerHTML = wheather_con;
   humidity.innerHTML = humidity_data + "%";
   wind.innerHTML = wind_speed + "km/h";
   if(wheather_con === "Partly Cloudy"){
      img.src = "clouds.png";
   }
   else if(wheather_con === "Mist"){
      img.src = "mist.png";
   }
   else if(wheather_con === "Patchy rain nearby" || wheather_con === "Light rain shower" || wheather_con === "Moderate or heavy rain shower"){
      img.src = "rain.png";
   }
   else if(wheather_con === "Clear"){
      img.src = "clear.png";
   }
   else if(wheather_con === "Drizzle"){
      img.src = "drizzle.png";
   }

   console.log(ans);
}

btn.addEventListener("click",(evt) => {
    evt.preventDefault();
    showWheather(input.value);
})