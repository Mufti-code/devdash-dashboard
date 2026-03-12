async function loadWeather(){

const weatherDiv = document.getElementById("weather")

if(!navigator.geolocation){

weatherDiv.innerHTML = "Location not supported"

return

}

navigator.geolocation.getCurrentPosition(async position => {

const lat = position.coords.latitude
const lon = position.coords.longitude


// ambil nama kota
const geoRes = await fetch(
`https://geocoding-api.open-meteo.com/v1/reverse?latitude=${lat}&longitude=${lon}`
)

const geoData = await geoRes.json()

let city = "Unknown location"

if(geoData.results){
city = geoData.results[0].name
}


// ambil data cuaca
const res = await fetch(
`https://api.open-meteo.com/v1/forecast?latitude=${lat}&longitude=${lon}&daily=weathercode,temperature_2m_max,temperature_2m_min&current_weather=true&timezone=auto`
)

const data = await res.json()

const current = data.current_weather
const daily = data.daily


// icon cuaca
let icon = "☀️"

if(current.weathercode >= 3) icon = "☁️"
if(current.weathercode >= 61) icon = "🌧️"
if(current.weathercode >= 71) icon = "❄️"


weatherDiv.innerHTML = `

<div style="font-size:40px">
${icon}
</div>

<div style="font-size:26px;font-weight:600">
${current.temperature} °C
</div>

<div>
📍 ${city}
</div>

`


// grafik suhu
const ctx = document.getElementById("weatherChart")

new Chart(ctx,{

type:"line",

data:{

labels: daily.time.slice(0,5),

datasets:[

{
label:"Max Temp",
data: daily.temperature_2m_max.slice(0,5),
borderWidth:2
},

{
label:"Min Temp",
data: daily.temperature_2m_min.slice(0,5),
borderWidth:2
}

]

},

options:{
responsive:true
}

})

})

}

loadWeather()