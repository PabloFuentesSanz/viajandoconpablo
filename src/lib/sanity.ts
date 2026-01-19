import { createClient } from "@sanity/client";
import imageUrlBuilder from "@sanity/image-url";
import type { SanityImageSource } from "@sanity/image-url/lib/types/types";

// Sanity client configuration
export const sanityClient = createClient({
  projectId: import.meta.env.PUBLIC_SANITY_PROJECT_ID || "ideqvmi3",
  dataset: import.meta.env.PUBLIC_SANITY_DATASET || "production",
  useCdn: true,
  apiVersion: "2024-01-01",
});

// Image URL builder for optimized images
const builder = imageUrlBuilder(sanityClient);

export function urlFor(source: SanityImageSource) {
  return builder.image(source);
}

// TypeScript types for our Sanity schemas
export interface Country {
  _id: string;
  _type: "country";
  name: string;
  slug: {
    current: string;
  };
  description: string;
  heroImage: {
    asset: {
      _ref: string;
      _type: "reference";
    };
    alt?: string;
  };
  coordinates?: {
    lat: number;
    lng: number;
  };
}

export interface Post {
  _id: string;
  _type: "post";
  title: string;
  slug: {
    current: string;
  };
  excerpt: string;
  mainImage: {
    asset: {
      _ref: string;
      _type: "reference";
    };
    alt?: string;
  };
  country: {
    _ref: string;
    _type: "reference";
  };
  tags: Array<"top" | "guide" | "budget">;
  publishedAt: string;
  body: any[]; // Portable Text
  coordinates?: {
    lat: number;
    lng: number;
  };
  bookingUrl?: string;
  skyscannerUrl?: string;
  featured?: boolean;
}

// GROQ queries
export const QUERIES = {
  allCountries: `*[_type == "country"] | order(name asc) {
    _id,
    name,
    slug,
    description,
    heroImage,
    coordinates
  }`,

  countryBySlug: (
    slug: string,
  ) => `*[_type == "country" && slug.current == "${slug}"][0] {
    _id,
    name,
    slug,
    description,
    heroImage,
    coordinates,
    "posts": *[_type == "post" && references(^._id)] | order(publishedAt desc) {
      _id,
      title,
      slug,
      excerpt,
      mainImage,
      tags,
      publishedAt,
      featured
    }
  }`,

  allPosts: `*[_type == "post"] | order(publishedAt desc) {
    _id,
    title,
    slug,
    excerpt,
    mainImage,
    country->{
      name,
      slug
    },
    tags,
    publishedAt,
    featured
  }`,

  postBySlug: (
    slug: string,
  ) => `*[_type == "post" && slug.current == "${slug}"][0] {
    _id,
    title,
    slug,
    excerpt,
    mainImage,
    country->{
      _id,
      name,
      slug
    },
    tags,
    publishedAt,
    body,
    coordinates,
    bookingUrl,
    skyscannerUrl,
    featured
  }`,

  featuredPosts: `*[_type == "post" && featured == true] | order(publishedAt desc) [0...6] {
    _id,
    title,
    slug,
    excerpt,
    mainImage,
    country->{
      name,
      slug
    },
    tags,
    publishedAt
  }`,

  topPosts: `*[_type == "post" && "top" in tags] | order(publishedAt desc) {
    _id,
    title,
    slug,
    excerpt,
    mainImage,
    country->{
      name,
      slug
    },
    tags,
    publishedAt
  }`,
};
