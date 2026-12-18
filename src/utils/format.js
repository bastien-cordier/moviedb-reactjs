const IMG_BASE = "https://image.tmdb.org/t/p/";

/** URL d'une image TMDB. Tailles utiles : w342 / w500 (affiches), w1280 / original (fonds). */
export const tmdbImage = (path, size = "original") =>
  path ? `${IMG_BASE}${size}${path}` : null;

export const getYear = (date) => (date ? date.slice(0, 4) : null);

export const formatRuntime = (minutes) => {
  if (!minutes) return null;
  const h = Math.floor(minutes / 60);
  const m = minutes % 60;
  if (!h) return `${m} min`;
  return m ? `${h} h ${String(m).padStart(2, "0")}` : `${h} h`;
};

export const formatLongDate = (date) =>
  date
    ? new Date(date).toLocaleDateString("fr-FR", {
        day: "numeric",
        month: "long",
        year: "numeric",
      })
    : null;

export const formatMoney = (amount) =>
  amount
    ? new Intl.NumberFormat("fr-FR", {
        style: "currency",
        currency: "USD",
        maximumFractionDigits: 0,
      }).format(amount)
    : null;

export const formatScore = (value) =>
  (value ?? 0).toLocaleString("fr-FR", {
    minimumFractionDigits: 1,
    maximumFractionDigits: 1,
  });

export const formatCount = (value) => (value ? value.toLocaleString("fr-FR") : null);

export const formatLanguage = (code) => {
  if (!code) return null;
  try {
    const name = new Intl.DisplayNames(["fr"], { type: "language" }).of(code);
    return name.charAt(0).toUpperCase() + name.slice(1);
  } catch {
    return code.toUpperCase();
  }
};
