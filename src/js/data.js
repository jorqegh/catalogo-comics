// Acceso con clave (cámbiala cuando quieras invalidar enlaces anteriores):
const CLAVE_ACCESO = "comics2026";

// Datos de las figuras/cómics y traducción de la interfaz
const comics = [
  {
    id: "figura-1",
    tecnica: "Lápices de colores sobre papel / Colours pencils on paper",
    fotoMiniatura: "src/img/BartHomer_mini.png",
    fotoCompleta: "src/img/BartHomer_full.png",
    es: { titulo: "Figura #1 - Título", descripcion: "Ilustración de Bart y Homer Simpson hecha a mano." },
    en: { titulo: "Figure #1 - Title", descripcion: "Bart and Homer Simpson hand-drawn illustration." }
  },
  {
    id: "figura-2",
    tecnica: "Lápices de colores sobre papel / Colours pencils on paper",
    fotoMiniatura: "src/img/Lisa_mini.png",
    fotoCompleta: "src/img/Lisa_full.png",
    es: { titulo: "Figura #2 - Título", descripcion: "Ilustración de Lisa Simpson hecha a mano." },
    en: { titulo: "Figure #2 - Title", descripcion: "Lisa Simpson hand-drawn illustration." }
  },
  {
    id: "figura-3",
    tecnica: "Lápices de colores sobre papel / Colours pencils on paper",
    fotoMiniatura: "src/img/Mage_mini.png",
    fotoCompleta: "src/img/Mage_full.png",
    es: { titulo: "Figura #3 - Título", descripcion: "Ilustración de Mage Simpson hecha a mano." },
    en: { titulo: "Figure #3 - Title", descripcion: "Mage Simpson hand-drawn illustration." }
  },
  {
    id: "figura-4",
    tecnica: "Lápices de colores sobre papel / Colours pencils on paper",
    fotoMiniatura: "src/img/Pierce_mini.png",
    fotoCompleta: "src/img/Pierce_full.png",
    es: { titulo: "Figura #4 - Título", descripcion: "Ilustración de Pierce hecha a mano." },
    en: { titulo: "Figure #4 - Title", descripcion: "Pierce hand-drawn illustration." }
  },
  {
    id: "figura-5",
    tecnica: "Lápices de colores sobre papel / Colours pencils on paper",
    fotoMiniatura: "src/img/Kenji_mini.png",
    fotoCompleta: "src/img/Kenji_full.png",
    es: { titulo: "Figura #5 - Título", descripcion: "Ilustración de Kenji hecha a mano." },
    en: { titulo: "Figure #5 - Title", descripcion: "Kenji hand-drawn illustration." }
  },
  {
    id: "figura-6",
    tecnica: "Lápices de colores sobre papel / Colours pencils on paper",
    fotoMiniatura: "src/img/Zoro_mini.png",
    fotoCompleta: "src/img/Zoro_full.png",
    es: { titulo: "Figura #6 - Título", descripcion: "Ilustración de Zoro hecha a mano." },
    en: { titulo: "Figure #6 - Title", descripcion: "Zoro hand-drawn illustration." }
  },
  {
    id: "figura-7",
    tecnica: "Lápices de colores sobre papel / Colours pencils on paper",
    fotoMiniatura: "src/img/Luffy_mini.png",
    fotoCompleta: "src/img/Luffy_full.png",
    es: { titulo: "Figura #7 - Título", descripcion: "Ilustración de Luffy hecha a mano." },
    en: { titulo: "Figure #7 - Title", descripcion: "Luffy hand-drawn illustration." }
 },
  {
    id: "figura-8",
    tecnica: "Lápices de colores sobre papel / Colours pencils on paper",
    fotoMiniatura: "src/img/It_mini.png",
    fotoCompleta: "src/img/It_full.png",
    es: { titulo: "Figura #8 - Título", descripcion: "Ilustración de It hecha a mano." },
    en: { titulo: "Figure #8 - Title", descripcion: "It hand-drawn illustration." }
  },
  {
    id: "figura-9",
    tecnica: "Lápices de colores sobre papel / Colours pencils on paper",
    fotoMiniatura: "src/img/Tor_mini.png",
    fotoCompleta: "src/img/Tor_full.png",
    es: { titulo: "Figura #9 - Título", descripcion: "Ilustración de Thor hecha a mano." },
    en: { titulo: "Figure #9 - Title", descripcion: "Thor hand-drawn illustration." }
  },
  {
    id: "figura-10",
    tecnica: "Lápices de colores sobre papel / Colours pencils on paper",
    fotoMiniatura: "src/img/Reyes_mini.png",
    fotoCompleta: "src/img/Reyes_full.png",
    es: { titulo: "Figura #10 - Título", descripcion: "Ilustración de los Reyes Magos de oriente hecha a mano." },
    en: { titulo: "Figure #10 - Title", descripcion: "The Three Wise Men from the East hand-drawn illustration." }
  }
];

const interfazUpt = {
  es: { verDetalle: "Ver detalles", volver: "← Volver al catálogo", infoExtra: "Técnica:" },
  en: { verDetalle: "View details", volver: "← Back to catalog", infoExtra: "Technique:" }
};

