
import { sanity, sanityConfigured } from "./client";

const demoBrands = [
  {
    _id: "pizza",
    name: "Pizza Napoletana",
    kicker: "FRANCESCO",
    description: "Tradición napolitana, masa artesanal y sabores que reúnen.",
    imageUrl: "https://images.unsplash.com/photo-1579751626657-72bc17010498?auto=format&fit=crop&w=1200&q=85",
    carouselImages: [],
    menuUrl: ""
  },
  {
    _id: "pasta",
    name: "Casa de Pasta",
    kicker: "FRANCESCO",
    description: "Pastas hechas con dedicación, para disfrutar sin apuro.",
    imageUrl: "https://images.unsplash.com/photo-1551183053-bf91a1d81141?auto=format&fit=crop&w=1200&q=85",
    carouselImages: [],
    menuUrl: ""
  },
  {
    _id: "street",
    name: "Street & Food",
    kicker: "FRANCESCO",
    description: "Una propuesta urbana, descontracturada y llena de sabor.",
    imageUrl: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?auto=format&fit=crop&w=1200&q=85",
    carouselImages: [],
    menuUrl: ""
  }
];

export async function getBrands() {
  if (!sanityConfigured) return demoBrands;

  try {
    const data = await sanity.fetch(`
      *[_type == "brand" && active == true] | order(order asc) {
        _id,
        name,
        kicker,
        description,
        "imageUrl": image.asset->url,

        "carouselImages": carouselImages[]{
          "imageUrl": image.asset->url,
          alt,
          caption
        },

        menuUrl
      }
    `);

    return data?.length ? data : demoBrands;

  } catch (error) {
    console.error("Error obteniendo marcas desde Sanity:", error);
    return demoBrands;
  }
}

export async function getSiteSettings() {
  if (!sanityConfigured) return null;

  try {
    return await sanity.fetch(`
      *[_type == "siteSettings"][0]{
        heroEyebrow,
        heroTitle,
        heroDescription,
        story
      }
    `);
  } catch (error) {
    console.error("Error obteniendo configuración del sitio:", error);
    return null;
  }
}
