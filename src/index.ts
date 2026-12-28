import { serve } from "bun";
import index from "./index.html";

// `bun dev` passes --hot. Deploy with `bun start`.
const isDevelopment =
  process.env.NODE_ENV !== "production" &&
  process.execArgv.some((flag) => flag === "--hot" || flag === "--watch");

const server = serve({
  port: Number(process.env.PORT) || 3000,
  hostname: "0.0.0.0",
  routes: {
    "/robots.txt": (request) =>
      new Response(
        `User-agent: *\nAllow: /\nDisallow: /api/\nSitemap: ${new URL(request.url).origin}/sitemap.xml\n`,
        {
          headers: {
            "Content-Type": "text/plain; charset=utf-8",
            "Cache-Control": "public, max-age=3600",
          },
        },
      ),
    "/sitemap.xml": (request) => {
      const origin = new URL(request.url).origin;
      return new Response(
        `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n  <url><loc>${origin}/</loc></url>\n  <url><loc>${origin}/about</loc></url>\n</urlset>\n`,
        {
          headers: {
            "Content-Type": "application/xml; charset=utf-8",
            "Cache-Control": "public, max-age=3600",
          },
        },
      );
    },
    // Serve index.html for all unmatched routes.
    "/*": index,

    "/api/hello": {
      GET() {
        return Response.json({
          message: "Hello, world!",
          method: "GET",
        });
      },
      PUT() {
        return Response.json({
          message: "Hello, world!",
          method: "PUT",
        });
      },
    },

    "/api/hello/:name": (req) => {
      const name = req.params.name;
      return Response.json({
        message: `Hello, ${name}!`,
      });
    },
  },

  development: isDevelopment && {
    // Enable browser hot reloading in development
    hmr: true,

    // Echo console logs from the browser to the server
    console: true,
  },
});

console.log(`🚀 Server running at ${server.url}`);
