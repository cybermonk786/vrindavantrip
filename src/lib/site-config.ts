const rawSiteUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://www.vrindavantrip.com";
const normalizedSiteUrl = rawSiteUrl.replace(/\/+$/, "");

export const siteConfig = {
  name: "Vrindavan Trip",
  //add tour book between
  legalName: "Vrindavan Tour Book Trip Tourism",
  tagline: "Har Safar bharose par",
  description:
    "Book private AC cab and guided pilgrimage tour packages for Mathura, Vrindavan, Gokul, Govardhan, Barsana & Nandgaon with Vrindavan Trip today.",
  url: normalizedSiteUrl,
  logo: "/1000040721.png",
  ogImage: "/opengraph-image",
  phone: "+91 70551 77767",
  phoneRaw: "+917055177767",
  email: "vrindavantrip.info@gmail.com",
  address: "Mathura, Uttar Pradesh, India",
  priceRange: "₹1,499 - ₹4,999",
  socials: {
    instagram: "https://www.instagram.com/vrindavantrip/",
    whatsapp: "https://wa.me/917055177767",
    facebook: "",
    youtube: "",
  },
};
