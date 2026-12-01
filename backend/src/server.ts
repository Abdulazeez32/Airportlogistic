
import express from "express";
import mongoose from "mongoose";
import cors from "cors";
import dotenv from "dotenv";
import AirportRoutes from "./routes/Airportroutes";
dotenv.config();
const app = express();
const PORT = process.env.PORT || 5000;
app.use(cors());
app.use(express.json());
app.use("/airportcharge", AirportRoutes);
app.get("/", (req, res) => {
    res.send("Airport Charges API is running");
});
const startServer = async () => {
    try {
        const mongoUrl = process.env.MONGO_URL;
        if (!mongoUrl) {
            throw new Error("MONGO_URL is missing in .env file");
        }
        await mongoose.connect(mongoUrl);
        console.log("MongoDB Atlas connected successfully");
        app.listen(PORT, () => {
            console.log(`Server running on port ${PORT}`);
        });
    } catch (error) {
        console.error("Database connection failed:", error);
    }
};
startServer();
