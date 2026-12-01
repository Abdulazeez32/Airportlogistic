

export type ChargeType = "IMPORT" | "EXPORT" | "BOTH";
export type Currency = "INR" | "USD";
export interface AirportCharge {
  _id: string;
  airport: string;
  airportCode: string;
  chargeName: string;
  chargeType: ChargeType;
  amount: number;
  currency: Currency;
}


export interface AirportChargeForm {
  airport: string;
  airportCode: string;
  chargeName: string;
  chargeType: ChargeType | undefined;
  amount: number;
  currency: Currency;
}
