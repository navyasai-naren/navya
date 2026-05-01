const express = require("express");
const nodemailer = require("nodemailer");
const cors = require("cors");

const app = express();
app.use(cors());
app.use(express.json());

// EMAIL SETUP
const transporter = nodemailer.createTransport({
    service: "gmail",
    auth: {
        user: "navyasai1983@gmail.com",        // your email
        pass: "qsgf ebir ktcz rljn"           // not normal password
    }
});

// ROUTE
app.post("/send", async (req, res) => {
    const { name, email, phone } = req.body;

    try {
        await transporter.sendMail({
            from: email,
            to: "navyasai1983@gmail.com",
            subject: "New AeroSmart Signup",
            text: `Name: ${name}\nEmail: ${email}\nPhone: ${phone}`
        });

        res.send({ success: true });
    } catch (error) {
        res.send({ success: false });
    }
});

app.listen(5000, () => console.log("Server running on port 5000"));