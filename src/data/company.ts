export interface VentureItem {
  id: string;
  name: string;
  badge: string;
  meta: string;
  description: string;
  tags: string[];
  image: { src: string; alt: string };
  link: { label: string; url: string };
}

export const companyData: VentureItem = {
  id: "aroggoniketon-technologies",
  name: "AROGGONIKETON TECHNOLOGIES",
  badge: "Founder",
  meta: "Bangladesh and worldwide",
  description:
    "My software company. We build ERP, e-commerce, web applications and AI assistants, designed around how each team actually works.",
  tags: ["Business software", "AI & automation", "E-commerce", "Cloud & support"],
  image: {
    src: "/images/company-aroggoniketon.jpg",
    alt: "Homepage of AROGGONIKETON TECHNOLOGIES, the software company founded by Md Sajid Chowdhury",
  },
  link: { label: "Visit company website", url: "https://solutions.mdsajidchowdhury.com/" },
};

// Shown in this order. Add the next product to the end of the list.
export const productsData: VentureItem[] = [
  {
    id: "aroggoniketonp",
    name: "AroggoNiketonP",
    badge: "In development",
    meta: "Online pharmacy",
    description:
      "A Bangla online pharmacy for finding medicine and health products, checking price and stock, and ordering from home.",
    tags: ["Medicine search", "Prescription upload", "Cart & checkout", "Order tracking"],
    image: {
      src: "/images/product-aroggoniketonp.jpg",
      alt: "Homepage of AroggoNiketonP, a Bangla online pharmacy by Md Sajid Chowdhury",
    },
    link: { label: "Preview website", url: "https://aroggopharma.mdsajidchowdhury.com/" },
  },
];
