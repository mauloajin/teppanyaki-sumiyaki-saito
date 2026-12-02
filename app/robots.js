export const dynamic = "force-static";
export default function robots() {
  return {
    rules: { userAgent: "*", allow: "/" },
    sitemap: "https://teppanyaki-sumiyaki-saito.vercel.app/sitemap.xml",
    host: "https://teppanyaki-sumiyaki-saito.vercel.app"
  };
}
