const DEFAULT_API_BASE = "https://unmixer-backend.onrender.com";

export const API_BASE: string =
    import.meta.env.VITE_API_BASE?.trim() || DEFAULT_API_BASE;
