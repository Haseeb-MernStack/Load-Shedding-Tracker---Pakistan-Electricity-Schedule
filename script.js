const citySelect = document.getElementById("citySelect");
const checkBtn = document.getElementById("checkBtn");
const scheduleContainer = document.getElementById("scheduleContainer");

// Static schedule data (demo)
const loadSheddingData = {
    lahore: [
        { time: "06:00 - 09:00", stage: "morning" },
        { time: "13:00 - 16:00", stage: "afternoon" },
        { time: "19:00 - 22:00", stage: "evening" },
    ],
    karachi: [
        { time: "05:00 - 08:00", stage: "morning" },
        { time: "12:00 - 15:00", stage: "afternoon" },
        { time: "18:00 - 21:00", stage: "evening" },
    ],
    islamabad: [
        { time: "07:00 - 10:00", stage: "morning" },
        { time: "14:00 - 17:00", stage: "afternoon" },
        { time: "20:00 - 23:00", stage: "evening" },
    ]
};

// Function to show schedule
function showSchedule(city) {
    scheduleContainer.innerHTML = '';

    if (!city || !loadSheddingData[city]) {
        scheduleContainer.textContent = "Please select a valid city.";
        return;
    }

    loadSheddingData[city].forEach(slot => {
        const div = document.createElement("div");
        div.className = `schedule-item ${slot.stage}`;
        div.textContent = `${slot.stage.charAt(0).toUpperCase() + slot.stage.slice(1)}: ${slot.time}`;
        scheduleContainer.appendChild(div);
    });
}

// Check button click
checkBtn.addEventListener("click", () => {
    const city = citySelect.value;
    showSchedule(city);
    setAlarms(city);
});

// Optional: Alert users 10 mins before each load shedding
function setAlarms(city) {
    if (!city || !loadSheddingData[city]) return;

    loadSheddingData[city].forEach(slot => {
        const [start, end] = slot.time.split(" - ");
        const [startHour, startMin] = start.split(":").map(Number);

        const now = new Date();
        const alarmTime = new Date();
        alarmTime.setHours(startHour);
        alarmTime.setMinutes(startMin - 10); // 10 mins before

        const timeout = alarmTime.getTime() - now.getTime();
        if (timeout > 0) {
            setTimeout(() => {
                alert(`⚡ Load shedding in ${slot.stage} slot starting at ${start}`);
            }, timeout);
        }
    });
}
