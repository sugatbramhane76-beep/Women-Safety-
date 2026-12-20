/* =========================================
   SILENT SOS COUNTDOWN
========================================= */

function startSOS() {

    if (countdownTimer) return;

    if (contacts.length === 0) {
        alert("Please add at least one emergency contact.");
        return;
    }

    // Ensure countdown is always silent
    stopAlarm();

    countdownValue = 5;

    document.getElementById("countdown").classList.add("show");

    document.getElementById("countdownNumber").innerText =
        countdownValue;

    document.getElementById("systemStatus").innerText =
        "🟠 Silent SOS Countdown";

    // Request GPS without playing any sound
    getLocation();

    countdownTimer = setInterval(function() {

        countdownValue--;

        document.getElementById("countdownNumber").innerText =
            countdownValue;

        if (countdownValue <= 0) {

            clearInterval(countdownTimer);
            countdownTimer = null;

            activateSOS();
        }

    }, 1000);
}
/* =========================================
   SOS ACTIVATION
========================================= */

function activateSOS() {

    document.getElementById("countdown").classList.remove("show");

    document.getElementById("sosButton").classList.add("active");

    document.getElementById("alertBox").classList.add("show");

    document.getElementById("systemStatus").innerText =
        "🔴 EMERGENCY ACTIVE";

    document.getElementById("alertMessage").innerText =
        "SOS ACTIVATED! Preparing emergency alerts.";

    // Alarm starts ONLY after countdown finishes
    startAlarm();

    notifyEmergency();

    requestLatestLocationForSOS();
}
/* =========================================
   ALWAYS SILENT SOS COUNTDOWN
========================================= */

function startSOS() {

    if (countdownTimer) {
        return;
    }

    if (contacts.length === 0) {
        alert("Please add at least one emergency contact.");
        return;
    }

    // Countdown always starts silently
    countdownValue = 5;

    const countdown = document.getElementById("countdown");

    countdown.classList.add("show");

    document.getElementById("countdownNumber").innerText =
        countdownValue;

    document.getElementById("systemStatus").innerText =
        "🟠 SOS Countdown";

    // No audio, beep, vibration or notification here.

    // Get GPS silently in the background
    getLocation();

    countdownTimer = setInterval(function () {

        countdownValue--;

        document.getElementById("countdownNumber").innerText =
            countdownValue;

        if (countdownValue <= 0) {

            clearInterval(countdownTimer);
            countdownTimer = null;

            activateSOS();
        }

    }, 1000);
}
function cancelSOS() {

    if (countdownTimer) {
        clearInterval(countdownTimer);
        countdownTimer = null;
    }

    document.getElementById("countdown").classList.remove("show");

    document.getElementById("sosButton").classList.remove("active");

    document.getElementById("alertBox").classList.remove("show");

    document.getElementById("systemStatus").innerText =
        "🟢 System Ready";

    document.getElementById("smsStatus").innerText =
        "SOS cancelled.";

    stopAlarm();
}
