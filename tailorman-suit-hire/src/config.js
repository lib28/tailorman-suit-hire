// Central place to manage WhatsApp details
export const WHATSAPP_NUMBER = "27720000000"; // ← replace with your real number (no + or spaces)
export const WHATSAPP_MESSAGE = "Hi, I’d like to book a fitting at Suit Hire Cape Town.";

export const whatsappLink = (extra = "") => {
  const msg = extra ? `${WHATSAPP_MESSAGE} ${extra}` : WHATSAPP_MESSAGE;
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(msg)}`;
};
// Existing WhatsApp settings above...

// Elfsight App IDs
export const ELFSIGHT_IDS = {
  instagram: "elfsight-app-eebb49ca-18f2-474d-9c8d-98300973a701", // existing Instagram
  googleReviews: "elfsight-app-REPLACE_WITH_YOUR_ID", // replace with your real Reviews widget ID
};
