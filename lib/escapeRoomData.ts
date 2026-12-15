import type { Language } from "@/lib/i18n/types";

export interface EscapeRoomStage {
    id: string;
    storySegment: string;
    question: string;
    options: string[];
    correctAnswer: number;
    clue?: string; // Pista opcional
}

export interface EscapeRoomLevel {
    id: "easy" | "medium" | "hard";
    name: string;
    title: string;
    description: string;
    storyIntro: string;
    storyOutro: string; // Mensaje al ganar
    timeLimit: number; // Segundos
    penalty: number; // Segundos restados por error
    stages: EscapeRoomStage[];
}

export const ESCAPE_ROOM_LEVELS: EscapeRoomLevel[] = [
    {
        id: "easy",
        name: "Nivel 1: Fácil",
        title: "La auditoría sorpresa",
        description: "Una inspección inesperada pone a prueba tus conocimientos básicos. ¿Podrás validar el sistema a tiempo?",
        storyIntro: "Acabas de llegar a tu puesto como Oficial de cumplimiento junior en NeoTech. De repente, las compuertas se cierran y las luces se vuelven rojas.\n\nUna auditoría sorpresa de la AESIA ha comenzado. Los inspectores están subiendo por el ascensor.\n\nTienes 5 minutos para validar que el sistema 'Nexus-1' cumple con los requisitos fundamentales antes de que entren en la sala de servidores.",
        storyOutro: "¡Lo lograste! Los inspectores revisan los logs y asienten con aprobación. 'Nexus-1' es seguro y legal. Has salvado a la compañía de una multa millonaria.",
        timeLimit: 300,
        penalty: 30,
        stages: [
            {
                id: "e1",
                storySegment: "Accedes a la terminal principal. El sistema te pide clasificar 'Nexus-1', utilizado para el filtrado automático de currículums en procesos de selección.",
                question: "¿Cuál es la clasificación de riesgo de este sistema según el Reglamento de IA?",
                options: [
                    "Riesgo Mínimo (filtro de spam)",
                    "Alto Riesgo (empleo y gestión de trabajadores)",
                    "Riesgo Inaceptable (manipulación subliminal)",
                    "Riesgo de Transparencia Limitada (chatbot)"
                ],
                correctAnswer: 1,
                clue: "Revisa el Anexo III sobre sistemas de alto riesgo relacionados con el empleo."
            },
            {
                id: "e2",
                storySegment: "Clasificación aceptada. Ahora el sistema solicita verificar el protocolo de control humano. Los inspectores están en el pasillo.",
                question: "¿Qué medida es esencial para garantizar la supervisión humana efectiva?",
                options: [
                    "Que la IA tome decisiones sin intervención para ser más rápida.",
                    "Que exista un botón de apagado, pero nadie sepa dónde está.",
                    "Que una persona física pueda comprender, intervenir e interrumpir el sistema.",
                    "Que la IA se supervise a sí misma mediante otra IA."
                ],
                correctAnswer: 2
            },
            {
                id: "e3",
                storySegment: "Último paso. Debes presentar la certificación de los datos de entrenamiento antes de que se abra la puerta.",
                question: "¿Qué características de calidad deben cumplir los datos de entrenamiento, validación y prueba?",
                options: [
                    "Ser masivos, aunque sean antiguos.",
                    "Ser pertinentes, suficientemente representativos y, en la mayor medida posible, sin errores y completos.",
                    "Estar encriptados con doble factor.",
                    "Ser generados sintéticamente al 100%."
                ],
                correctAnswer: 1
            }
        ]
    },
    {
        id: "medium",
        name: "Nivel 2: Medio",
        title: "Protocolo de emergencia",
        description: "Un sistema médico está fallando. Debes diagnosticar y mitigar el riesgo antes de que sea tarde.",
        storyIntro: "Son las 3:00 AM. Tu comunicador parpadea con una alerta crítica.\n\nEl sistema de IA médica 'Hygeia', instalado en el Hospital Central, ha empezado a emitir diagnósticos erráticos.\n\nTienes 7 minutos para aislar el fallo, diagnosticar el problema de gobernanza y ejecutar el protocolo de seguridad antes de que el sistema afecte a pacientes reales.",
        storyOutro: "¡Sistema estabilizado! Has identificado el sesgo y activado la seguridad ante fallos a tiempo. Los pacientes están a salvo y el equipo de ingeniería ya está trabajando en el reentrenamiento.",
        timeLimit: 420,
        penalty: 45,
        stages: [
            {
                id: "m1",
                storySegment: "Analizas los primeros logs de error. El sistema falla sistemáticamente más con un grupo demográfico específico.",
                question: "¿Qué principio de gobernanza de datos ha sido vulnerado y debe corregirse?",
                options: [
                    "La confidencialidad de los datos.",
                    "La completitud (faltan datos).",
                    "La representatividad y ausencia de sesgos.",
                    "La portabilidad de los datos."
                ],
                correctAnswer: 2
            },
            {
                id: "m2",
                storySegment: "Confirmado: es un sesgo de entrenamiento. Debes reportar esto inmediatamente como un incidente grave, ya que podría afectar a la salud.",
                question: "¿Cuál es el plazo máximo general para notificar un incidente grave a la autoridad de vigilancia del mercado desde que se tiene conocimiento de él?",
                options: [
                    "48 horas.",
                    "15 días.",
                    "10 días.",
                    "3 meses."
                ],
                correctAnswer: 1,
                clue: "Guía 14 de notificación de incidentes graves (art. 73.2)."
            },
            {
                id: "m2b",
                storySegment: "Mientras redactas la notificación, llega otro aviso: el mismo fallo se ha reproducido en hospitales de varios Estados miembros. El caso podría constituir una infracción generalizada.",
                question: "Si el incidente constituye una infracción generalizada o afecta a infraestructuras críticas, ¿cuál es el plazo máximo de notificación?",
                options: [
                    "2 días.",
                    "10 días.",
                    "15 días.",
                    "1 mes."
                ],
                correctAnswer: 0,
                clue: "Guía 14 de notificación de incidentes graves (art. 73.3)."
            },
            {
                id: "m3",
                storySegment: "El reporte está enviado. Pero 'Hygeia' sigue operando inestablemente. Necesitas detenerlo sin apagar el soporte vital conectado.",
                question: "¿Qué mecanismo de robustez debes activar?",
                options: [
                    "El reinicio forzado (Hard Reset).",
                    "La redundancia ciega.",
                    "La seguridad ante fallos (fail-safe).",
                    "La actualización de firmware OTA."
                ],
                correctAnswer: 2
            }
        ]
    },
    {
        id: "hard",
        name: "Nivel 3: Difícil",
        title: "La caja negra",
        description: "Una IA autónoma fuera de control. El código es opaco. El tiempo se agota.",
        storyIntro: "Has sido contratado para una misión de alto secreto. 'Onyx', una IA de seguridad autónoma experimental, ha dejado de responder a los comandos y está bloqueando el acceso a las instalaciones.\n\nEl código se está reescribiendo y volviéndose opaco ('Caja negra').\n\nTienes 10 minutos para descifrar sus protocolos de transparencia, evadir sus defensas lógicas y encontrar el artículo del reglamento que fuerza su apagado.",
        storyOutro: "¡Acceso concedido! Introdujiste el comando de anulación legal correcto. 'Onyx' se apaga pacíficamente. Has demostrado un dominio total de la regulación y la técnica.",
        timeLimit: 600,
        penalty: 60,
        stages: [
            {
                id: "h1",
                storySegment: "Intentas acceder al núcleo, pero 'Onyx' te bloquea exigiendo una justificación de por qué sus decisiones son inválidas.",
                question: "¿Qué técnica de explicabilidad usarías para mostrarle qué cambio en los datos habría llevado a una decisión diferente?",
                options: [
                    "Explicación post-hoc global.",
                    "Análisis de sensibilidad.",
                    "Explicación contrafactual.",
                    "Descomposición de red neuronal."
                ],
                correctAnswer: 2
            },
            {
                id: "h2",
                storySegment: "'Onyx' analiza tu respuesta... Aceptada. Pero detectas que alguien intentó manipularla antes que tú insertando ruido en sus sensores.",
                question: "¿Cómo se llama este tipo de ciberataque específico contra IAs?",
                options: [
                    "Ataque de fuerza bruta.",
                    "Ataque adversario (evasión).",
                    "Phishing de modelo.",
                    "Inyección SQL."
                ],
                correctAnswer: 1
            },
            {
                id: "h3",
                storySegment: "Has superado el firewall lógico. Ahora estás en el archivo central. Necesitas encontrar el expediente original del diseño de 'Onyx' para hallar la puerta trasera.",
                question: "¿Durante cuánto tiempo es obligatorio conservar la Documentación técnica a disposición de las autoridades?",
                options: [
                    "5 años desde el diseño.",
                    "10 años desde la introducción en el mercado o la puesta en servicio.",
                    "Indefinidamente.",
                    "Hasta que salga una nueva versión."
                ],
                correctAnswer: 1
            },
            {
                id: "h4",
                storySegment: "Tienes el expediente. Encuentras la rutina de apagado, pero está protegida por una última clave: el artículo legal sobre vigilancia continua.",
                question: "¿Qué artículo del Reglamento establece la obligación de un sistema de vigilancia poscomercialización?",
                options: [
                    "Artículo 15.",
                    "Artículo 52.",
                    "Artículo 72.",
                    "Artículo 10."
                ],
                correctAnswer: 2
            }
        ]
    }
];

