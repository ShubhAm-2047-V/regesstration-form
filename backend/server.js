const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");

const app = express();

/* Middlewares */
app.use(cors());
app.use(express.json());

/* MongoDB Connection */
mongoose.connect("mongodb://127.0.0.1:27017/codethonDB")
.then(() => console.log("MongoDB Connected"))
.catch(err => console.log("MongoDB Error:", err));

/* Schema */
const registrationSchema = new mongoose.Schema({
    fullName: String,
    email: String,
    phone: String,
    college: String,
    department: String,
    year: String,
    reason: String,
}, { timestamps: true });

/* Model */
const Registration = mongoose.model("Registration", registrationSchema);

/* ===========================
   ROUTES
=========================== */

/* Home Route (optional test) */
app.get("/", (req, res) => {
    res.send("CodeThon Backend Running 🚀");
});

/* Save Registration */
app.post("/register", async (req, res) => {
    try {
        const newUser = new Registration(req.body);
        await newUser.save();
        res.status(201).json({ message: "Saved Successfully" });
    } catch (error) {
        console.log(error);
        res.status(500).json({ error: "Error saving data" });
    }
});

/* Get All Registrations */
app.get("/registrations", async (req, res) => {
    try {
        const users = await Registration.find().sort({ createdAt: -1 });
        res.json(users);
    } catch (error) {
        console.log(error);
        res.status(500).json({ error: "Error fetching data" });
    }
});

/* ===========================
   SERVER
=========================== */

const PORT = 5000;

app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});
