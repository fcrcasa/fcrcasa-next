export const SITE = {
  brand: "FCR Casa",
  legalName: "F.C.R. Casa di Fontana Lorenzo",
  founder: "Lorenzo Fontana",
  foundingYear: 2015,
  url: "https://fcrcasa.it",
  phoneDisplay: "+39 348 724 2180",
  phoneHref: "tel:+393487242180",
  whatsappHref:
    "https://wa.me/393487242180?text=Buongiorno%20Lorenzo%2C%20vorrei%20richiedere%20informazioni%20per%20un%20progetto%20edile%20in%20provincia%20di%20Bergamo.",
  email: "info@fcrcasa.it",
  emailHref: "mailto:info@fcrcasa.it",
  vatId: "IT04932980164",
  taxId: "04932980164",
  googleBusinessProfileUrl: "https://share.google/BZPW1oCewbaGr19Xr",
  address: {
    street: "Via Fontanine 6",
    city: "Brignano Gera d'Adda",
    province: "BG",
    postalCode: "24053",
    country: "IT",
    // Google Search Central requires >= 5 decimal places for geo coordinates
    latitude: 45.54671,
    longitude: 9.64862,
  },
  hours: "Lun–Ven 08:00 – 18:00",
  areasServed: [
    "Bergamo",
    "Treviglio",
    "Brignano Gera d'Adda",
    "Casirate d'Adda",
    "Trescore Balneario",
    "Martinengo",
    "Covo",
    "Caravaggio",
    "Romano di Lombardia",
    "Dalmine",
    "Seriate",
    "Provincia di Bergamo",
  ],
} as const;

export interface VerifiedReview {
  id: number;
  name: string;
  context: string;
  text: string;
  initial: string;
}

// Exclusively real, verified Google reviews already published by FCR Casa clients
export const VERIFIED_REVIEWS: VerifiedReview[] = [
  {
    id: 1,
    name: "Stefano Maridati",
    context: "Farmacia Maridati · Casirate d'Adda (BG)",
    text: "Abbiamo incaricato Fcrcasa per il rifacimento dell'intera farmacia (opere muratura, impianto elettrico, impianto idraulico ecc) e ci siamo trovati benissimo per quanto riguarda ogni aspetto! Infatti dopo poco tempo abbiamo proceduto con la ristrutturazione di un altro appartamento e anche in questo caso tutto è stato eseguito egregiamente. Grazie a Lorenzo e a tutti i suoi collaboratori!",
    initial: "S",
  },
  {
    id: 2,
    name: "Sara Fogliata",
    context: "Cliente residenziale · Provincia di Bergamo",
    text: "Esperienza davvero positiva. Lavoro svolto con serietà, puntualità e competenza. Un grazie a Lorenzo e a tutto il team!",
    initial: "S",
  },
  {
    id: 3,
    name: "Gio Despo",
    context: "Cliente verificato · Google",
    text: "Professionali, capaci di interpretare le esigenze del cliente, seri e onesti.",
    initial: "G",
  },
  {
    id: 4,
    name: "Omar Sommacampagna",
    context: "Cliente verificato · Google",
    text: "Professionali e attenti alle esigenze del cliente.",
    initial: "O",
  },
];

export interface FaqItem {
  question: string;
  answer: string;
}

export const HOME_FAQS: FaqItem[] = [
  {
    question: "In quali comuni operate per ristrutturazioni e nuove costruzioni?",
    answer:
      "La nostra sede operativa è a Brignano Gera d'Adda (BG) e interveniamo direttamente a Bergamo, Treviglio, Casirate d'Adda, Caravaggio, Romano di Lombardia, Martinengo, Covo, Trescore Balneario, Dalmine, Seriate e in tutta la provincia di Bergamo.",
  },
  {
    question: "Quanto costa ristrutturare casa chiavi in mano a Bergamo?",
    answer:
      "In provincia di Bergamo una ristrutturazione completa chiavi in mano (demolizioni, murature, impianti elettrico e idraulico certificati, massetti, pavimenti, bagno e tinteggiature) oscilla indicativamente tra 800 € e 1.350 €/mq a seconda dello stato di partenza e delle finiture scelte. Ogni preventivo FCR Casa nasce sempre da un sopralluogo gratuito e da un computo metrico dettagliato voce per voce.",
  },
  {
    question: "Come funziona la gestione chiavi in mano con unico interlocutore?",
    answer:
      "Lorenzo Fontana segue personalmente l'intero percorso: dal primo sopralluogo tecnico al preventivo analitico, dal coordinamento di muratori, impiantisti, serramentisti e progettisti fino al collaudo e alla consegna delle certificazioni. Eviti di gestire più ditte scoordinate e hai un cronoprogramma certo.",
  },
  {
    question: "Eseguite anche interventi parziali come rifacimento tetti, bagni o locali commerciali?",
    answer:
      "Sì. Oltre alle nuove costruzioni e alle ristrutturazioni integrali di ville e appartamenti, eseguiamo rifacimenti strutturali di coperture, ristrutturazioni di bagni, opere esterne e riqualificazioni commerciali — come la Farmacia Maridati a Casirate d'Adda, eseguita in due fasi senza chiudere l'attività al pubblico.",
  },
  {
    question: "Quanto tempo richiede ricevere un preventivo dopo il sopralluogo?",
    answer:
      "Rispondiamo alla tua richiesta entro 24 ore lavorative per fissare il sopralluogo gratuito in cantiere o in ufficio. Dopo il rilievo tecnico consegniamo il preventivo dettagliato voce per voce, con tempistiche stimate e nessuna voce nascosta.",
  },
];

export const METHOD_STEPS = [
  {
    step: "Fase 1",
    title: "Sopralluogo e ascolto tecnico",
    description:
      "Incontro diretto in cantiere con Lorenzo Fontana per analizzare lo stato dell'immobile, le criticità strutturali e i tuoi obiettivi abitativi.",
    outcome: "Gratuito in provincia di Bergamo",
  },
  {
    step: "Fase 2",
    title: "Computo metrico e preventivo trasparente",
    description:
      "Preventivo scritto voce per voce con specifiche dei materiali, tempi stimati e nessuna sorpresa in corso d'opera. Le eventuali varianti vengono concordate prima.",
    outcome: "Costi e fasi definiti prima di iniziare",
  },
  {
    step: "Fase 3",
    title: "Cantiere coordinato con unico referente",
    description:
      "Gestiamo maestranze, fornitori, sicurezza, pratiche edilizie e controlli di avanzamento con aggiornamenti costanti fino alle finiture.",
    outcome: "Un solo numero da chiamare",
  },
  {
    step: "Fase 4",
    title: "Collaudo e consegna chiavi in mano",
    description:
      "Verifica finale di ogni dettaglio, consegna delle dichiarazioni di conformità degli impianti e supporto post-intervento.",
    outcome: "Pronto da abitare o aprire al pubblico",
  },
] as const;
