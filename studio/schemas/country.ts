// Country Schema for Sanity Studio
export default {
  name: "country",
  title: "País",
  type: "document",
  icon: () => "🌍",
  fields: [
    {
      name: "name",
      title: "Nombre del País",
      type: "string",
      validation: (Rule: any) => Rule.required(),
    },
    {
      name: "slug",
      title: "Slug",
      type: "slug",
      options: {
        source: "name",
        maxLength: 96,
      },
      validation: (Rule: any) => Rule.required(),
    },
    {
      name: "description",
      title: "Descripción",
      type: "text",
      rows: 4,
      description: "Una breve descripción del país que aparecerá en la landing",
    },
    {
      name: "heroImage",
      title: "Imagen Hero",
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
    },
    {
      name: "coordinates",
      title: "Coordenadas",
      type: "object",
      description: "Coordenadas para el mapa",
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
  ],
  preview: {
    select: {
      title: "name",
      media: "heroImage",
    },
  },
};
