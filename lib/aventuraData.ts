import { type Guide } from "./data";
import type { Language } from "@/lib/i18n/types";

export interface World {
    id: string;
    guideId: string;
    name: string;
    description: string;
    icon: string; // Emoji for now
    color: string;
    locked: boolean;
}

export interface Mission {
    id: string;
    worldId: string;
    title: string;
    description: string;
    type: "quiz" | "puzzle" | "boss" | "simulation";
    difficulty: "Fácil" | "Medio" | "Difícil" | "Extremo";
    isLocked: boolean;
}

export const worlds: World[] = [
    {
        id: "world-01",
        guideId: "01",
        name: "El nexo",
        description: "El punto de partida de tu viaje. Comprende los fundamentos del Reglamento de IA antes de adentrarte en la red.",
        icon: "🌌",
        color: "from-blue-500 to-indigo-600",
        locked: false,
    },
    {
        id: "world-02",
        guideId: "02",
        name: "La arena de pruebas",
        description: "Entrena con casos de uso reales. Aquí la teoría del Reglamento se convierte en práctica.",
        icon: "🏟️",
        color: "from-orange-500 to-red-600",
        locked: false,
    },
    {
        id: "world-03",
        guideId: "03",
        name: "El tribunal de conformidad",
        description: "Demuestra tu valía. Solo los sistemas que superan la evaluación de conformidad obtienen el marcado CE.",
        icon: "🏛️",
        color: "from-amber-500 to-yellow-600",
        locked: false,
    },
    {
        id: "world-04",
        guideId: "04",
        name: "La torre de control",
        description: "Establece los protocolos. Un sistema de gestión de la calidad sólido es tu mejor defensa.",
        icon: "🗼",
        color: "from-emerald-500 to-green-600",
        locked: false,
    },
    {
        id: "world-05",
        guideId: "05",
        name: "Las tierras del riesgo",
        description: "Un terreno peligroso. Identifica, evalúa y trata los riesgos antes de que sea tarde.",
        icon: "🌋",
        color: "from-red-500 to-rose-700",
        locked: false,
    },
    {
        id: "world-06",
        guideId: "06",
        name: "El ojo del guardián",
        description: "La máquina no decide sola. Mantén la supervisión humana o pierde el control.",
        icon: "👁️",
        color: "from-cyan-500 to-blue-600",
        locked: false,
    },
    {
        id: "world-07",
        guideId: "07",
        name: "El archivo de cristal",
        description: "Datos puros, decisiones justas. Limpia el flujo de información de impurezas y sesgos.",
        icon: "💎",
        color: "from-sky-400 to-cyan-500",
        locked: false,
    },
    {
        id: "world-08",
        guideId: "08",
        name: "El espejo de la verdad",
        description: "Nada se oculta. Haz que la caja negra sea transparente para quien la utiliza.",
        icon: "🪞",
        color: "from-zinc-400 to-slate-500",
        locked: false,
    },
    {
        id: "world-09",
        guideId: "09",
        name: "El blanco perfecto",
        description: "Afina tu puntería. La precisión es la diferencia entre el éxito y el error fatal.",
        icon: "🎯",
        color: "from-rose-500 to-pink-600",
        locked: false,
    },
    {
        id: "world-10",
        guideId: "10",
        name: "La fortaleza inquebrantable",
        description: "Resiste el caos. Construye sistemas sólidos que no caigan ante lo imprevisto.",
        icon: "🏰",
        color: "from-stone-500 to-stone-700",
        locked: false,
    },
    {
        id: "world-11",
        guideId: "11",
        name: "El cortafuegos sombrío",
        description: "Enemigos invisibles acechan. Protege el núcleo de ataques adversarios.",
        icon: "🛡️",
        color: "from-violet-600 to-purple-800",
        locked: false,
    },
    {
        id: "world-12",
        guideId: "12",
        name: "La bitácora eterna",
        description: "Cada acción deja huella. Registra los eventos para que nada escape a la trazabilidad.",
        icon: "📜",
        color: "from-yellow-600 to-amber-700",
        locked: false,
    },
    {
        id: "world-13",
        guideId: "13",
        name: "El observatorio",
        description: "El lanzamiento es solo el inicio. Vigila el horizonte tras la introducción en el mercado.",
        icon: "🔭",
        color: "from-indigo-400 to-blue-500",
        locked: false,
    },
    {
        id: "world-14",
        guideId: "14",
        name: "La sala de crisis",
        description: "Alerta roja. Gestiona y notifica los incidentes graves antes de que colapse el sistema.",
        icon: "🚨",
        color: "from-red-600 to-red-800",
        locked: false,
    },
    {
        id: "world-15",
        guideId: "15",
        name: "La biblioteca maestra",
        description: "El conocimiento es poder. Documenta cada engranaje de la máquina.",
        icon: "📚",
        color: "from-blue-700 to-slate-800",
        locked: false,
    },
    {
        id: "world-16",
        guideId: "16",
        name: "El laberinto de checklists",
        description: "La prueba final. Autodiagnostica cada requisito y diseña tu plan de adaptación.",
        icon: "✅",
        color: "from-emerald-600 to-teal-700",
        locked: false,
    },
];

