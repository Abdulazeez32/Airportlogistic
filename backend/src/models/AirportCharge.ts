import mongoose, { Schema } from "mongoose";
const airportChargeSchema = new Schema({
    airport: {
        type: String,
        required: true
    },
    airportCode: {
        type: String,
        required: true
    },
    chargeName: {
        type: String,
        required: true
    },
    chargeType: {
        type: String,
        required: true
    },
    amount: {
        type: Number,
        required: true
    },
    currency: {
        type: String,
        default: "INR"
    }
}, { timestamps: true });
const AirportCharge = mongoose.model("AirportCharge", airportChargeSchema);
export default AirportCharge;