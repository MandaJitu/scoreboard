let homeScore = 0;
let guestScore = 0;

function homeScore1Increment() {
    homeScore += 1;
    document.getElementById("home-score").textContent = homeScore;
}
function homeScore2Increment() {
    homeScore += 2;
    document.getElementById("home-score").textContent = homeScore;
}
function homeScore3Increment() {
    homeScore += 3;
    document.getElementById("home-score").textContent = homeScore;
}

function guestScore1Increment() {
    guestScore += 1;
    document.getElementById("guest-score").textContent = guestScore;
}
function guestScore2Increment() {
    guestScore += 2;
    document.getElementById("guest-score").textContent = guestScore;
}
function guestScore3Increment() {
    guestScore += 3;
    document.getElementById("guest-score").textContent = guestScore;
}


function resetScores() {
    homeScore = 0;
    guestScore = 0;
    document.getElementById("home-score").textContent = homeScore;
    document.getElementById("guest-score").textContent = guestScore;
}