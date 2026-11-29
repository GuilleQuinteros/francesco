import { defineField, defineType } from "sanity";

export default defineType({
  name: "galleryItem",
  title: "Galería",
  type: "document",
  fields: [
    defineField({ name: "title", title: "Título / descripción", type: "string" }),
    defineField({ name: "image", title: "Imagen", type: "image", options: { hotspot: true }, validation: r => r.required() }),
    defineField({ name: "instagramUrl", title: "Enlace a Instagram (opcional)", type: "url" }),
    defineField({ name: "order", title: "Orden", type: "number", initialValue: 0 }),
    defineField({ name: "active", title: "Visible", type: "boolean", initialValue: true })
  ]
});
