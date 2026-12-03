import { AsyncLocalStorage } from "node:async_hooks";

export const faqLocalization = new AsyncLocalStorage<Readonly<Record<string, string>>>();
