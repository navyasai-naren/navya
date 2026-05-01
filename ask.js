function askAI() {
    const question = document.getElementById("question").value;
    const answerBox = document.getElementById("answer");

    answerBox.innerHTML = "Thinking...";

    setTimeout(() => {
        if (question.toLowerCase().includes("flight")) {
            answerBox.innerHTML = "Flights are tracked using radar and satellite systems ✈";
        } else if (question.toLowerCase().includes("airport")) {
            answerBox.innerHTML = "Airports manage takeoff, landing, and passenger services.";
        } else {
            answerBox.innerHTML = "AeroSmart AI: I’m still learning, but that’s an interesting question!";
        }
    }, 1000);
}