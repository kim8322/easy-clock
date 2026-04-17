const hour = document.getElementById("hour");
const minute = document.getElementById("minute");
const second = document.getElementById("second");
const day = document.getElementById("day");

var monthName = [
    "January",
    "February",
    "March",
    "April",
    "May",
    "June",
    "July",
    "August",
    "September",
    "October",
    "November",
    "December"
]
    const dateText = document.getElementById("date-text");
    const yearText = document.getElementById("year-text");
    const clockBoxes = document.querySelectorAll(".clock");
    const alarmBtn = document.getElementById("alarm-btn");
    const alarmModal = document.getElementById("alarm-modal");
    const closeModal = document.getElementById("close-modal");
    const setAlarmConfirm = document.getElementById("set-alarm-confirm");
    const alarmH = document.getElementById("alarm-h");
    const alarmM = document.getElementById("alarm-m");
    const alarmDisplay = document.getElementById("alarm-display");
    const alarmVal = document.getElementById("alarm-val");
    const ringingPanel = document.getElementById("ringing-panel");
    const stopAlarmBtn = document.getElementById("stop-alarm");
    const alarmSound = document.getElementById("alarm-sound");
    const testSoundBtn = document.getElementById("test-sound");

    let lastHur = -1;
    let lastMin = -1;
    let lastSec = -1;
    let alarmTime = null; // Stores "HH:MM"

    // Alarm Modal Logic
    alarmBtn.addEventListener("click", () => {
        alarmModal.style.display = "flex";
    });

    closeModal.addEventListener("click", () => {
        alarmModal.style.display = "none";
        alarmSound.pause();
        alarmSound.currentTime = 0;
        testSoundBtn.innerText = "🔊 Test";
        isTesting = false;
    });

    setAlarmConfirm.addEventListener("click", () => {
        const h = alarmH.value.padStart(2, '0');
        const m = alarmM.value.padStart(2, '0');
        if (h >= 0 && h < 24 && m >= 0 && m < 60) {
            alarmTime = `${h}:${m}`;
            alarmVal.innerText = alarmTime;
            alarmDisplay.style.display = "block";
            alarmModal.style.display = "none";
            alarmBtn.innerText = "🔔 Change Alarm";
            alarmSound.pause(); // Stop test if running
            isTesting = false;
        } else {
            alert("Please enter valid time!");
        }
    });

    // Test Sound Logic
    let isTesting = false;
    testSoundBtn.addEventListener("click", () => {
        if (!isTesting) {
            alarmSound.play();
            testSoundBtn.innerText = "🔇 Stop Test";
            isTesting = true;
        } else {
            alarmSound.pause();
            alarmSound.currentTime = 0;
            testSoundBtn.innerText = "🔊 Test";
            isTesting = false;
        }
    });

    stopAlarmBtn.addEventListener("click", () => {
        alarmSound.pause();
        alarmSound.currentTime = 0;
        ringingPanel.style.display = "none";
        alarmTime = null;
        alarmDisplay.style.display = "none";
        alarmBtn.innerText = "🔔 Set Alarm";
    });

    function updateTime() {
        let today = new Date()
        let d = today.getDate()
        let m = today.getMonth()
        let y = today.getFullYear()
        let h = today.getHours()
        let min = today.getMinutes()
        let s = today.getSeconds()

        const currentHH = h.toString().padStart(2, '0');
        const currentMM = min.toString().padStart(2, '0');

        dateText.innerText = `${d} ${monthName[m]}`;
        yearText.innerText = y;
        
        hour.textContent = currentHH;
        minute.innerText = currentMM;
        second.innerText = s.toString().padStart(2, '0');

        // Check for alarm trigger
        if (alarmTime === `${currentHH}:${currentMM}` && s === 0) {
            triggerRinging();
        }

        // Trigger rotation only when values change
        if (h !== lastHur && lastHur !== -1) triggerRotation(clockBoxes[0]);
        if (min !== lastMin && lastMin !== -1) triggerRotation(clockBoxes[1]);
        if (s !== lastSec && lastSec !== -1) triggerRotation(clockBoxes[2]);

        lastHur = h;
        lastMin = min;
        lastSec = s;
    }

    function triggerRinging() {
        ringingPanel.style.display = "block";
        alarmSound.play();
    }

    function triggerRotation(element) {
        element.classList.remove("rotate-anim");
        void element.offsetWidth; // Trigger reflow
        element.classList.add("rotate-anim");
    }

    updateTime();
    setInterval(updateTime, 1000);



