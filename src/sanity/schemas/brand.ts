
import { defineField, defineType } from "sanity";

export default defineType({
  name: "brand",
  title: "Marcas / Experiencias",
  type: "document",

  fields: [
    defineField({
      name: "name",
      title: "Nombre",
      type: "string",
      validation: r => r.required()
    }),

    defineField({
      name: "kicker",
      title: "Texto superior",
      type: "string"
    }),

    defineField({
      name: "description",
      title: "Descripción",
      type: "text",
      rows: 3
    }),

    defineField({
      name: "logo",
      title: "Logo",
      type: "image",
      options: { hotspot: true }
    }),

    defineField({
      name: "image",
      title: "Imagen principal",
      type: "image",
      options: { hotspot: true }
    }),

    // NUEVO: imágenes independientes para el carrusel de cada marca
    defineField({
      name: "carouselImages",
      title: "Carrusel de imágenes",
      description: "Agregá las fotografías que se mostrarán en el carrusel de esta marca. Podés ordenarlas arrastrándolas.",
      type: "array",
      of: [
        {
          type: "object",
          name: "carouselSlide",
          title: "Imagen del carrusel",
          fields: [
            defineField({
              name: "image",
              title: "Fotografía",
              type: "image",
              options: { hotspot: true },
              validation: r => r.required()
            }),

            defineField({
              name: "alt",
              title: "Texto alternativo",
              type: "string"
            }),

            defineField({
              name: "caption",
              title: "Descripción breve",
              type: "string"
            })
          ],
          preview: {
            select: {
              title: "caption",
              subtitle: "alt",
              media: "image"
            },
            prepare({ title, subtitle }) {
              return {
                title: title || subtitle || "Imagen del carrusel",
                subtitle
              };
            }
          }
        }
      ]
    }),

    defineField({
      name: "menuUrl",
      title: "URL del menú online",
      type: "url"
    }),

    defineField({
      name: "primaryColor",
      title: "Color principal (hex)",
      type: "string"
    }),

    defineField({
      name: "active",
      title: "Visible en la web",
      type: "boolean",
      initialValue: true
    }),

    defineField({
      name: "order",
      title: "Orden",
      type: "number",
      initialValue: 0
    })
  ],

  preview: {
    select: {
      title: "name",
      media: "logo"
    }
  }
});
