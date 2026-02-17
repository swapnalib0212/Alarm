const currentTime = document.getElementById("currentTime");
const hourSelect = document.getElementById("hour")
const minuteSelect = document.getElementById("minute");
const setAlarmBtn = document.getElementById("setAlarm");
const stopAlarmBtn = document.getElementById("stopAlarm");
const status = document.getElementById("status");
const customMessage = document.getElementById("customMessage");
const ampmSelect = document.getElementById("ampm");


let alarmTime = null;
let alarmSound = new Audio("./Mainagar.mp3");
alarmSound.load();
let alarmPlayed = false;

for(let i = 1; i <= 12; i++) {
    let option = document.createElement("option");
    option.value = i < 10 ? "0" + i : i;
    option.textContent = i < 10 ? "0" + i : i;
    hourSelect.appendChild(option);
}

for(let i = 0; i < 60; i++) {
    let option = document.createElement("option");
    option.value = i < 10 ? "0" + i : i;
    option.textContent = i < 10 ? "0" + i : i;
    minuteSelect.appendChild(option);
}

function updateClock() {
    let now = new Date();
    let hours = now.getHours();
    let minutes = now.getMinutes();
    let seconds = now.getSeconds();

    let ampm = hours >= 12 ? "PM" : "AM";

    let realHours = hours % 12;
    realHours = realHours ? realHours : 12;

    currentTime.textContent =
    `${realHours.toString().padStart(2, '0')}:`+
    `${minutes.toString().padStart(2, '0')}:` +
    `${seconds.toString().padStart(2, '0')}  ${ampm}`;

     if(alarmTime === 
        `${realHours.toString().padStart(2, '0')}:` + `${minutes.toString().padStart(2, '0')} ${ampm}` && !alarmPlayed
    )
        {
        alarmSound.play();
        status.textContent = customMessage.value || "⏰ Time's Up!";
        alarmPlayed = true;
     }
}
setInterval(updateClock, 1000);

setAlarmBtn.addEventListener("click", () => {

  if (!hourSelect.value || !minuteSelect.value) {
    alert("Please select time properly");
    return;
  }
  alarmTime = `${hourSelect.value}:${minuteSelect.value} ${ampmSelect.value}`;
  alarmPlayed = false;
  status.textContent = `Alarm set for ${alarmTime}`;
});

stopAlarmBtn.addEventListener("click", () => {
    alarmSound.pause();
    alarmSound.currentTime = 0;
    status.textContent = "Alarm Stopped";
});