/**
 * Single place for all contact details and business facts.
 * Edit here — every button, link and WhatsApp message reads from this file.
 */
export const site = {
  name: "HoReCa Eco",
  instagram: { handle: "horeca__eco", url: "https://www.instagram.com/horeca__eco/" },
  phones: [
    { display: "+374 55 11 44 37", tel: "+37455114437" },
    { display: "+374 94 10 80 80", tel: "+37494108080" },
  ],
  /** Number used for every WhatsApp button (international format, digits only). */
  whatsapp: "37455114437",
  city: { hy: "Երևան, Հայաստան", ru: "Ереван, Армения", en: "Yerevan, Armenia" },
  /** Opens a Google Maps search; replace with the exact place link once confirmed. */
  mapsUrl: "https://www.google.com/maps/search/?api=1&query=HoReCa+Eco+Yerevan",
  /**
   * Certifications the company advertises. Confirm with the company before launch;
   * set to [] to hide the badge everywhere.
   */
  certifications: ["ISO", "HACCP"] as string[],
};

export function whatsappLink(message: string): string {
  return `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(message)}`;
}
