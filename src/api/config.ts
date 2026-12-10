import { resolveApiBase } from './base-url.mjs';

export const API_BASE_URL = resolveApiBase(import.meta.env.VITE_API_BASE_URL, import.meta.env.PROD);
