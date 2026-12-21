import { Dictionary, Language } from './types';

export const dictionaries: Record<Language, Dictionary> = {
    es: {
        common: {
            guide: "guía",
            guides: "guías",
            playNow: "Jugar ahora",
            enter: "Entrar",
            loading: "Cargando...",
            startGuide: "Comenzar guía",
            summary: "Resumen ejecutivo",
            resources: "Materiales y recursos",
            downloadPdf: "Descargar guía completa",
            flashcardsBtn: "Flashcards",
            quizBtn: "Cuestionario",
            glossaryBtn: "Glosario"
        },
        navbar: {
            home: "Inicio",
            about: "Acerca de",
            activeGuide: "Guía activa"
        },
        hero: {
            title: "Guías AESIA 4.0",
            subtitle: "Regulación y uso de la IA",
            description: "Domina la normativa europea de Inteligencia Artificial con nuestra plataforma interactiva.",
            highlight: "16 guías oficiales transformadas en una experiencia de aprendizaje moderna."
        },
        gamification: {
            title: "Zona de gamificación",
            badge: "Aprende jugando",
            simulators: "Simuladores activos",
            systemStatus: "ESTADO DEL SISTEMA",
            progressSaved: "PROGRESO GUARDADO",
            bestTime: "MEJOR TIEMPO",
            accessControlled: "ACCESO CONTROLADO",
            adventureTitle: "Modo aventura",
            adventureDesc: "Explora 16 mundos temáticos, completa misiones y conquista la regulación.",
            pasapalabraTitle: "El rosco regulador",
            pasapalabraDesc: "Pon a prueba tu vocabulario: un concepto clave por cada letra, contrarreloj.",
            escapeRoomTitle: "Sala de escape digital",
            escapeRoomDesc: "Resuelve incidentes críticos de IA antes de que se agote el tiempo.",
            calendarTitle: "Reto calendario RIA",
            calendarDesc: "Ordena las fechas de aplicación del Reglamento tras el Ómnibus Digital.",
            calendarStats: "8 HITOS"
        },
        guides: {
            title: "Guías técnicas",
            count: "guías",
            description: "Recursos para aprender con las guías de la AESIA. Domina el Reglamento europeo de IA desde los fundamentos hasta la implementación técnica.",
            viewAll: "Ver todas las guías",
            viewLess: "Mostrar menos",
            introTitle: "Sobre estas guías",
            introText: "La Agencia Española de Supervisión de la Inteligencia Artificial (AESIA) ha elaborado 16 guías técnicas en el marco del piloto español de sandbox regulatorio de IA. Estas guías apoyan la implementación práctica del Reglamento europeo de IA, con especial atención a los sistemas de alto riesgo, y se actualizaron en 2026 para recoger los cambios del Ómnibus Digital. Aunque no son vinculantes, ofrecen recomendaciones prácticas alineadas con los requisitos regulatorios a la espera de que se aprueben las normas armonizadas.",
            introOrg: "Se organizan en: Guías introductorias (01-02), Guías técnicas (03-15) y Manual de checklist (16).",
            introMore: "Más información",
            introLess: "Ocultar",
            introSource: "Fuente oficial:",
            introLinkLabel: "Portal AESIA — Guías técnicas",
            sectionIntro: "Guías introductorias",
            sectionTech: "Guías técnicas",
            sectionChecklist: "Aplicación práctica"
        },
        quiz: {
            check: "Comprobar respuesta",
            next: "Siguiente pregunta",
            results: "Ver resultados",
            retry: "Repetir test",
            back: "Volver al inicio",
            question: "Pregunta",
            points: "Puntos",
            congrats: "¡Enhorabuena!",
            tryAgain: "Buen intento",
            correct: "Has acertado",
            of: "de",
            questions: "preguntas",
            tokenUnlocked: "Token de certificación desbloqueado",
            flipToken: "Gira el token para inspeccionarlo"
        },
        glossary: {
            title: "Diccionario de términos",
            subtitle: "Conceptos técnicos y definiciones clave para consulta rápida.",
            searchPlaceholder: "Buscar término (ej. Afectado, Sandbox...)",
            noResults: "No se encontraron términos",
            officialGlossary: "Glosario oficial",
            backToGuide: "Volver a la guía"
        },
        flashcards: {
            concept: "Concepto",
            explanation: "Explicación",
            previous: "Anterior",
            next: "Siguiente"
        }
    },
    gl: {
        common: {
            guide: "guía",
            guides: "guías",
            playNow: "Xogar agora",
            enter: "Entrar",
            loading: "Cargando...",
            startGuide: "Comezar guía",
            summary: "Resumo executivo",
            resources: "Materiais e recursos",
            downloadPdf: "Descargar guía completa",
            flashcardsBtn: "Flashcards",
            quizBtn: "Cuestionario",
            glossaryBtn: "Glosario"
        },
        navbar: {
            home: "Inicio",
            about: "Sobre nós",
            activeGuide: "Guía activa"
        },
        hero: {
            title: "Guías AESIA 4.0",
            subtitle: "Regulación e uso da IA",
            description: "Domina a normativa europea de Intelixencia Artificial coa nosa plataforma interactiva.",
            highlight: "16 guías oficiais transformadas nunha experiencia de aprendizaxe moderna."
        },
        gamification: {
            title: "Zona de gamificación",
            badge: "Aprende xogando",
            simulators: "Simuladores activos",
            systemStatus: "ESTADO DO SISTEMA",
            progressSaved: "PROGRESO GARDADO",
            bestTime: "MELLOR TEMPO",
            accessControlled: "ACCESO CONTROLADO",
            adventureTitle: "Modo aventura",
            adventureDesc: "Explora 16 mundos temáticos, completa misións e conquista a regulación.",
            pasapalabraTitle: "O rosco regulador",
            pasapalabraDesc: "Pon a proba o teu vocabulario: un concepto clave por cada letra, contrarreloxo.",
            escapeRoomTitle: "Sala de escape dixital",
            escapeRoomDesc: "Resolve incidentes críticos de IA antes de que se esgote o tempo.",
            calendarTitle: "Reto calendario RIA",
            calendarDesc: "Ordena as datas de aplicación do Regulamento tras o Ómnibus Dixital.",
            calendarStats: "8 FITOS"
        },
        guides: {
            title: "Guías técnicas",
            count: "guías",
            description: "Recursos para aprender coas guías da AESIA. Domina o Regulamento europeo de IA desde os fundamentos ata a implementación técnica.",
            viewAll: "Ver todas as guías",
            viewLess: "Mostrar menos",
            introTitle: "Sobre estas guías",
            introText: "A Axencia Española de Supervisión da Intelixencia Artificial (AESIA) elaborou 16 guías técnicas no marco do piloto español de sandbox regulatorio de IA. Estas guías apoian a implementación práctica do Regulamento europeo de IA, con especial atención aos sistemas de alto risco, e actualizáronse en 2026 para recoller os cambios do Ómnibus Dixital. Aínda que non son vinculantes, ofrecen recomendacións prácticas aliñadas cos requisitos regulatorios á espera de que se aproben as normas harmonizadas. As guías orixinais están en castelán; esta é unha tradución non oficial.",
            introOrg: "Organízanse en: Guías introdutorias (01-02), Guías técnicas (03-15) e Manual de checklist (16).",
            introMore: "Máis información",
            introLess: "Ocultar",
            introSource: "Fonte oficial:",
            introLinkLabel: "Portal AESIA — Guías técnicas",
            sectionIntro: "Guías introdutorias",
            sectionTech: "Guías técnicas",
            sectionChecklist: "Aplicación práctica"
        },
        quiz: {
            check: "Comprobar resposta",
            next: "Seguinte pregunta",
            results: "Ver resultados",
            retry: "Repetir test",
            back: "Volver ao inicio",
            question: "Pregunta",
            points: "Puntos",
            congrats: "Parabéns!",
            tryAgain: "Bo intento",
            correct: "Acertaches",
            of: "de",
            questions: "preguntas",
            tokenUnlocked: "Token de certificación desbloqueado",
            flipToken: "Xira o token para inspeccionalo"
        },
        glossary: {
            title: "Dicionario de termos",
            subtitle: "Conceptos técnicos e definicións clave para consulta rápida.",
            searchPlaceholder: "Buscar termo (ex. Afectado, Sandbox...)",
            noResults: "Non se atoparon termos",
            officialGlossary: "Glosario oficial",
            backToGuide: "Volver á guía"
        },
        flashcards: {
            concept: "Concepto",
            explanation: "Explicación",
            previous: "Anterior",
            next: "Seguinte"
        }
    },
};
