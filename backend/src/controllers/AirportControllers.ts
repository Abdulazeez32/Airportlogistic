import { Request, Response } from "express";
import AirportCharge from "../models/AirportCharge";

export const getCharges = async (req: Request, res: Response) => {
    try {
        const charges = await AirportCharge.find();
        res.status(200).json({
            success: true,
            data: charges
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: "Failed to fetch charges"
        });
    }
};

export const createCharge = async (req: Request, res: Response) => {
    try {
        console.log("Received charge data:", req.body);
        const charge = await AirportCharge.create(req.body);
        res.status(201).json({
            success: true,
            message: "Charge created successfully",
            data: charge
        });
    } catch (error) {
        console.error("Create charge error:", error);
        res.status(400).json({
            success: false,
            message: error instanceof Error ? error.message : "Failed to create charge"
        });
    }
};

export const deleteCharge = async (req: Request, res: Response) => {
    try {
        const charge = await AirportCharge.findByIdAndDelete(req.params.id);
        if (!charge) {
            res.status(404).json({
                success: false,
                message: "Charge not found"
            });
            return;
        }
        res.status(200).json({
            success: true,
            message: "Charge deleted successfully"
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: "Failed to delete charge"
        });
    }
};