// Acceso con clave (cámbiala cuando quieras invalidar enlaces anteriores):
const CLAVE_ACCESO = "comics2026";

// Datos de las figuras/cómics y traducción de la interfaz
const comics = [
  {
    id: "figura-1",
    tecnica: "Tinta y rotulador sobre papel A4 / Ink & marker on A4 paper",
    fotoMiniatura: "src/img/figura1_mini.jpg",
    fotoCompleta: "src/img/figura1_full.jpg",
    es: { titulo: "Figura #1 - Título", descripcion: "Descripción de tu primera ilustración hecha a mano." },
    en: { titulo: "Figure #1 - Title", descripcion: "Description of your first hand-drawn illustration." }
  },
  {
    id: "figura-2",
    tecnica: "Lápiz y acuarela / Pencil & watercolor",
    fotoMiniatura: "src/img/figura2_mini.jpg",
    fotoCompleta: "src/img/figura2_full.jpg",
    es: { titulo: "Figura #2 - Título", descripcion: "Descripción de tu segunda ilustración hecha a mano." },
    en: { titulo: "Figure #2 - Title", descripcion: "Description of your second hand-drawn illustration." }
  },
  {
    id: "figura-3",
    tecnica: "Tinta china / India ink",
    fotoMiniatura: "src/img/figura3_mini.jpg",
    fotoCompleta: "src/img/figura3_full.jpg",
    es: { titulo: "Figura #3 - Título", descripcion: "Descripción de tu tercera ilustración hecha a mano." },
    en: { titulo: "Figure #3 - Title", descripcion: "Description of your third hand-drawn illustration." }
  },
  {
    id: "figura-4",
    tecnica: "Técnica mixta / Mixed media",
    fotoMiniatura: "src/img/figura4_mini.jpg",
    fotoCompleta: "src/img/figura4_full.jpg",
    es: { titulo: "Figura #4 - Título", descripcion: "Descripción de tu cuarta ilustración hecha a mano." },
    en: { titulo: "Figure #4 - Title", descripcion: "Description of your fourth hand-drawn illustration." }
  },
  {
    id: "figura-5",
    tecnica: "Tinta y color / Ink & color",
    fotoMiniatura: "src/img/figura5_mini.jpg",
    fotoCompleta: "src/img/figura5_full.jpg",
    es: { titulo: "Figura #5 - Título", descripcion: "Descripción de tu quinta ilustración hecha a mano." },
    en: { titulo: "Figure #5 - Title", descripcion: "Description of your fifth hand-drawn illustration." }
  }
];

const interfazUpt = {
  es: { verDetalle: "Ver detalles", volver: "← Volver al catálogo", infoExtra: "Técnica:" },
  en: { verDetalle: "View details", volver: "← Back to catalog", infoExtra: "Technique:" }
};
