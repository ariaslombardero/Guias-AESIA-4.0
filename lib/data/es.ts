import guia01 from "./guias/01.json";
import guia02 from "./guias/02.json";
import guia03 from "./guias/03.json";
import guia04 from "./guias/04.json";
import guia05 from "./guias/05.json";
import guia06 from "./guias/06.json";
import guia07 from "./guias/07.json";
import guia08 from "./guias/08.json";
import guia09 from "./guias/09.json";
import guia10 from "./guias/10.json";
import guia11 from "./guias/11.json";
import guia12 from "./guias/12.json";
import guia13 from "./guias/13.json";
import guia14 from "./guias/14.json";
import guia15 from "./guias/15.json";
import guia16 from "./guias/16.json";

export interface Flashcard {
  front: string;
  back: string;
}

export interface QuizQuestion {
  question: string;
  options: string[];
  correctAnswer: number;
}

export interface ContentSection {
  title: string;
  content: string;
  componentId?: string;
  componentProps?: Record<string, any>;
}

export interface GlossaryTerm {
  term: string;
  definition: string;
}

export interface Guide {
  id: string;
  title: string;
  summary: string;
  flashcards: Flashcard[];
  quiz: QuizQuestion[];
  contentIndex?: ContentSection[];
  pdfUrl?: string; // URL to the official PDF guide
  glossary?: GlossaryTerm[];
  glossaryType?: 'official' | 'didactic'; // 'official' = verbatim PDF annex; 'didactic' = AI-assisted
}

// El contenido de cada guía vive en ./guias/NN.json (versión 2.0 de las guías AESIA, julio de 2026).
export const guides: Guide[] = [
  guia01,
  guia02,
  guia03,
  guia04,
  guia05,
  guia06,
  guia07,
  guia08,
  guia09,
  guia10,
  guia11,
  guia12,
  guia13,
  guia14,
  guia15,
  guia16,
] as Guide[];
