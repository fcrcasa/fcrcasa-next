import type { Metadata } from "next";
import ServicePillarLayout from "@/components/ServicePillarLayout";
import { getProjectBySlug } from "@/lib/projects";

export const metadata: Metadata = {
  title: "Nuove Costruzioni Bergamo — Ville e Case Su Misura | FCR Casa",
  description:
    "Costruzione di ville unifamiliari, bifamiliari e abitazioni ad alta efficienza energetica a Bergamo, Trescore Balneario, Treviglio e provincia. Sopralluogo e consulenza gratuita.",
  alternates: {
    canonical: "/nuove-costruzioni-bergamo",
  },
};

export default function NuoveCostruzioniBergamoPage() {
  const caseStudies = [
    getProjectBySlug("ville-trescore"),
    getProjectBySlug("corte-covo"),
  ].filter((p): p is NonNullable<typeof p> => Boolean(p));

  return (
    <ServicePillarLayout
      path="/nuove-costruzioni-bergamo"
      breadcrumbName="Nuove costruzioni a Bergamo"
      serviceType="Nuove costruzioni residenziali e ville chiavi in mano"
      schemaName="Nuove costruzioni residenziali e ville a Bergamo e provincia"
      schemaDescription="Edificazione ex novo di ville unifamiliari, bifamiliari e residenze in Classe Energetica A in provincia di Bergamo con gestione completa dalle fondazioni alla consegna."
      eyebrow="Nuove Costruzioni · Classe Energetica A"
      h1="Nuove costruzioni residenziali a Bergamo e provincia"
      intro="Realizziamo ville unifamiliari, bifamiliari e residenze contemporanee partendo dal terreno fino alla consegna chiavi in mano. Strutture antisismiche, involucri ad alte prestazioni energetiche e massima cura nei dettagli architettonici."
      heroImage="/images/ville-trescore/IMG_1650.JPG"
      heroAlt="Ville bifamiliari di nuova costruzione a Trescore Balneario (BG) costruite da FCR Casa"
      wizardServiceParam="Costruzione Nuova Casa"
      answerCapsuleTitle="Costruire una nuova casa in provincia di Bergamo con un solo referente"
      answerCapsuleText="Dal movimento terra e le fondazioni fino alle finiture interne e alle sistemazioni esterne, FCR Casa gestisce l'intero processo costruttivo in coordinamento con strutturista, architetto e termotecnico. Realizziamo residenze in Classe A3 e A4 progettate per durare nel tempo, ridurre i consumi energetici e mantenere un cronoprogramma verificabile."
      scopeItems={[
        {
          title: "Scavi, fondazioni e strutture antisismiche",
          detail:
            "Opere in cemento armato, solai, murature portanti e tamponamenti isolanti eseguiti secondo le normative sismiche vigenti.",
        },
        {
          title: "Involucro ad alta efficienza (Classe A3–A4)",
          detail:
            "Isolamenti termici e acustici continui, eliminazione dei ponti termici, coperture ventilate e predisposizioni per fotovoltaico.",
        },
        {
          title: "Impianti moderni e comfort abitativo",
          detail:
            "Pompe di calore, riscaldamento e raffrescamento radiante, ventilazione meccanica controllata (VMC) e domotica.",
        },
        {
          title: "Finiture sartoriali e posa di pregio",
          detail:
            "Pietre naturali, parquet, grandi lastre ceramiche, scale architettoniche e serramenti panoramici ad alto abbattimento acustico.",
        },
        {
          title: "Autorimesse, terrazze e sistemazioni esterne",
          detail:
            "Completamento integrale degli spazi esterni: giardini, terrazze panoramiche, camminamenti, recinzioni e cancelli.",
        },
        {
          title: "Controllo tempi e SAL chiari",
          detail:
            "Stati di avanzamento lavori trasparenti e condivisi con la committenza e la direzione lavori a ogni tappa costruttiva.",
        },
      ]}
      costTable={{
        title: "Ordine di grandezza per costruire casa a Bergamo",
        rows: [
          {
            label: "Costruzione al rustico avanzato (struttura + tamponamenti)",
            range: "950 € – 1.300 € / mq",
            notes: "Include scavi, fondazioni, elevazioni, copertura e tramezzature.",
          },
          {
            label: "Nuova villa chiavi in mano (Classe A3 / A4)",
            range: "1.800 € – 2.400 € / mq",
            notes: "Include struttura, impianti ad alta efficienza, cappotto, serramenti e finiture.",
          },
          {
            label: "Progetto su misura di fascia alta",
            range: "Da 2.400 € / mq",
            notes: "Ampie vetrate strutturali, finiture di pregio, piscina e domotica avanzata.",
          },
        ],
        disclaimer:
          "Valori orientativi per nuove edificazioni in provincia di Bergamo (terreno, oneri di urbanizzazione, IVA e spese professionali esclusi). Ogni preventivo è calcolato sul computo metrico del progetto esecutivo.",
      }}
      caseStudies={caseStudies}
      faqs={[
        {
          question: "Quanto tempo serve per costruire una villa chiavi in mano?",
          answer:
            "Dal momento in cui sono rilasciati i titoli edilizi (Permesso di Costruire) e si apre il cantiere, una villa unifamiliare o bifamiliare richiede mediamente tra i 10 e i 15 mesi fino alla consegna chiavi in mano.",
        },
        {
          question: "Potete fare una valutazione preliminare prima che io acquisti il terreno?",
          answer:
            "Sì. Possiamo affiancarti insieme a un tecnico per verificare accessibilità di cantiere, scavi necessari, esposizione e sostenibilità economica dell'opera prima del rogito.",
        },
        {
          question: "Lavorate anche su progetti già redatti dal mio architetto?",
          answer:
            "Certamente. Riceviamo il computo metrico estimativo e le tavole del tuo progettista per formulare un'offerta trasparente e collaborare in piena sintonia con la direzione lavori.",
        },
      ]}
    />
  );
}
