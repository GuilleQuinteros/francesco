import { defineField, defineType } from "sanity";

export default defineType({
  name: "siteSettings",
  title: "Configuración del sitio",
  type: "document",
  fields: [
    defineField({ name: "heroEyebrow", title: "Texto pequeño del inicio", type: "string" }),
    defineField({ name: "heroTitle", title: "Título principal", type: "string" }),
    defineField({ name: "heroDescription", title: "Descripción principal", type: "text", rows: 3 }),
    defineField({ name: "story", title: "Texto de nuestra historia", type: "text", rows: 5 }),
    defineField({ name: "instagramUrl", title: "Instagram", type: "url" }),
    defineField({ name: "facebookUrl", title: "Facebook", type: "url" }),
    defineField({ name: "whatsappUrl", title: "WhatsApp", type: "url" })
  ]
});
