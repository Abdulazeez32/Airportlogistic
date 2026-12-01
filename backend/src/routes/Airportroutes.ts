import express from "express";
import { getCharges,deleteCharge,createCharge } from "../controllers/AirportControllers";
const router=express.Router();
router.get('/',getCharges);
router.post('/',createCharge);
router.delete('/:id', deleteCharge);
export default router;