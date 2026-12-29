export const company = {
  name: "AdsWise Marketing",
  legalName: "AdsWise Marketing",
  domain: "https://www.adswisemarketing.com",
  email: "office@adswisemarketing.com",
  phone: "+91 9730266648",
  phoneHref: "tel:+919730266648",
  address: {
    street: "Thergaon",
    city: "Pune",
    region: "Maharashtra",
    postalCode: "411033",
    country: "IN",
  },
  social: {
    facebook: "https://www.facebook.com/61578110506688",
    instagram: "https://www.instagram.com/reel/DQZNxBniIGH/",
    linkedin: "https://www.linkedin.com/company/adswise-marketing",
  },
  founder: {
    name: "Gaurav Jagtap",
    role: "Founder & CEO",
    linkedin: "https://www.linkedin.com/in/gauravjagtapadswise",
    /** The single official founder portrait. Never swap in an employee photo. */
    image: "/team/ceoo.jpeg",
    imageWidth: 1024,
    imageHeight: 1536,
    imageAlt: "Gaurav Jagtap - Founder and CEO of AdsWise Marketing",
    imageTitle: "Gaurav Jagtap | Founder & CEO of AdsWise Marketing",
    /** Canonical founder description, reused by schema, metadata, about, contact and llms.txt. */
    description:
      "Gaurav Jagtap is the Founder and CEO of AdsWise Marketing, a digital marketing agency based in Thergaon, Pune, Maharashtra, India. He leads business growth strategy, digital marketing solutions, performance marketing, and business development.",
  },
} as const;
