/** Cloudflare Worker entry point for the vinext-starter template. */
import { handleImageOptimization, DEFAULT_DEVICE_SIZES, DEFAULT_IMAGE_SIZES } from "vinext/server/image-optimization";
import { isLanguage } from "../app/catalog-language";
import { catalogResponse } from "../catalog-api.js";
import handler from "vinext/server/app-router-entry";

interface Env {
  ASSETS: { fetch(request: Request): Promise<Response> };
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

    // One public URL per page. The old site allowed both /de and /de/, which
    // caused Google to report duplicate language URLs and split their signals.
    const original = url.href;
    if (url.hostname === "www.pikobuyspreadsheet.us") {
      url.hostname = "pikobuyspreadsheet.us";
    }
    const segments = url.pathname.replace(/\/+$/, "").split("/").slice(1);
    const englishAlias = segments[0] === "en";
    if (englishAlias) segments.shift();
    const section = isLanguage(segments[0]) ? 1 : 0;
    const searchAlias = segments.length === section + 1 && segments[section] === "search";
    if (searchAlias) segments[section] = "products";
    url.pathname = "/" + segments.join("/");
    if (url.href !== original) {
      return Response.redirect(url.href, englishAlias || searchAlias ? 308 : 301);
    }

    const catalog = await catalogResponse(request, env, url);
    if (catalog) return catalog;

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

    return handler.fetch(request, env, ctx);
  },
};

export default worker;
