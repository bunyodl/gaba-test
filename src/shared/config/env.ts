const fallbackApiUrl = "https://dummyjson.com";

export const env = {
  apiUrl: import.meta.env.VITE_API_URL ?? fallbackApiUrl,
} as const;
