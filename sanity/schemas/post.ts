// Post Schema for Sanity Studio
export default {
  name: "post",
  title: "Post",
  type: "document",
  icon: () => "✈️",
  fields: [
    {
      name: "title",
      title: "Título",
      type: "string",
      validation: (Rule: any) => Rule.required(),
    },
    {
      name: "slug",
      title: "Slug",
      type: "slug",
      options: {
        source: "title",
        maxLength: 96,
      },
      validation: (Rule: any) => Rule.required(),
    },
    {
      name: "excerpt",
      title: "Extracto",
      type: "text",
      rows: 3,
      description: "Breve resumen del post (para SEO y previews)",
    },
    {
      name: "mainImage",
      title: "Imagen Principal",
      type: "image",
      options: {
        hotspot: true,
      },
      fields: [
        {
          name: "alt",
          title: "Texto Alternativo",
          type: "string",
        },
      ],
      validation: (Rule: any) => Rule.required(),
    },
    {
      name: "country",
      title: "País",
      type: "reference",
      to: [{ type: "country" }],
      validation: (Rule: any) => Rule.required(),
    },
    {
      name: "tags",
      title: "Etiquetas",
      type: "array",
      of: [{ type: "string" }],
      options: {
        list: [
          { title: "Top", value: "top" },
          { title: "Guía", value: "guide" },
          { title: "Presupuesto", value: "budget" },
        ],
      },
    },
    {
      name: "featured",
      title: "Destacado",
      type: "boolean",
      description: "Marcar como post destacado en la home",
      initialValue: false,
    },
    {
      name: "publishedAt",
      title: "Fecha de Publicación",
      type: "datetime",
      validation: (Rule: any) => Rule.required(),
    },
    {
      name: "body",
      title: "Contenido",
      type: "array",
      of: [
        {
          type: "block",
        },
        {
          type: "image",
          options: {
            hotspot: true,
          },
          fields: [
            {
              name: "alt",
              title: "Texto Alternativo",
              type: "string",
            },
            {
              name: "caption",
              title: "Pie de Foto",
              type: "string",
            },
          ],
        },
      ],
    },
    {
      name: "coordinates",
      title: "Coordenadas",
      type: "object",
      description: "Coordenadas para Google Maps",
      fields: [
        {
          name: "lat",
          title: "Latitud",
          type: "number",
        },
        {
          name: "lng",
          title: "Longitud",
          type: "number",
        },
      ],
    },
    {
      name: "bookingUrl",
      title: "URL de Booking.com",
      type: "url",
      description: "Link de afiliado para Booking.com",
    },
    {
      name: "skyscannerUrl",
      title: "URL de Skyscanner",
      type: "url",
      description: "Link de afiliado para Skyscanner",
    },
  ],
  preview: {
    select: {
      title: "title",
      media: "mainImage",
      country: "country.name",
    },
    prepare(selection: any) {
      const { title, media, country } = selection;
      return {
        title,
        subtitle: country,
        media,
      };
    },
  },
  orderings: [
    {
      title: "Fecha de Publicación, Más Reciente",
      name: "publishedAtDesc",
      by: [{ field: "publishedAt", direction: "desc" }],
    },
  ],
};
