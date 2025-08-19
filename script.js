let name = prompt("Lütfen adınızı giriniz..");
let greeting = document.querySelector("#myName");
greeting.innerHTML = name;

function fullTime() {

  let time = document.getElementById("myClock");
  let dt = new Date();
  let dayName = dt.getDay();
  let clock = dt.toLocaleTimeString(typeof Object);
  let days = dt.toLocaleDateString("tr-Tr", { weekday: "long" });

  time.innerHTML = clock + ' ' + days;
}

setInterval(fullTime, 1000)
