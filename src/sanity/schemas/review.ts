import { defineField, defineType } from "sanity";

export default defineType({
  name: "review",
  title: "Reseñas",
  type: "document",
  fields: [
    defineField({ name: "author", title: "Nombre", type: "string", validation: r => r.required() }),
    defineField({ name: "text", title: "Reseña", type: "text", rows: 4 }),
    defineField({ name: "rating", title: "Puntuación (1 a 5)", type: "number", validation: r => r.min(1).max(5) }),
    defineField({ name: "source", title: "Origen (Google, etc.)", type: "string" }),
    defineField({ name: "active", title: "Mostrar en la web", type: "boolean", initialValue: true })
  ]
});
