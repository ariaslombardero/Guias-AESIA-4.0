export type Language = 'es' | 'gl' | 'ca' | 'eu';

/**
 * Idiomas disponibles en el selector. El gallego está traducido a partir de la
 * versión 2.0 de las guías. Las traducciones de ca y eu corresponden a la
 * versión 1.0 y están incompletas: para reactivarlas, añádelas aquí.
 */
export const ENABLED_LANGUAGES: Language[] = ['es', 'gl'];

export interface Dictionary {
    common: {
        guide: string;
        guides: string;
        playNow: string;
        enter: string;
        startGuide: string;
        loading: string;
        summary: string;
        resources: string;
        downloadPdf: string;
        flashcardsBtn: string;
        quizBtn: string;
        glossaryBtn: string;
    };
    navbar: {
        home: string;
        about: string;
        activeGuide: string;
    };
    hero: {
        badge: string;
        title: string;
        subtitle: string;
        description: string;
        highlight: string;
        menciaLegend: string;
    };
    gamification: {
        title: string;
        badge: string;
        simulators: string;
        systemStatus: string;
        progressSaved: string;
        bestTime: string;
        accessControlled: string;
        adventureTitle: string;
        adventureDesc: string;
        pasapalabraTitle: string;
        pasapalabraDesc: string;
        escapeRoomTitle: string;
        escapeRoomDesc: string;
        calendarTitle: string;
        calendarDesc: string;
        calendarStats: string;
    };
    guides: {
        title: string;
        count: string;
        description: string;
        viewAll: string;
        viewLess: string;
        introTitle: string;
        introText: string;
        introOrg: string;
        introMore: string;
        introLess: string;
        introSource: string;
        introLinkLabel: string;
        sectionIntro: string;
        sectionTech: string;
        sectionChecklist: string;
    };
    quiz: {
        check: string;
        next: string;
        results: string;
        retry: string;
        back: string;
        question: string;
        points: string;
        congrats: string;
        tryAgain: string;
        correct: string;
        of: string;
        questions: string;
        tokenUnlocked: string;
        flipToken: string;
    };
    glossary: {
        title: string;
        subtitle: string;
        searchPlaceholder: string;
        noResults: string;
        officialGlossary: string;
        backToGuide: string;
    };
    flashcards: {
        concept: string;
        explanation: string;
        previous: string;
        next: string;
    };
    footer: {
        rights: string;
    };
}
