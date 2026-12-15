import type { Language } from "@/lib/i18n/types";
import { worlds } from "./aventuraData";

// Tipos
export interface MissionProgress {
    completedMissions: number; // Número de misiones completadas (0 a 10)
    isCompleted: boolean; // Si el mundo ha sido "conquistado" (todas las misiones)
}

export interface Achievement {
    id: string;
    title: string;
    description: string;
    icon: string;
    condition: (progress: Record<string, MissionProgress>) => boolean;
}

const STORAGE_KEY_PROGRESS = "aesia-aventura-progress";
const STORAGE_KEY_ACHIEVEMENTS = "aesia-aventura-achievements";

// Lista de Logros
export const ACHIEVEMENTS: Achievement[] = [
    {
        id: "initiate",
        title: "Iniciado",
        description: "Completa tu primera misión.",
        icon: "🌱",
        condition: (progress) => Object.values(progress).some((p) => p.completedMissions >= 1),
    },
    {
        id: "explorer",
        title: "Explorador",
        description: "Completa al menos una misión en 3 mundos diferentes.",
        icon: "🔭",
        condition: (progress) => Object.values(progress).filter((p) => p.completedMissions >= 1).length >= 3,
    },
    {
        id: "first-step",
        title: "Conquistador",
        description: "Completa tu primer mundo al 100%.",
        icon: "🚩",
        condition: (progress) => Object.values(progress).some((p) => p.isCompleted),
    },
    {
        id: "half-way",
        title: "Estratega regulatorio",
        description: "Completa 5 mundos.",
        icon: "🗺️",
        condition: (progress) => Object.values(progress).filter((p) => p.isCompleted).length >= 5,
    },
    {
        id: "master",
        title: "Supremacía AESIA",
        description: "Conquista todos los mundos del sistema.",
        icon: "👑",
        condition: (progress) => worlds.every((w) => progress[w.id]?.isCompleted),
    },
    {
        id: "risk-manager",
        title: "Gestor de riesgos",
        description: "Completa 'Las tierras del riesgo' y 'La fortaleza inquebrantable'.",
        icon: "🛡️",
        condition: (progress) =>
            (progress["world-05"]?.isCompleted && progress["world-10"]?.isCompleted) || false,
    },
    {
        id: "compliance-officer",
        title: "Oficial de cumplimiento",
        description: "Completa 'El tribunal de conformidad' y 'El laberinto de checklists'.",
        icon: "⚖️",
        condition: (progress) =>
            (progress["world-03"]?.isCompleted && progress["world-16"]?.isCompleted) || false,
    }
];

// Funciones de utilidad
export function getStoredProgress(): Record<string, MissionProgress> {
    if (typeof window === "undefined") return {};
    try {
        const item = localStorage.getItem(STORAGE_KEY_PROGRESS);
        return item ? JSON.parse(item) : {};
    } catch (error) {
        console.error("Error leyendo progreso de aventura:", error);
        return {};
    }
}

export function saveWorldProgress(worldId: string, completedMissions: number) {
    if (typeof window === "undefined") return;
    const current = getStoredProgress();
    const isCompleted = completedMissions >= 10; // Asumiendo 10 misiones por mundo

    // Solo actualizar si el nuevo progreso es mayor
    const previous = current[worldId]?.completedMissions || 0;
    if (completedMissions > previous) {
        const updated = {
            ...current,
            [worldId]: {
                completedMissions,
                isCompleted
            }
        };
        localStorage.setItem(STORAGE_KEY_PROGRESS, JSON.stringify(updated));
        checkAchievements(updated);
    }
}

export function getStoredAchievements(): string[] {
    if (typeof window === "undefined") return [];
    try {
        const item = localStorage.getItem(STORAGE_KEY_ACHIEVEMENTS);
        return item ? JSON.parse(item) : [];
    } catch (error) {
        return [];
    }
}

// Recalcula los logros a partir del progreso guardado. Así, quien completó mundos
// antes de corregir las condiciones de los logros recibe los que le correspondan.
export function syncAchievements() {
    if (typeof window === "undefined") return;
    checkAchievements(getStoredProgress());
}

function checkAchievements(progress: Record<string, MissionProgress>) {
    const currentAchievements = getStoredAchievements();
    const newAchievements = [...currentAchievements];
    let added = false;

    ACHIEVEMENTS.forEach(ach => {
        if (!currentAchievements.includes(ach.id) && ach.condition(progress)) {
            newAchievements.push(ach.id);
            added = true;
            // Aquí se podría disparar un evento o toast de "Logro Desbloqueado"
            // Por simplicidad, solo guardamos.
        }
    });

    if (added) {
        localStorage.setItem(STORAGE_KEY_ACHIEVEMENTS, JSON.stringify(newAchievements));
        // Disparar evento personalizado para que la UI se actualice
        window.dispatchEvent(new Event("achievement-unlocked"));
    }
}

const ACHIEVEMENTS_GL: Record<string, Pick<Achievement, "title" | "description">> = {
    initiate: { title: "Iniciado", description: "Completa a túa primeira misión." },
    explorer: { title: "Explorador", description: "Completa polo menos unha misión en 3 mundos diferentes." },
    "first-step": { title: "Conquistador", description: "Completa o teu primeiro mundo ao 100 %." },
    "half-way": { title: "Estratega regulatorio", description: "Completa 5 mundos." },
    master: { title: "Supremacía AESIA", description: "Conquista todos os mundos do sistema." },
    "risk-manager": { title: "Xestor de riscos", description: "Completa 'As terras do risco' e 'A fortaleza inquebrantable'." },
    "compliance-officer": { title: "Oficial de cumprimento", description: "Completa 'O tribunal de conformidade' e 'O labirinto de checklists'." },
};

/** Logro no idioma activo (o galego é unha tradución non oficial). */
export function localizeAchievement(achievement: Achievement, language: Language): Achievement {
    if (language !== "gl") return achievement;
    return { ...achievement, ...ACHIEVEMENTS_GL[achievement.id] };
}
