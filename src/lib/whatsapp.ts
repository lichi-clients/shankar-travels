export function formatInr(amount: number): string {
  return new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0,
  }).format(amount);
}

export function buildWhatsAppUrl(
  whatsappDigits: string,
  message: string
): string {
  const cleanDigits = whatsappDigits.replace(/\D/g, "");
  return `https://wa.me/${cleanDigits}?text=${encodeURIComponent(message)}`;
}

export function buildEnquiryWhatsAppMessage(data: {
  tripType: string;
  pickup: string;
  destination: string;
  travelDate: string;
  returnDate?: string;
  pickupTime?: string;
  passengers: string;
  vehiclePreference: string;
  tourPackage?: string;
  name: string;
  mobile: string;
  notes?: string;
}): string {
  const lines = [
    "Namaste Shankar Travels, I'd like a fare quote:",
    `• Trip Type: ${data.tripType}`,
    data.tourPackage ? `• Package: ${data.tourPackage}` : null,
    `• Pickup: ${data.pickup}`,
    `• Destination: ${data.destination}`,
    `• Travel Date: ${data.travelDate}`,
    data.returnDate ? `• Return Date: ${data.returnDate}` : null,
    data.pickupTime ? `• Pickup Time: ${data.pickupTime}` : null,
    `• Passengers: ${data.passengers}`,
    `• Vehicle: ${data.vehiclePreference}`,
    `• Name: ${data.name}`,
    `• Mobile: ${data.mobile}`,
    data.notes ? `• Notes: ${data.notes}` : null,
  ].filter(Boolean);

  return lines.join("\n");
}
