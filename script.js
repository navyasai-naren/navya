document.addEventListener("DOMContentLoaded", function () {

    // ===== TRACK BUTTON =====
    const trackBtn = document.getElementById("trackBtn");
    if (trackBtn) {
        trackBtn.onclick = function () {
            window.location.href = "https://globe.adsbexchange.com/";
        };
    }

    // ===== JOIN BUTTON =====
    window.openJoinSite = function () {
        window.open("https://www.flightradar24.com/premium", "_blank");
    };

    // ===== SEARCH =====
    const input = document.getElementById("flightInput");
    const searchBtn = document.getElementById("searchBtn");

    const flights = {
        "AI202": { from: "Delhi", to: "Mumbai", status: "On Time", time: "10:30 AM" },
        "6E345": { from: "Hyderabad", to: "Bangalore", status: "Delayed", time: "1:15 PM" },
        "UK808": { from: "Chennai", to: "Delhi", status: "Departed", time: "6:45 AM" }
    };

    // ===== SEARCH FUNCTION =====
    function searchFlight() {
        const code = input.value.trim().toUpperCase();

        if (!code || !flights[code]) {
            alert("Flight not found ❌");
            return;
        }

        const f = flights[code];

        // store data
        localStorage.setItem("flightData", JSON.stringify({
            code: code,
            from: f.from,
            to: f.to,
            status: f.status,
            time: f.time
        }));

        // redirect to result page
        window.location.href = "result.html";
    }

    // CLICK
    if (searchBtn) {
        searchBtn.addEventListener("click", searchFlight);
    }

    // ENTER
    if (input) {
        input.addEventListener("keydown", function (e) {
            if (e.key === "Enter") {
                searchFlight();
            }
        });
    }

    // ===== AUTOCOMPLETE =====
    const suggestions = ["AI202", "6E345", "UK808"];

    const datalist = document.createElement("datalist");
    datalist.id = "flightList";

    suggestions.forEach(f => {
        const option = document.createElement("option");
        option.value = f;
        datalist.appendChild(option);
    });

    document.body.appendChild(datalist);

    input.setAttribute("list", "flightList");
});