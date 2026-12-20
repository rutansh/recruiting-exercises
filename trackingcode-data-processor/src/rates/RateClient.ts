import * as Shippo from "shippo";
import { ShippingAddress } from "./ShippingAddress";

const token = process.env.SHIPPO_API_TOKEN;
if (!token) {
  throw new Error("Set SHIPPO_API_TOKEN before running the tracking processor");
}
const shippo = Shippo(token);

export class RateClient {


  public async getTrackingInfo(carrier: string, trackingNumber: string): Promise<Shippo.TrackingInfo> {
    return shippo.track.get_status(carrier, trackingNumber);
  }

  public async getRates(fromAddress: ShippingAddress, toAddress: ShippingAddress,
                                   parcels: Shippo.Parcel[]): Promise<Shippo.Rate[]> {

    const shipment = await shippo.shipment.create({
      address_from: fromAddress,
      address_to: toAddress,
      parcels,
      async: false,
    });

    return shipment.rates;
  }
}
