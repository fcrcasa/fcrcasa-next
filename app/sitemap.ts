import { MetadataRoute } from "next";
import { getAllPosts } from "@/lib/blog";
import { PROJECTS } from "@/lib/projects";

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = "https://fcrcasa.it";

  const staticPages: MetadataRoute.Sitemap = [
    { path: "", priority: 1.0, changeFrequency: "weekly" },
    { path: "/ristrutturazioni-bergamo", priority: 0.95, changeFrequency: "monthly" },
    { path: "/nuove-costruzioni-bergamo", priority: 0.95, changeFrequency: "monthly" },
    { path: "/opere-esterne-bergamo", priority: 0.9, changeFrequency: "monthly" },
    { path: "/contatti", priority: 0.9, changeFrequency: "monthly" },
    { path: "/i-nostri-lavori", priority: 0.85, changeFrequency: "monthly" },
    { path: "/chi-siamo", priority: 0.8, changeFrequency: "monthly" },
    { path: "/blog", priority: 0.85, changeFrequency: "weekly" },
    { path: "/privacy-policy", priority: 0.3, changeFrequency: "yearly" },
    { path: "/cookie-policy", priority: 0.3, changeFrequency: "yearly" },
  ].map((item) => ({
    url: `${baseUrl}${item.path}`,
    lastModified: new Date(),
    changeFrequency: item.changeFrequency as MetadataRoute.Sitemap[number]["changeFrequency"],
    priority: item.priority,
  }));

  const projectPages: MetadataRoute.Sitemap = PROJECTS.map((project) => ({
    url: `${baseUrl}/i-nostri-lavori/${project.slug}`,
    lastModified: new Date(),
    changeFrequency: "monthly",
    priority: 0.75,
  }));

  const blogPosts: MetadataRoute.Sitemap = getAllPosts().map((post) => ({
    url: `${baseUrl}/blog/${post.slug}`,
    lastModified: new Date(post.date),
    changeFrequency: "monthly",
    priority: 0.8,
  }));

  return [...staticPages, ...projectPages, ...blogPosts];
}
