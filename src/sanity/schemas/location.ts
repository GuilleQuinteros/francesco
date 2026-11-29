import { defineField, defineType } from "sanity";

export default defineType({
  name: "location",
  title: "Locales",
  type: "document",
  fields: [
    defineField({ name: "name", title: "Nombre del local", type: "string", validation: r => r.required() }),
    defineField({ name: "brand", title: "Marca", type: "reference", to: [{ type: "brand" }] }),
    defineField({ name: "address", title: "Dirección", type: "string" }),
    defineField({ name: "mapsUrl", title: "Enlace de Google Maps", type: "url" }),
    defineField({ name: "schedule", title: "Días y horarios", type: "text", rows: 3 }),
    defineField({ name: "phone", title: "Teléfono", type: "string" }),
    defineField({ name: "active", title: "Visible", type: "boolean", initialValue: true })
  ],
  preview: { select: { title: "name", subtitle: "address" } }
});
