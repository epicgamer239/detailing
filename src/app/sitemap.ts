import type { MetadataRoute } from "next";
import { business, pageServices, towns } from "@/data/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const paths = [
    "/",
    "/services",
    "/pricing",
    "/gallery",
    "/reviews",
    "/about",
    "/contact",
    "/faq",
    "/service-area",
    ...pageServices.map((service) => `/services/${service.slug}`),
    ...towns.map((town) => `/service-area/${town.slug}`),
  ];
  return paths.map((path) => ({
    url: new URL(path, business.site).href,
  }));
}
