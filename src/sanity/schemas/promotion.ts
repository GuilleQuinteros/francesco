import { defineField, defineType } from "sanity";

export default defineType({
  name: "promotion",
  title: "Promociones / Pop-up",
  type: "document",
  fields: [
    defineField({ name: "title", title: "Título", type: "string", validation: r => r.required() }),
    defineField({ name: "description", title: "Descripción", type: "text", rows: 3 }),
    defineField({ name: "image", title: "Imagen", type: "image", options: { hotspot: true } }),
    defineField({ name: "buttonLabel", title: "Texto del botón", type: "string" }),
    defineField({ name: "buttonUrl", title: "Enlace del botón", type: "url" }),
    defineField({ name: "startsAt", title: "Desde", type: "datetime" }),
    defineField({ name: "endsAt", title: "Hasta", type: "datetime" }),
    defineField({ name: "active", title: "Activa", type: "boolean", initialValue: false })
  ]
});
