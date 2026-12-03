export type ProjectCategory =
  | "ristrutturazioni"
  | "nuove-costruzioni"
  | "commerciale"
  | "coperture-bagni";

export interface ProjectItem {
  slug: string;
  shortTitle: string;
  title: string;
  subtitle: string;
  location: string;
  year: string;
  category: ProjectCategory;
  categoryLabel: string;
  highlightSpec: string;
  summary: string;
  coverImage: string;
  heroImages: string[];
  description: string[];
  technicalData: { label: string; value: string }[];
  galleryImages: string[];
}

export const PROJECTS: ProjectItem[] = [
  {
    slug: "villa-treviglio",
    shortTitle: "Villa unifamiliare del 1962 — Treviglio (BG)",
    title: "Maestria Strutturale: Riqualificazione Integrale di Villa a Treviglio",
    subtitle: "La sicurezza del nuovo, il fascino della storia.",
    location: "Treviglio (BG)",
    year: "2022",
    category: "ristrutturazioni",
    categoryLabel: "Ristrutturazione totale",
    highlightSpec: "Classe Energetica A4 · Consolidamento sismico",
    summary:
      "Riqualificazione integrale dalle fondazioni al tetto: vespaio aerato, consolidamento sismico, cappotto termico e impianti ad alta efficienza.",
    coverImage: "/images/villa-treviglio/IMG_3489.jpeg",
    heroImages: [
      "/images/villa-treviglio/IMG_3489.jpeg",
      "/images/villa-treviglio/IMG_4609.jpeg",
    ],
    description: [
      "Una famiglia ha scelto di dare una seconda vita a una villa del 1962 a Treviglio, un edificio con una forte identità ma non più adeguato agli standard di sicurezza e comfort contemporanei.",
      "Siamo partiti dalle fondamenta: con la realizzazione di un vespaio aerato abbiamo eliminato alla radice ogni rischio di umidità di risalita. Abbiamo poi orchestrato un consolidamento strutturale completo, rinforzando le solette, inserendo nuove travi portanti e realizzando una nuova orditura lignea per la copertura.",
      "La gestione coordinata dell'involucro, degli impianti ad alta efficienza e delle pratiche per incentivi (Superbonus e Sismabonus) ha portato la villa al traguardo della Classe Energetica A4: comfort elevato, consumi ridotti al minimo e pieno valore immobiliare.",
    ],
    technicalData: [
      { label: "Tipologia", value: "Riqualificazione integrale, strutturale ed energetica" },
      { label: "Immobile", value: "Villa unifamiliare del 1962" },
      { label: "Luogo", value: "Treviglio (BG)" },
      { label: "Risultato Energetico", value: "Certificazione in Classe A4" },
      {
        label: "Interventi Chiave",
        value:
          "Consolidamento sismico dalle fondazioni, vespaio aerato, rifacimento copertura lignea, cappotto termico, impianti ad alta efficienza.",
      },
      { label: "Pratiche Gestite", value: "Superbonus 110%, Sismabonus" },
    ],
    galleryImages: [
      "/images/villa-treviglio/IMG_1413.jpeg",
      "/images/villa-treviglio/IMG_1414.jpeg",
      "/images/villa-treviglio/IMG_1415.jpeg",
      "/images/villa-treviglio/IMG_2114.jpeg",
      "/images/villa-treviglio/IMG_2226.jpeg",
      "/images/villa-treviglio/IMG_2273.jpeg",
      "/images/villa-treviglio/IMG_2284.jpeg",
      "/images/villa-treviglio/IMG_2865.jpeg",
      "/images/villa-treviglio/IMG_2868.jpeg",
      "/images/villa-treviglio/IMG_3002.jpeg",
      "/images/villa-treviglio/IMG_3019.jpeg",
      "/images/villa-treviglio/IMG_3460.jpeg",
      "/images/villa-treviglio/IMG_3488.jpeg",
      "/images/villa-treviglio/IMG_3505.jpeg",
      "/images/villa-treviglio/IMG_7020.PNG",
      "/images/villa-treviglio/2022-02-05-14-57-14-021.PNG",
      "/images/villa-treviglio/2022-02-09-16-43-28-352.PNG",
      "/images/villa-treviglio/2022-02-09-16-44-28-208.PNG",
      "/images/villa-treviglio/8d9eff39-b644-41ef-b4ba-08ae2a5721cf.jpg",
      "/images/villa-treviglio/BAA1E052-2715-4092-B465-1D1C3035A02D.jpg",
    ],
  },
  {
    slug: "ville-trescore",
    shortTitle: "Ville bifamiliari — Trescore Balneario (BG)",
    title: "Eleganza in Collina: Ville Private a Trescore Balneario",
    subtitle: "Abitare il prestigio, vivere il comfort.",
    location: "Trescore Balneario (BG)",
    year: "2017",
    category: "nuove-costruzioni",
    categoryLabel: "Nuova costruzione",
    highlightSpec: "330 mq per unità · Classe A3 · Terrazze 40 mq",
    summary:
      "Due ville bifamiliari di nuova costruzione sulle colline di Trescore Balneario con giardini privati, terrazze panoramiche e autorimesse da 4 posti auto.",
    coverImage: "/images/ville-trescore/IMG_1650.JPG",
    heroImages: [
      "/images/ville-trescore/IMG_1650.JPG",
      "/images/ville-trescore/IMG_1649.JPG",
    ],
    description: [
      "Incastonate sulle colline di Trescore Balneario, queste due ville bifamiliari rappresentano il nostro approccio alle nuove costruzioni: precisione strutturale, efficienza energetica e dialogo costante con la luce naturale.",
      "Realizzate nel 2017 in sinergia con Lo.Gi.Ca. Srl, ciascuna unità raggiunge i 330 mq con giardini privati, terrazze panoramiche da 40 mq e autorimesse per 4 veicoli.",
      "La certificazione in Classe Energetica A3 assicura comfort termico costante durante tutto l'anno e un investimento immobiliare duraturo nel tempo.",
    ],
    technicalData: [
      { label: "Tipologia", value: "Ville bifamiliari di nuova costruzione" },
      { label: "Luogo", value: "Trescore Balneario (BG)" },
      { label: "Anno di realizzazione", value: "2017" },
      { label: "Superficie per unità", value: "330 mq" },
      { label: "Classe Energetica", value: "A3" },
      {
        label: "Caratteristiche chiave",
        value:
          "Giardini privati, terrazze panoramiche da 40 mq, autorimesse per 4 veicoli, finiture di alto livello.",
      },
      { label: "Partner", value: "In collaborazione con Lo.Gi.Ca. Srl" },
    ],
    galleryImages: [
      "/images/ville-trescore/IMG_0741.JPG",
      "/images/ville-trescore/IMG_0849.JPG",
      "/images/ville-trescore/IMG_0883.JPG",
      "/images/ville-trescore/IMG_1075.JPG",
      "/images/ville-trescore/IMG_1134.JPG",
      "/images/ville-trescore/IMG_1140.JPG",
      "/images/ville-trescore/IMG_1367.JPG",
      "/images/ville-trescore/IMG_1648.JPG",
      "/images/ville-trescore/IMG_1651.JPG",
      "/images/ville-trescore/IMG_1652.JPG",
    ],
  },
  {
    slug: "farmacia-maridati",
    shortTitle: "Farmacia Maridati — Casirate d'Adda (BG)",
    title: "Innovazione e Continuità: La Trasformazione della Farmacia Maridati",
    subtitle: "Rinnovare lo spazio commerciale senza fermare l'attività.",
    location: "Casirate d'Adda (BG)",
    year: "2019",
    category: "commerciale",
    categoryLabel: "Ristrutturazione commerciale",
    highlightSpec: "Zero giorni di chiusura · Esecuzione in 2 fasi",
    summary:
      "Rifacimento integrale di murature, impianti elettrici e idraulici, area vendita, studi medici e primo piano garantendo la piena continuità del servizio al pubblico.",
    coverImage: "/images/farmacia-maridati/IMG_6209.jpeg",
    heroImages: [
      "/images/farmacia-maridati/IMG_6209.jpeg",
      "/images/farmacia-maridati/IMG_6178.jpeg",
    ],
    description: [
      "Quando il Dott. Stefano Maridati ci ha affidato la ristrutturazione della sua farmacia a Casirate d'Adda, il vincolo era non negoziabile: riqualificare integralmente lo stabile senza perdere neppure un giorno di apertura al pubblico.",
      "In collaborazione con SD Studio Srl abbiamo pianificato il cantiere in due fasi distinte, coordinando murature, impianto elettrico, impianto idraulico e allestimenti in modo da rendere il passaggio trasparente per pazienti e staff.",
      "Oltre all'area farmacia abbiamo realizzato gli studi medici e riqualificato l'intero primo piano, trasformando lo stabile in un polo sanitario moderno e funzionale.",
    ],
    technicalData: [
      { label: "Tipologia", value: "Ristrutturazione Commerciale e Ambienti Sanitari" },
      { label: "Cliente", value: "Farmacia Dott. Maridati, Casirate d'Adda (BG)" },
      { label: "Anno di intervento", value: "2019" },
      { label: "Partner di Progetto", value: "SD Studio Srl (progettazione e arredi)" },
      {
        label: "Sfida Chiave",
        value: "Ristrutturazione a zero impatto sull'operatività (zero downtime)",
      },
      { label: "Soluzione Logistica", value: "Esecuzione pianificata in due fasi distinte" },
      {
        label: "Ambito",
        value: "Area farmacia, studi medici, riqualificazione completa del primo piano",
      },
    ],
    galleryImages: [
      "/images/farmacia-maridati/40ba00b4-e9ea-4cbc-869f-67a689bf92c0.jpg",
      "/images/farmacia-maridati/IMG_5796.jpeg",
      "/images/farmacia-maridati/IMG_5866.jpeg",
      "/images/farmacia-maridati/IMG_6127.jpeg",
      "/images/farmacia-maridati/IMG_6209 2.jpeg",
      "/images/farmacia-maridati/f117aead-9330-49f7-ad4a-18144ecf81d7.jpg",
    ],
  },
  {
    slug: "corte-covo",
    shortTitle: "Recupero corte storica — Covo (BG)",
    title: "La Rinascita di una Corte a Covo: 11 Appartamenti in 12 Mesi",
    subtitle: "Trasformare il potenziale immobiliare in valore reale.",
    location: "Covo (BG)",
    year: "2015",
    category: "ristrutturazioni",
    categoryLabel: "Recupero residenziale",
    highlightSpec: "11 appartamenti · Classe A e B · Ciclo 12 mesi",
    summary:
      "Recupero integrale di una corte acquisita all'asta e trasformata in 11 appartamenti moderni ad alta efficienza energetica in soli 12 mesi.",
    coverImage: "/images/corte-covo/IMG_0955.JPG",
    heroImages: [
      "/images/corte-covo/IMG_0955.JPG",
      "/images/corte-covo/IMG_0958.JPG",
    ],
    description: [
      "L'operazione della corte di Covo nasce da una visione chiara: recuperare un edificio con forte potenziale latente acquisito tramite asta giudiziaria.",
      "In sinergia con Logica Srl abbiamo gestito ogni fase — progettazione architettonica, riqualificazione strutturale ed energetica, finiture e consegna — trasformando la corte in 11 appartamenti in Classe Energetica A e B.",
      "L'intero ciclo, dall'acquisizione al completamento e alla vendita delle unità, si è concluso in 12 mesi grazie a una pianificazione rigorosa di tempi e costi.",
    ],
    technicalData: [
      { label: "Tipologia", value: "Recupero Residenziale e Sviluppo Immobiliare" },
      { label: "Luogo", value: "Covo (BG)" },
      { label: "Anno Operazione", value: "2015" },
      { label: "Unità Realizzate", value: "11 appartamenti (Classe Energetica A e B)" },
      { label: "KPI Operativo", value: "Ciclo completo di 12 mesi" },
      { label: "Partner Strategico", value: "Logica Srl" },
    ],
    galleryImages: [
      "/images/corte-covo/IMG_0945.JPG",
      "/images/corte-covo/IMG_0954.JPG",
      "/images/corte-covo/IMG_0959.JPG",
    ],
  },
  {
    slug: "tetto-martinengo",
    shortTitle: "Rifacimento copertura condominiale — Martinengo (BG)",
    title: "Sicurezza e Rinascita: Intervento sul Tetto a Martinengo",
    subtitle: "Dall'emergenza atmosferica alla soluzione definitiva.",
    location: "Martinengo (BG)",
    year: "2021",
    category: "coperture-bagni",
    categoryLabel: "Rifacimento tetto",
    highlightSpec: "Ripristino strutturale · Sicurezza & durabilità",
    summary:
      "Diagnosi tecnica rapida e rifacimento strutturale completo della copertura condominiale a seguito di un grave evento atmosferico.",
    coverImage: "/images/tetto-martinengo/f9f3169b-8051-4096-a5ac-d3628bc3ba94.jpg",
    heroImages: [
      "/images/tetto-martinengo/E6CFC071-19E7-4622-A84D-31B9E34DCC55.jpg",
      "/images/tetto-martinengo/205452f9-6f23-425f-81b8-c878608d620b.jpg",
    ],
    description: [
      "Nel 2021, dopo un evento climatico di eccezionale intensità, la copertura di questo condominio a Martinengo aveva subito danni strutturali che richiedevano un intervento immediato e risolutivo.",
      "Dopo un'analisi diagnostica puntuale abbiamo progettato il ripristino strutturale e funzionale dell'intera copertura, bilanciando rapidità esecutiva, sicurezza a lungo termine e rispetto del budget condominiale.",
      "Il risultato è una copertura moderna, isolata e durevole che ha messo in sicurezza l'edificio migliorandone anche le prestazioni termiche.",
    ],
    technicalData: [
      { label: "Tipologia", value: "Risanamento e rifacimento copertura" },
      { label: "Committente", value: "Condominio a Martinengo (BG)" },
      { label: "Anno di intervento", value: "2021" },
      { label: "Criticità iniziale", value: "Grave danneggiamento da evento atmosferico" },
      { label: "Intervento", value: "Ripristino strutturale, isolamento e manto di copertura" },
    ],
    galleryImages: [
      "/images/tetto-martinengo/088dfa2a-63fd-485b-ac73-6374695ffa13.jpg",
      "/images/tetto-martinengo/221710fb-2678-45b0-a5e9-c8f90cc4463c.jpg",
      "/images/tetto-martinengo/8022a823-59d2-4395-9ec0-45550997a903.jpg",
      "/images/tetto-martinengo/f9f3169b-8051-4096-a5ac-d3628bc3ba94.jpg",
    ],
  },
  {
    slug: "ristrutturazione-bagni",
    shortTitle: "Ristrutturazione bagni su misura — Provincia di Bergamo",
    title: "Design e Precisione Tecnica: Ristrutturazione Bagni a Bergamo",
    subtitle: "Spazi di benessere quotidiano costruiti per durare.",
    location: "Provincia di Bergamo",
    year: "2023",
    category: "coperture-bagni",
    categoryLabel: "Ristrutturazione bagni",
    highlightSpec: "Impianti certificati · Posa grande formato",
    summary:
      "Rifacimento completo di bagni chiavi in mano: demolizioni, nuovi impianti idraulici, impermeabilizzazioni, posa grandi lastre e arredo bagno.",
    coverImage: "/images/ristrutturazione-bagni/IMG_4028.jpeg",
    heroImages: [
      "/images/ristrutturazione-bagni/IMG_4028.jpeg",
      "/images/ristrutturazione-bagni/IMG_4054.jpeg",
    ],
    description: [
      "Un bagno ben ristrutturato unisce estetica essenziale e perfezione impiantistica sotto traccia: pendenze corrette, impermeabilizzazioni certificate e posa millimetrica.",
      "Gestiamo l'intero rifacimento chiavi in mano — dalla demolizione allo smaltimento, dagli impianti idrico-sanitari ed elettrici fino alla posa di rivestimenti di grande formato e sanitari filo muro.",
    ],
    technicalData: [
      { label: "Tipologia", value: "Ristrutturazione bagni chiavi in mano" },
      { label: "Luogo", value: "Provincia di Bergamo" },
      {
        label: "Lavorazioni",
        value:
          "Demolizioni, nuovi impianti certificati, impermeabilizzazione, posa grandi formati, illuminazione.",
      },
    ],
    galleryImages: [
      "/images/ristrutturazione-bagni/IMG_1652.JPG",
      "/images/ristrutturazione-bagni/IMG_4022.jpeg",
      "/images/ristrutturazione-bagni/IMG_5910.jpeg",
      "/images/ristrutturazione-bagni/IMG_9023.jpeg",
      "/images/ristrutturazione-bagni/IMG_9027.jpeg",
    ],
  },
];

export function getProjectBySlug(slug: string): ProjectItem | undefined {
  return PROJECTS.find((p) => p.slug === slug);
}
