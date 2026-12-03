/** Cloudflare Worker entry point for the vinext-starter template. */
import { handleImageOptimization, DEFAULT_DEVICE_SIZES, DEFAULT_IMAGE_SIZES } from "vinext/server/image-optimization";
import handler from "vinext/server/app-router-entry";
import { isStorefrontPath, storefrontResponse } from "./storefront";
import { productOptionsResponse, productQcResponse } from "./catalog.mjs";
import { faqLocalization } from "../app/data/faq-localization";
import { storefrontLanguage, storefrontLocales } from "../app/data/storefront";
import { isLocale } from "../app/data/locales";

interface Env {
  ASSETS: Fetcher;
  DB: D1Database;
  IMAGES: {
    input(stream: ReadableStream): {
      transform(options: Record<string, unknown>): {
        output(options: { format: string; quality: number }): Promise<{ response(): Response }>;
      };
    };
  };
}

interface ExecutionContext {
  waitUntil(promise: Promise<unknown>): void;
  passThroughOnException(): void;
}

// Image security config. SVG sources with .svg extension auto-skip the
// optimization endpoint on the client side (served directly, no proxy).
// To route SVGs through the optimizer (with security headers), set
// dangerouslyAllowSVG: true in next.config.js and uncomment below:
// const imageConfig: ImageConfig = { dangerouslyAllowSVG: true };

const worker = {
  async fetch(request: Request, env: Env, ctx: ExecutionContext): Promise<Response> {
    const url = new URL(request.url);
    const path = url.pathname.replace(/\/$/, "") || "/";

    if (request.method === "GET" && path.startsWith("/api/product-options/")) {
      const requested = url.searchParams.get("lang") ?? "en";
      const lang = isLocale(requested) ? storefrontLanguage(requested) : "en";
      return productOptionsResponse(url, path.slice("/api/product-options/".length), lang, env);
    }

    if (request.method === "GET" && path.startsWith("/api/product-qc/")) {
      return productQcResponse(url, path.slice("/api/product-qc/".length), env);
    }

    if (isStorefrontPath(path) && (request.method === "GET" || request.method === "HEAD")) {
      if (path !== url.pathname) {
        url.pathname = path;
        return Response.redirect(url, 308);
      }
      const response = await storefrontResponse(url, env);
      return request.method === "HEAD" ? new Response(null, response) : response;
    }
    if (path.startsWith("/data/") || path.startsWith("/storefront/")) return env.ASSETS.fetch(request);

    if (url.pathname === "/_vinext/image") {
      const allowedWidths = [...DEFAULT_DEVICE_SIZES, ...DEFAULT_IMAGE_SIZES];
      return handleImageOptimization(request, {
        fetchAsset: (path) => env.ASSETS.fetch(new Request(new URL(path, request.url))),
        transformImage: async (body, { width, format, quality }) => {
          const result = await env.IMAGES.input(body).transform(width > 0 ? { width } : {}).output({ format, quality });
          return result.response();
        },
      }, allowedWidths);
    }

    const faqPath = path.match(/^\/([a-z]{2}(?:-[a-z]{2})?)(?:\/faq)?$/);
    const locale = faqPath?.[1] ?? "";
    if (isLocale(locale)) {
      const language = storefrontLanguage(locale);
      if (language !== "en" && storefrontLocales.includes(language)) {
        try {
          const response = await env.ASSETS.fetch(new Request(new URL(`/data/faq/${language}.json`, url)));
          if (response.ok) {
            const copy = await response.json<Record<string, string>>();
            return faqLocalization.run(copy, () => handler.fetch(request, env, ctx));
          }
        } catch (error) {
          console.warn("FAQ translations unavailable", language, error);
        }
      }
    }
    return handler.fetch(request, env, ctx);
  },
};

export default worker;
