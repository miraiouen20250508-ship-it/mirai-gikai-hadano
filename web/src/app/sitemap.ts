import type { MetadataRoute } from "next";
import { getAllBillIds } from "@/data/loader";

const base =
  process.env.NEXT_PUBLIC_WEB_URL ??
  (process.env.VERCEL_PROJECT_PRODUCTION_URL
    ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
    : "http://localhost:3000");

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const billIds = await getAllBillIds();
  return [
    { url: `${base}/` },
    { url: `${base}/about` },
    { url: `${base}/terms` },
    { url: `${base}/privacy` },
    { url: `${base}/developers` },
    ...billIds.map((id) => ({ url: `${base}/bills/${id}` })),
  ];
}
