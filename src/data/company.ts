export const COMPANY_ADDRESS = {
  street: "Ganesh Glory 11, D/1003, Sarkhej - Gandhinagar Hwy, near Bsnl Office, Jagatpur",
  locality: "Ahmedabad",
  region: "Gujarat",
  postalCode: "382470",
  country: "IN",
};

// One string everywhere (footer, Contact, map) so it matches the listings character for character.
export const COMPANY_ADDRESS_LINE = `Amex Technology, ${COMPANY_ADDRESS.street}, ${COMPANY_ADDRESS.locality}, ${COMPANY_ADDRESS.region} ${COMPANY_ADDRESS.postalCode}`;

export const OFFICE_PHONE = { display: "+91 87993 31867", tel: "+918799331867", schema: "+91-8799331867" };
export const US_PHONE = { display: "+1 (623) 301-2035", tel: "+16233012035", schema: "+1-623-301-2035" };

const whatsAppMessage = "Hi Amex Technology, I found you through your website and would like to discuss a project.";
export const WHATSAPP_BUSINESS_URL = `https://wa.me/919924559503?text=${encodeURIComponent(whatsAppMessage)}`;

export const OFFICE_HOURS_IST = "7:00 AM–7:00 PM IST";
export const OFFICE_HOURS_NOTE = "we arrange calls at times that suit your time zone";

// Public Calendly booking link (change here only).
export const CALENDLY_URL = "https://calendly.com/abhi-simpletranslate/project-call";

export const CLUTCH_URL = "https://clutch.co/profile/amex-technology";
export const FIVERR_URL = "https://www.fiverr.com/abhipatel956";
export const UPWORK_URL = "https://www.upwork.com/agencies/2067871097204619852/";

export const MAP_EMBED_URL = `https://www.google.com/maps?q=${encodeURIComponent(COMPANY_ADDRESS_LINE)}&output=embed`;
export const MAP_LINK_URL = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(COMPANY_ADDRESS_LINE)}`;
