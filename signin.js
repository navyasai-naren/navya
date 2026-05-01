document.getElementById("signupForm").addEventListener("submit", async function(e) {
    e.preventDefault();

    const name = document.getElementById("name").value;
    const email = document.getElementById("email").value;
    const phone = document.getElementById("phone").value;

    const res = await fetch("http://localhost:5000/send", {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify({ name, email, phone })
    });

    const data = await res.json();

    if (data.success) {
        document.getElementById("msg").innerText = "Submitted Successfully ✅";

        setTimeout(() => {
            window.location.href = "index.html"; // go back
        }, 2000);
    } else {
        document.getElementById("msg").innerText = "Error sending data ❌";
    }
});