const MISSION_TEMPLATES: Omit<Mission, "id" | "worldId" | "isLocked">[] = [
    { title: "Primer contacto", description: "Infíltrate y obtén los datos clave de la misión.", type: "puzzle", difficulty: "Fácil" },
    { title: "Decodificación", description: "Analiza la información encriptada del reglamento.", type: "quiz", difficulty: "Fácil" },
    { title: "Entrenamiento básico", description: "Pon a prueba tus reflejos mentales con conceptos rápidos.", type: "simulation", difficulty: "Fácil" },
    { title: "Simulación de campo", description: "Aplica lo aprendido en un entorno controlado.", type: "puzzle", difficulty: "Medio" },
    { title: "Protocolo de seguridad", description: "Identifica fallos en el sistema lógico.", type: "quiz", difficulty: "Medio" },
    { title: "La prueba del fuego", description: "Toma decisiones críticas bajo presión.", type: "simulation", difficulty: "Medio" },
    { title: "Análisis forense", description: "Reconstruye los hechos a partir de datos fragmentados.", type: "puzzle", difficulty: "Difícil" },
    { title: "Defensa de la torre", description: "Protege tus argumentos frente a una auditoría hostil.", type: "quiz", difficulty: "Difícil" },
    { title: "Operación especial", description: "Una misión de alto riesgo que requiere precisión absoluta.", type: "simulation", difficulty: "Extremo" },
    { title: "Jefe final", description: "Demuestra tu maestría para conquistar este mundo.", type: "boss", difficulty: "Extremo" },
];

export function getMissionsForWorld(worldId: string): Mission[] {
    return MISSION_TEMPLATES.map((template, index) => ({
        id: `${worldId}-mission-${index}`,
        worldId,
        ...template,
        isLocked: index > 0, // Unlock sequentially in a real app, strict mode
    }));
}

export function getWorldById(worldId: string): World | undefined {
    return worlds.find((w) => w.id === worldId);
}

// --- Galego (tradución non oficial) ---

const WORLDS_GL: Record<string, Pick<World, "name" | "description">> = {
    "world-01": { name: "O nexo", description: "O punto de partida da túa viaxe. Comprende os fundamentos do Regulamento de IA antes de entrar na rede." },
    "world-02": { name: "A area de probas", description: "Adestra con casos de uso reais. Aquí a teoría do Regulamento convértese en práctica." },
    "world-03": { name: "O tribunal de conformidade", description: "Demostra o teu valor. Só os sistemas que superan a avaliación da conformidade obteñen o marcado CE." },
    "world-04": { name: "A torre de control", description: "Establece os protocolos. Un sistema de xestión da calidade sólido é a túa mellor defensa." },
    "world-05": { name: "As terras do risco", description: "Un terreo perigoso. Identifica, avalía e trata os riscos antes de que sexa tarde." },
    "world-06": { name: "O ollo do gardián", description: "A máquina non decide soa. Mantén a supervisión humana ou perde o control." },
    "world-07": { name: "O arquivo de cristal", description: "Datos puros, decisións xustas. Limpa o fluxo de información de impurezas e nesgos." },
    "world-08": { name: "O espello da verdade", description: "Nada se oculta. Fai que a caixa negra sexa transparente para quen a utiliza." },
    "world-09": { name: "O branco perfecto", description: "Afina a puntaría. A precisión é a diferenza entre o éxito e o erro fatal." },
    "world-10": { name: "A fortaleza inquebrantable", description: "Resiste o caos. Constrúe sistemas sólidos que non caian ante o imprevisto." },
    "world-11": { name: "O cortalumes sombrío", description: "Inimigos invisibles axexan. Protexe o núcleo de ataques adversarios." },
    "world-12": { name: "A bitácora eterna", description: "Cada acción deixa pegada. Rexistra os eventos para que nada escape á trazabilidade." },
    "world-13": { name: "O observatorio", description: "O lanzamento é só o comezo. Vixía o horizonte tras a introdución no mercado." },
    "world-14": { name: "A sala de crise", description: "Alerta vermella. Xestiona e notifica os incidentes graves antes de que colapse o sistema." },
    "world-15": { name: "A biblioteca mestra", description: "O coñecemento é poder. Documenta cada engrenaxe da máquina." },
    "world-16": { name: "O labirinto de checklists", description: "A proba final. Autodiagnostica cada requisito e deseña o teu plan de adaptación." },
};

const MISSIONS_GL: Pick<Mission, "title" | "description">[] = [
    { title: "Primeiro contacto", description: "Infíltrate e obtén os datos clave da misión." },
    { title: "Descodificación", description: "Analiza a información cifrada do regulamento." },
    { title: "Adestramento básico", description: "Pon a proba os teus reflexos mentais con conceptos rápidos." },
    { title: "Simulación de campo", description: "Aplica o aprendido nun contorno controlado." },
    { title: "Protocolo de seguridade", description: "Identifica fallos no sistema lóxico." },
    { title: "A proba do lume", description: "Toma decisións críticas baixo presión." },
    { title: "Análise forense", description: "Reconstrúe os feitos a partir de datos fragmentados." },
    { title: "Defensa da torre", description: "Protexe os teus argumentos fronte a unha auditoría hostil." },
    { title: "Operación especial", description: "Unha misión de alto risco que require precisión absoluta." },
    { title: "Xefe final", description: "Demostra a túa mestría para conquistar este mundo." },
];

const DIFFICULTY_GL: Record<Mission["difficulty"], string> = {
    "Fácil": "Doado",
    "Medio": "Medio",
    "Difícil": "Difícil",
    "Extremo": "Extremo",
};

export function getWorlds(language: Language): World[] {
    if (language !== "gl") return worlds;
    return worlds.map((w) => ({ ...w, ...WORLDS_GL[w.id] }));
}

export function getLocalizedMissions(worldId: string, language: Language): Mission[] {
    const missions = getMissionsForWorld(worldId);
    if (language !== "gl") return missions;
    return missions.map((m, i) => ({ ...m, ...MISSIONS_GL[i] }));
}

export function difficultyLabel(difficulty: Mission["difficulty"], language: Language): string {
    return language === "gl" ? DIFFICULTY_GL[difficulty] : difficulty;
}
