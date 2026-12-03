import type { MetadataRoute } from "next";
export default function sitemap(): MetadataRoute.Sitemap {return ["","/diensten","/projecten","/contact","/legal/terms","/legal/privacy","/legal/disclaimer"].map(path=>({url:"https://vermeulenbouwservice.nl"+path}));}
