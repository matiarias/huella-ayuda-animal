export type AidCaseStatus = "publicado" | "pendiente" | "rechazado" | "cerrado" | "suspendido";

export type AidCase = {
  slug: string; title: string; animal: string; species: "Perro" | "Gato";
  category: "Veterinaria" | "Medicamentos" | "Alimento" | "Tránsito";
  urgency: "Urgente" | "Alta" | "Normal"; location: string; goal: number;
  image: string; imagePosition?: string; summary: string; story: string;
  publisher: string; joined: string; alias: string; accountHolder: string;
  updatedAt: string; status: AidCaseStatus;
};

export const aidCases: AidCase[] = [
  { slug: "lola-necesita-una-cirugia", title: "Lola necesita una cirugía urgente", animal: "Lola", species: "Perro", category: "Veterinaria", urgency: "Urgente", location: "Capital, San Juan", goal: 380000, image: "/caso-lola.png", summary: "Fue rescatada tras un accidente y necesita una operación para volver a caminar sin dolor.", story: "Encontramos a Lola cerca de la Circunvalación con una lesión en una de sus patas traseras. La veterinaria confirmó que necesita una cirugía y controles posteriores. Ya está a salvo, acompañada y con medicación para el dolor. El objetivo cubre la operación, las placas y los primeros controles.", publisher: "Camila R.", joined: "Contacto confirmado", alias: "AYUDA.LOLA.SJ", accountHolder: "Camila Roldán", updatedAt: "Hoy", status: "publicado" },
  { slug: "alimento-para-refugio-del-sur", title: "Alimento para 18 animales rescatados", animal: "Refugio del Sur", species: "Perro", category: "Alimento", urgency: "Alta", location: "Rawson, San Juan", goal: 145000, image: "/caso-lola.png", imagePosition: "70% center", summary: "Necesitan cubrir alimento balanceado para las próximas tres semanas.", story: "El grupo sostiene de manera independiente a dieciocho perros en tránsito. Esta campaña busca cubrir bolsas de alimento y suplementos indicados para dos animales mayores.", publisher: "Red de Tránsitos SJ", joined: "Contacto confirmado", alias: "TRANSITOS.SJ", accountHolder: "María Belén Pérez", updatedAt: "Ayer", status: "publicado" },
  { slug: "medicacion-para-milo", title: "Milo necesita continuar su tratamiento", animal: "Milo", species: "Gato", category: "Medicamentos", urgency: "Normal", location: "Rivadavia, San Juan", goal: 92000, image: "/caso-lola.png", imagePosition: "20% center", summary: "Un mes de medicación y controles para completar su recuperación.", story: "Milo respondió bien al tratamiento inicial. Necesita completar cuatro semanas de medicación y dos controles para recibir el alta definitiva.", publisher: "Lucía M.", joined: "Contacto confirmado", alias: "MILO.SE.RECUPERA", accountHolder: "Lucía Molina", updatedAt: "Hace 2 días", status: "publicado" },
];

export const currency = new Intl.NumberFormat("es-AR", { style: "currency", currency: "ARS", maximumFractionDigits: 0 });
export function findCase(slug: string) { return aidCases.find((item) => item.slug === slug); }
