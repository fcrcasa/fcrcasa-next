import type { Metadata } from "next";
import ServicePillarLayout from "@/components/ServicePillarLayout";
import { getProjectBySlug } from "@/lib/projects";

export const metadata: Metadata = {
  title: "Opere Esterne e Rifacimento Tetti Bergamo | FCR Casa",
  description:
    "Rifacimento tetti, pavimentazioni esterne, recinzioni, scavi e sistemazioni residenziali e industriali a Bergamo, Martinengo, Treviglio e provincia. Sopralluogo gratuito.",
  alternates: {
    canonical: "/opere-esterne-bergamo",
  },
};

export default function OpereEsterneBergamoPage() {
  const caseStudies = [
    getProjectBySlug("tetto-martinengo"),
    getProjectBySlug("villa-treviglio"),
  ].filter((p): p is NonNullable<typeof p> => Boolean(p));

  return (
    <ServicePillarLayout
      path="/opere-esterne-bergamo"
      breadcrumbName="Opere esterne e tetti"
      serviceType="Opere esterne, rifacimento coperture e pavimentazioni"
      schemaName="Opere esterne e rifacimento tetti a Bergamo e provincia"
      schemaDescription="Interventi su coperture civili e condominiali, rifacimento tetti isolati, pavimentazioni esterne, recinzioni, scavi e predisposizioni impiantistiche a Bergamo e provincia."
      eyebrow="Coperture & Sistemazioni Esterne · Bergamo"
      h1="Opere esterne e rifacimento tetti a Bergamo e provincia"
      intro="Proteggiamo e valorizziamo l'involucro e gli spazi esterni di abitazioni, condomini e stabili industriali. Dalla messa in sicurezza strutturale dei tetti fino a pavimentazioni, recinzioni e scavi eseguiti a regola d'arte."
      heroImage="/images/tetto-martinengo/f9f3169b-8051-4096-a5ac-d3628bc3ba94.jpg"
      heroAlt="Rifacimento copertura condominiale a Martinengo (BG) eseguito da FCR Casa"
      wizardServiceParam="Opere Esterne o Tetto"
      answerCapsuleTitle="Interventi strutturali su tetti ed esterni progettati per durare"
      answerCapsuleText="Un tetto o una pavimentazione esterna in Lombardia devono resistere a grandinate, gelo invernale e forti escursioni termiche. FCR Casa esegue diagnosi tecniche dirette in cantiere, rifacimenti di coperture con orditure lignee e pacchetti isolanti ventilati, impermeabilizzazioni, scavi, drenaggi e pavimentazioni carrabili o in pietra naturale."
      scopeItems={[
        {
          title: "Rifacimento e risanamento tetti",
          detail:
            "Smontaggio coperture danneggiate, nuove orditure in legno lamellare, pacchetti isolanti traspiranti, manti in tegole o lamiera e lattonerie.",
        },
        {
          title: "Interventi post-grandine e urgenze condominiali",
          detail:
            "Diagnosi rapida dei danni atmosferici, messa in sicurezza e ripristino definitivo come realizzato sul condominio di Martinengo (BG).",
        },
        {
          title: "Pavimentazioni esterne e camminamenti",
          detail:
            "Sottofondi drenanti, massetti armati, posa di pietra naturale, gres da esterno spessorato e pavimentazioni carrabili.",
        },
        {
          title: "Recinzioni, muretti e ingressi",
          detail:
            "Muri di contenimento in cemento armato, muretti di cinta, pilastri per cancelli e predisposizione automazioni e citofonia.",
        },
        {
          title: "Scavi, fognature e predisposizioni",
          detail:
            "Movimento terra, allacciamenti idrici ed elettrici, smaltimento acque meteoriche, drenaggi perimetrali e pozzetti.",
        },
        {
          title: "Spazi esterni residenziali e industriali",
          detail:
            "Interventi sia per giardini privati e cortili sia per piazzali e aree operative di aziende e attività commerciali.",
        },
      ]}
      costTable={{
        title: "Forbici indicative per tetti e opere esterne a Bergamo",
        rows: [
          {
            label: "Rifacimento manto di copertura + guaina",
            range: "140 € – 220 € / mq",
            notes: "Include ponteggi, rimozione manto esistente, impermeabilizzazione e lattonerie.",
          },
          {
            label: "Rifacimento tetto completo con isolamento e struttura",
            range: "260 € – 420 € / mq",
            notes: "Include nuova orditura lignea, pacchetto isolante ventilato e manto.",
          },
          {
            label: "Pavimentazioni esterne con sottofondo",
            range: "90 € – 180 € / mq",
            notes: "Varia in base a scavi, soletta armata e materiale scelto (gres, porfido, pietra).",
          },
        ],
        disclaimer:
          "Stime indicative per la provincia di Bergamo (IVA e pratiche comunali/sicurezza escluse). Il preventivo analitico viene elaborato dopo sopralluogo gratuito.",
      }}
      caseStudies={caseStudies}
      faqs={[
        {
          question: "Intervenite anche per amministratori di condominio?",
          answer:
            "Sì. Collaboriamo con amministratori condominiali in provincia di Bergamo fornendo computi metrici chiari da presentare in assemblea, gestione della sicurezza di cantiere e cronoprogrammi puntuali.",
        },
        {
          question: "Come si prevengono infiltrazioni e ristagni nelle pavimentazioni esterne?",
          answer:
            "La durata di un esterno dipende da ciò che sta sotto: curiamo scavi, strati drenanti, pendenze di deflusso corrette, giunti di dilatazione e raccolta delle acque meteoriche prima di posare la finitura.",
        },
      ]}
    />
  );
}