// Galego (tradución non oficial)
const ESCAPE_ROOM_LEVELS_GL: EscapeRoomLevel[] = [
    {
        id: "easy",
        name: "Nivel 1: Fácil",
        title: "A auditoría sorpresa",
        description: "Unha inspección inesperada pon a proba os teus coñecementos básicos. Poderás validar o sistema a tempo?",
        storyIntro: "Acabas de chegar ao teu posto como oficial de cumprimento júnior en NeoTech. De súpeto, as comportas péchanse e as luces vólvense vermellas.\n\nComezou unha auditoría sorpresa da AESIA. Os inspectores están subindo polo ascensor.\n\nTes 5 minutos para validar que o sistema 'Nexus-1' cumpre os requisitos fundamentais antes de que entren na sala de servidores.",
        storyOutro: "Conseguíchelo! Os inspectores revisan os logs e asenten con aprobación. 'Nexus-1' é seguro e legal. Salvaches a compañía dunha multa millonaria.",
        timeLimit: 300,
        penalty: 30,
        stages: [
            {
                id: "e1",
                storySegment: "Accedes ao terminal principal. O sistema pídeche clasificar 'Nexus-1', utilizado para o filtrado automático de currículos en procesos de selección.",
                question: "Cal é a clasificación de risco deste sistema segundo o Regulamento de IA?",
                options: [
                    "Risco mínimo (filtro de spam)",
                    "Alto risco (emprego e xestión de traballadores)",
                    "Risco inaceptable (manipulación subliminal)",
                    "Risco de transparencia limitada (chatbot)"
                ],
                correctAnswer: 1,
                clue: "Revisa o anexo III sobre sistemas de alto risco relacionados co emprego."
            },
            {
                id: "e2",
                storySegment: "Clasificación aceptada. Agora o sistema solicita verificar o protocolo de control humano. Os inspectores están no corredor.",
                question: "Que medida é esencial para garantir a supervisión humana efectiva?",
                options: [
                    "Que a IA tome decisións sen intervención para ser máis rápida.",
                    "Que exista un botón de apagado, pero ninguén saiba onde está.",
                    "Que unha persoa física poida comprender, intervir e interromper o sistema.",
                    "Que a IA se supervise a si mesma mediante outra IA."
                ],
                correctAnswer: 2
            },
            {
                id: "e3",
                storySegment: "Último paso. Debes presentar a certificación dos datos de adestramento antes de que se abra a porta.",
                question: "Que características de calidade deben cumprir os datos de adestramento, validación e proba?",
                options: [
                    "Ser masivos, aínda que sexan antigos.",
                    "Ser pertinentes, suficientemente representativos e, na maior medida posible, sen erros e completos.",
                    "Estar cifrados con dobre factor.",
                    "Ser xerados sinteticamente ao 100 %."
                ],
                correctAnswer: 1
            }
        ]
    },
    {
        id: "medium",
        name: "Nivel 2: Medio",
        title: "Protocolo de emerxencia",
        description: "Un sistema médico está fallando. Debes diagnosticar e mitigar o risco antes de que sexa tarde.",
        storyIntro: "Son as 3:00 da madrugada. O teu comunicador escintila cunha alerta crítica.\n\nO sistema de IA médica 'Hygeia', instalado no Hospital Central, comezou a emitir diagnósticos erráticos.\n\nTes 7 minutos para illar o fallo, diagnosticar o problema de gobernanza e executar o protocolo de seguridade antes de que o sistema afecte a pacientes reais.",
        storyOutro: "Sistema estabilizado! Identificaches o nesgo e activaches a seguridade ante fallos a tempo. Os pacientes están a salvo e o equipo de enxeñaría xa traballa no readestramento.",
        timeLimit: 420,
        penalty: 45,
        stages: [
            {
                id: "m1",
                storySegment: "Analizas os primeiros logs de erro. O sistema falla sistematicamente máis cun grupo demográfico específico.",
                question: "Que principio de gobernanza de datos foi vulnerado e debe corrixirse?",
                options: [
                    "A confidencialidade dos datos.",
                    "A completitude (faltan datos).",
                    "A representatividade e a ausencia de nesgos.",
                    "A portabilidade dos datos."
                ],
                correctAnswer: 2
            },
            {
                id: "m2",
                storySegment: "Confirmado: é un nesgo de adestramento. Debes notificalo inmediatamente como incidente grave, xa que podería afectar á saúde.",
                question: "Cal é o prazo máximo xeral para notificar un incidente grave á autoridade de vixilancia do mercado desde que se ten coñecemento del?",
                options: [
                    "48 horas.",
                    "15 días.",
                    "10 días.",
                    "3 meses."
                ],
                correctAnswer: 1,
                clue: "Guía 14 de notificación de incidentes graves (art. 73.2)."
            },
            {
                id: "m2b",
                storySegment: "Mentres redactas a notificación, chega outro aviso: o mesmo fallo reproduciuse en hospitais de varios Estados membros. O caso podería constituír unha infracción xeneralizada.",
                question: "Se o incidente constitúe unha infracción xeneralizada ou afecta a infraestruturas críticas, cal é o prazo máximo de notificación?",
                options: [
                    "2 días.",
                    "10 días.",
                    "15 días.",
                    "1 mes."
                ],
                correctAnswer: 0,
                clue: "Guía 14 de notificación de incidentes graves (art. 73.3)."
            },
            {
                id: "m3",
                storySegment: "A notificación está enviada. Pero 'Hygeia' segue operando de forma inestable. Necesitas detelo sen apagar o soporte vital conectado.",
                question: "Que mecanismo de solidez debes activar?",
                options: [
                    "O reinicio forzado (hard reset).",
                    "A redundancia cega.",
                    "A seguridade ante fallos (fail-safe).",
                    "A actualización de firmware OTA."
                ],
                correctAnswer: 2
            }
        ]
    },
    {
        id: "hard",
        name: "Nivel 3: Difícil",
        title: "A caixa negra",
        description: "Unha IA autónoma fóra de control. O código é opaco. O tempo esgótase.",
        storyIntro: "Contratáronte para unha misión de alto segredo. 'Onyx', unha IA de seguridade autónoma experimental, deixou de responder aos comandos e está a bloquear o acceso ás instalacións.\n\nO código estase reescribindo e volvéndose opaco ('caixa negra').\n\nTes 10 minutos para descifrar os seus protocolos de transparencia, evitar as súas defensas lóxicas e atopar o artigo do regulamento que forza o seu apagado.",
        storyOutro: "Acceso concedido! Introduciches o comando de anulación legal correcto. 'Onyx' apágase pacificamente. Demostraches un dominio total da regulación e da técnica.",
        timeLimit: 600,
        penalty: 60,
        stages: [
            {
                id: "h1",
                storySegment: "Tentas acceder ao núcleo, pero 'Onyx' bloquéate e esixe unha xustificación de por que as súas decisións non son válidas.",
                question: "Que técnica de explicabilidade usarías para amosarlle que cambio nos datos levaría a unha decisión diferente?",
                options: [
                    "Explicación post hoc global.",
                    "Análise de sensibilidade.",
                    "Explicación contrafactual.",
                    "Descomposición de rede neuronal."
                ],
                correctAnswer: 2
            },
            {
                id: "h2",
                storySegment: "'Onyx' analiza a túa resposta... Aceptada. Pero detectas que alguén tentou manipulala antes ca ti inserindo ruído nos seus sensores.",
                question: "Como se chama este tipo de ciberataque específico contra IA?",
                options: [
                    "Ataque de forza bruta.",
                    "Ataque adversario (evasión).",
                    "Phishing de modelo.",
                    "Inxección SQL."
                ],
                correctAnswer: 1
            },
            {
                id: "h3",
                storySegment: "Superaches o firewall lóxico. Agora estás no arquivo central. Necesitas atopar o expediente orixinal do deseño de 'Onyx' para dar coa porta traseira.",
                question: "Durante canto tempo é obrigatorio conservar a documentación técnica á disposición das autoridades?",
                options: [
                    "5 anos desde o deseño.",
                    "10 anos desde a introdución no mercado ou a posta en servizo.",
                    "Indefinidamente.",
                    "Ata que saia unha nova versión."
                ],
                correctAnswer: 1
            },
            {
                id: "h4",
                storySegment: "Tes o expediente. Atopas a rutina de apagado, pero está protexida por unha última clave: o artigo legal sobre vixilancia continua.",
                question: "Que artigo do Regulamento establece a obriga dun sistema de vixilancia poscomercialización?",
                options: [
                    "Artigo 15.",
                    "Artigo 52.",
                    "Artigo 72.",
                    "Artigo 10."
                ],
                correctAnswer: 2
            }
        ]
    }
];

export function getEscapeRoomLevels(language: Language): EscapeRoomLevel[] {
    return language === "gl" ? ESCAPE_ROOM_LEVELS_GL : ESCAPE_ROOM_LEVELS;
}

