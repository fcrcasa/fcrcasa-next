import type { Metadata } from "next";
import ServicePillarLayout from "@/components/ServicePillarLayout";
import { getProjectBySlug } from "@/lib/projects";

export const metadata: Metadata = {
  title: "Ristrutturazioni Bergamo Chiavi in Mano | FCR Casa",
  description:
    "Ristrutturazioni complete chiavi in mano di appartamenti, ville, bagni e locali commerciali a Bergamo, Treviglio e provincia. Unico interlocutore e sopralluogo gratuito.",
  alternates: {
    canonical: "/ristrutturazioni-bergamo",
  },
};

export default function RistrutturazioniBergamoPage() {
  const caseStudies = [
    getProjectBySlug("villa-treviglio"),
    getProjectBySlug("farmacia-maridati"),
    getProjectBySlug("corte-covo"),
    getProjectBySlug("ristrutturazione-bagni"),
  ].filter((p): p is NonNullable<typeof p> => Boolean(p));

  return (
    <ServicePillarLayout
      path="/ristrutturazioni-bergamo"
      breadcrumbName="Ristrutturazioni a Bergamo"
      serviceType="Ristrutturazione edile completa chiavi in mano"
      schemaName="Ristrutturazioni complete chiavi in mano a Bergamo e provincia"
      schemaDescription="Servizio di ristrutturazione integrale di appartamenti, ville, bagni e spazi commerciali a Bergamo, Treviglio, Brignano Gera d'Adda e provincia con unico referente."
      eyebrow="Servizio Chiavi in Mano · Bergamo e Provincia"
      h1="Ristrutturazioni complete chiavi in mano a Bergamo"
      intro="Dalla demolizione al collaudo finale con un solo interlocutore. Riqualifichiamo appartamenti, ville storiche, bagni e locali commerciali a Bergamo, Treviglio, Brignano Gera d'Adda e in tutta la provincia."
      heroImage="/images/villa-treviglio/IMG_3489.jpeg"
      heroAlt="Ristrutturazione completa di villa a Treviglio (BG) realizzata da FCR Casa"
      wizardServiceParam="Ristrutturazione Completa"
      answerCapsuleTitle="Come gestiamo una ristrutturazione chiavi in mano in provincia di Bergamo"
      answerCapsuleText="FCR Casa coordina in prima persona tutte le fasi del cantiere: demolizioni e smaltimenti certificati, opere murarie e consolidamenti strutturali, impianti elettrici e termoidraulici a norma con dichiarazione di conformità, cappotti termici, massetti, posa pavimenti e finiture. Lorenzo Fontana è il tuo unico referente tecnico dall'analisi preliminare alla consegna."
      scopeItems={[
        {
          title: "Appartamenti e ville integrali",
          detail:
            "Ridistribuzione spazi interni, demolizioni, nuovi tavolati, intonaci, controsoffitti in cartongesso e tinteggiature complete.",
        },
        {
          title: "Riqualificazione energetica e sismica",
          detail:
            "Vespaio aerato contro l'umidità, consolidamento solette e travi, cappotto termico e serramenti fino alla Classe Energetica A4.",
        },
        {
          title: "Impianti certificati",
          detail:
            "Coordinamento diretto di impianti elettrici, domotica, riscaldamento a pavimento, pompe di calore e climatizzazione con certificazioni finali.",
        },
        {
          title: "Ristrutturazione bagni su misura",
          detail:
            "Rifacimento completo di tubazioni, impermeabilizzazioni, piatti doccia filo pavimento e posa di rivestimenti di grande formato.",
        },
        {
          title: "Locali commerciali senza fermo attività",
          detail:
            "Pianificazione del cantiere per fasi distinte, come dimostrato nella Farmacia Maridati a Casirate d'Adda (zero giorni di chiusura).",
        },
        {
          title: "Supporto pratiche e cronoprogramma",
          detail:
            "Sinergia costante con il tuo architetto o ingegnere per CILA, SCIA, direzione lavori e gestione ordinata delle tempistiche.",
        },
      ]}
      costTable={{
        title: "Costi indicativi per ristrutturare casa a Bergamo",
        rows: [
          {
            label: "Ristrutturazione bagno completo (6–10 mq)",
            range: "7.500 € – 14.000 €",
            notes: "Include demolizione, impianti idrico-sanitari, impermeabilizzazione e posa.",
          },
          {
            label: "Ristrutturazione appartamento chiavi in mano",
            range: "800 € – 1.250 € / mq",
            notes: "Varia in base a impianti, infissi, pavimentazioni e distribuzione interna.",
          },
          {
            label: "Riqualificazione integrale villa (struttura + energia)",
            range: "1.100 € – 1.600 € / mq",
            notes: "Include consolidamenti strutturali, vespaio, copertura e cappotto termico.",
          },
        ],
        disclaimer:
          "Stime indicative riferite al mercato della provincia di Bergamo (IVA e oneri tecnici esclusi). Il costo effettivo viene sempre definito tramite sopralluogo gratuito e computo metrico dettagliato.",
      }}
      caseStudies={caseStudies}
      faqs={[
        {
          question: "Quanto dura mediamente una ristrutturazione completa a Bergamo?",
          answer:
            "Per un appartamento di 90–120 mq i tempi medi di cantiere vanno da 3 a 5 mesi lavorativi. Per la riqualificazione strutturale ed energetica integrale di una villa si stimano 6–9 mesi, definiti sempre in un cronoprogramma condiviso prima dell'avvio.",
        },
        {
          question: "Devo già avere un architetto o un progetto prima di contattarvi?",
          answer:
            "Non è obbligatorio. Se hai già un progettista collaboriamo direttamente con il suo studio; se parti da zero possiamo affiancarti i professionisti di fiducia con cui lavoriamo abitualmente in provincia di Bergamo.",
        },
        {
          question: "Come vengono gestiti eventuali imprevisti o varianti in cantiere?",
          answer:
            "Il computo metrico iniziale elenca ogni lavorazione in modo trasparente. Se durante i lavori emerge un imprevisto tecnico o desideri una modifica, la variante viene preventivata per iscritto e approvata prima di essere eseguita.",
        },
      ]}
    />
  );
}
