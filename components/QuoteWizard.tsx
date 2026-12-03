"use client";

import { useState, useEffect } from "react";
import { useSearchParams } from "next/navigation";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import {
  Home,
  Hammer,
  Trees,
  Wrench,
  Check,
  ArrowRight,
  ArrowLeft,
  Phone,
  Mail,
  MapPin,
  Clock,
  CheckCircle2,
  MessageCircle,
} from "lucide-react";
import { SITE } from "@/lib/site-data";

const SERVICE_OPTIONS = [
  {
    value: "Ristrutturazione Completa",
    title: "Ristrutturazione completa",
    subtitle: "Appartamenti, ville, locali commerciali chiavi in mano",
    icon: Hammer,
  },
  {
    value: "Costruzione Nuova Casa",
    title: "Nuova costruzione",
    subtitle: "Ville unifamiliari e residenze ad alta efficienza",
    icon: Home,
  },
  {
    value: "Opere Esterne o Tetto",
    title: "Tetto o opere esterne",
    subtitle: "Coperture, pavimentazioni, recinzioni, scavi",
    icon: Trees,
  },
  {
    value: "Lavori di piccola entità",
    title: "Bagno o intervento mirato",
    subtitle: "Rifacimento bagno, murature, ripristini specifici",
    icon: Wrench,
  },
] as const;

const TIMELINE_OPTIONS = [
  "Il prima possibile",
  "Entro 3 mesi",
  "Entro 6 mesi",
  "Sto pianificando / raccolgo info",
];

const BUDGET_OPTIONS = [
  "Preferisco non specificarlo ora",
  "Meno di 50.000 €",
  "50.000 € - 100.000 €",
  "100.000 € - 200.000 €",
  "Oltre 200.000 €",
];

export default function QuoteWizard() {
  const searchParams = useSearchParams();

  const [step, setStep] = useState<1 | 2 | 3>(1);
  const [direction, setDirection] = useState(1);

  const [servizio, setServizio] = useState("Ristrutturazione Completa");
  const [luogo, setLuogo] = useState("");
  const [superficie, setSuperficie] = useState("");
  const [tempi, setTempi] = useState("Entro 3 mesi");
  const [budget, setBudget] = useState("Preferisco non specificarlo ora");
  const [descrizione, setDescrizione] = useState("");
  const [nome, setNome] = useState("");
  const [email, setEmail] = useState("");
  const [telefono, setTelefono] = useState("");
  const [privacy, setPrivacy] = useState(false);
  const [honeypot, setHoneypot] = useState("");

  const [fieldErrors, setFieldErrors] = useState<Record<string, string>>({});
  const [formStatus, setFormStatus] = useState<
    "idle" | "submitting" | "success" | "error"
  >("idle");
  const [errorMessage, setErrorMessage] = useState("");

  // Pre-fill seamlessly if arriving from the Estimator or Service page
  useEffect(() => {
    const paramServizio = searchParams.get("servizio");
    const paramMq = searchParams.get("mq");
    const paramFinitura = searchParams.get("finitura");

    if (paramServizio) {
      const matched = SERVICE_OPTIONS.find(
        (s) => s.value.toLowerCase() === paramServizio.toLowerCase()
      );
      if (matched) setServizio(matched.value);
    }
    if (paramMq && /^\d+$/.test(paramMq)) {
      setSuperficie(paramMq);
    }
    if (paramFinitura) {
      setDescrizione((prev) =>
        prev
          ? prev
          : `Interessato a livello di finitura "${paramFinitura}" (stima calcolata dal sito).`
      );
    }
  }, [searchParams]);

  const clearError = (field: string) => {
    setFieldErrors((prev) => {
      if (!prev[field]) return prev;
      const next = { ...prev };
      delete next[field];
      return next;
    });
  };

  const validateStep1 = () => {
    const errors: Record<string, string> = {};
    if (!servizio) errors.servizio = "Seleziona una tipologia di intervento.";
    if (!luogo.trim()) {
      errors.luogo = "Indica il comune dell'intervento (es. Treviglio, Bergamo).";
    }
    setFieldErrors(errors);
    return Object.keys(errors).length === 0;
  };

  const validateStep2 = () => {
    const errors: Record<string, string> = {};
    if (!descrizione.trim() || descrizione.trim().length < 10) {
      errors.descrizione =
        "Aggiungi almeno una breve descrizione del progetto (min. 10 caratteri).";
    }
    setFieldErrors(errors);
    return Object.keys(errors).length === 0;
  };

  const validateStep3 = () => {
    const errors: Record<string, string> = {};
    if (!nome.trim()) errors.nome = "Inserisci il tuo nome e cognome.";
    if (!email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      errors.email = "Inserisci un indirizzo email valido (es. nome@dominio.it).";
    }
    const digits = telefono.replace(/\D/g, "");
    if (digits.length < 8) {
      errors.telefono =
        "Inserisci un numero di telefono valido per fissare il sopralluogo.";
    }
    if (!privacy) {
      errors.privacy = "Per inviare la richiesta accetta l'informativa privacy.";
    }
    setFieldErrors(errors);
    return Object.keys(errors).length === 0;
  };

  const goNext = () => {
    if (step === 1 && validateStep1()) {
      setDirection(1);
      setStep(2);
    } else if (step === 2 && validateStep2()) {
      setDirection(1);
      setStep(3);
    }
  };

  const goBack = () => {
    setDirection(-1);
    setFieldErrors({});
    if (step === 2) setStep(1);
    if (step === 3) setStep(2);
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!validateStep3()) return;
    if (honeypot) return;

    setFormStatus("submitting");
    setErrorMessage("");

    const payload = new FormData();
    payload.append("nome", nome.trim());
    payload.append("email", email.trim());
    payload.append("telefono", telefono.trim());
    payload.append("luogo", luogo.trim());
    payload.append("servizio", servizio);
    payload.append("superficie", superficie ? `${superficie} mq` : "Non specificata");
    payload.append("tempi", tempi);
    payload.append("budget", budget);
    payload.append("descrizione", descrizione.trim());
    payload.append("privacy", "Accettata");
    payload.append("_subject", `Nuova richiesta preventivo FCR Casa — ${servizio} (${luogo})`);

    try {
      const response = await fetch("https://formsubmit.co/ajax/info@fcrcasa.it", {
        method: "POST",
        body: payload,
      });

      if (response.ok) {
        setFormStatus("success");

        // Preserve existing Google Ads conversion + GTM high-ticket lead tracking
        const w = window as unknown as {
          gtag?: (...args: unknown[]) => void;
          dataLayer?: Record<string, unknown>[];
        };

        if (typeof window !== "undefined" && w.gtag) {
          w.gtag("event", "conversion", {
            send_to: "AW-17891410405/2AcsCN_fh-obEOWDpdNC",
          });
        }

        if (typeof window !== "undefined") {
          w.dataLayer = w.dataLayer || [];
          w.dataLayer.push({
            event: "form_submission_leads",
            lead_type: "high_ticket",
            service_type: servizio,
          });
        }
      } else {
        setFormStatus("error");
        const data = await response.json().catch(() => ({}));
        setErrorMessage(
          data.message ||
            "Si è verificato un problema durante l'invio. Puoi riprovare o chiamarci direttamente."
        );
      }
    } catch {
      setFormStatus("error");
      setErrorMessage(
        "Errore di connessione. Controlla la rete e riprova oppure chiama direttamente Lorenzo Fontana."
      );
    }
  };

  const progressPct = formStatus === "success" ? 100 : (step / 3) * 100;

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
      {/* Left Main Card: Guided 3-Step Flow */}
      <div className="lg:col-span-8 bg-white border border-stone-300 p-6 sm:p-10 lg:p-12">
        {/* Progress Header */}
        {formStatus !== "success" && (
          <div className="mb-8">
            <div className="flex items-center justify-between font-mono text-xs uppercase tracking-[0.14em] text-stone-600 mb-3">
              <span>
                Passo {step} di 3 —{" "}
                {step === 1
                  ? "Tipo di intervento"
                  : step === 2
                  ? "Dettagli progetto"
                  : "I tuoi recapiti"}
              </span>
              <span className="text-terracotta font-semibold">{step}/3</span>
            </div>
            <div className="h-[3px] w-full bg-stone-200 overflow-hidden">
              <motion.div
                className="h-full bg-terracotta"
                initial={false}
                animate={{ width: `${progressPct}%` }}
                transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
              />
            </div>
          </div>
        )}

        {/* Peak-End Success State */}
        {formStatus === "success" ? (
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.35 }}
            className="py-4 space-y-6"
          >
            <div className="w-12 h-12 bg-terracotta-light text-terracotta flex items-center justify-center">
              <CheckCircle2 size={26} />
            </div>
            <div>
              <p className="font-mono text-xs uppercase tracking-[0.16em] text-terracotta mb-2">
                Richiesta ricevuta
              </p>
              <h2 className="font-serif text-3xl sm:text-4xl text-stone-900 leading-tight">
                Grazie {nome.split(" ")[0]}, abbiamo preso in carico il tuo progetto.
              </h2>
              <p className="text-base text-stone-600 leading-relaxed mt-3">
                {SITE.founder} esaminerà la tua richiesta e ti ricontatterà entro{" "}
                <strong className="text-stone-900">24 ore lavorative</strong> per
                concordare il sopralluogo gratuito a{" "}
                <strong className="text-stone-900">{luogo}</strong>.
              </p>
            </div>

            <dl className="bg-stone-100 border border-stone-300 p-5 grid grid-cols-1 sm:grid-cols-3 gap-4 text-sm">
              <div>
                <dt className="font-mono text-[10px] uppercase tracking-[0.14em] text-stone-500">
                  Intervento
                </dt>
                <dd className="font-medium text-stone-900 mt-1">{servizio}</dd>
              </div>
              <div>
                <dt className="font-mono text-[10px] uppercase tracking-[0.14em] text-stone-500">
                  Località
                </dt>
                <dd className="font-medium text-stone-900 mt-1">{luogo}</dd>
              </div>
              <div>
                <dt className="font-mono text-[10px] uppercase tracking-[0.14em] text-stone-500">
                  Tempistiche
                </dt>
                <dd className="font-medium text-stone-900 mt-1">{tempi}</dd>
              </div>
            </dl>

            <div className="flex flex-col sm:flex-row gap-3 pt-2">
              <a
                href={SITE.phoneHref}
                className="inline-flex items-center justify-center gap-2 bg-stone-900 text-stone-50 px-6 py-3.5 text-xs font-semibold uppercase tracking-[0.14em] min-h-[48px]"
              >
                <Phone size={15} />
                Chiama {SITE.phoneDisplay}
              </a>
              <a
                href={SITE.whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 border border-stone-900 text-stone-900 px-6 py-3.5 text-xs font-semibold uppercase tracking-[0.14em] min-h-[48px]"
              >
                <MessageCircle size={15} />
                Scrivici su WhatsApp
              </a>
            </div>
          </motion.div>
        ) : (
          <form onSubmit={handleSubmit} noValidate>
            {/* Honeypot */}
            <div className="hidden" aria-hidden="true">
              <input
                type="text"
                name="_gotcha"
                tabIndex={-1}
                autoComplete="off"
                value={honeypot}
                onChange={(e) => setHoneypot(e.target.value)}
              />
            </div>

            {formStatus === "error" && (
              <div
                role="alert"
                className="mb-6 p-4 bg-red-50 border border-red-300 text-red-900 text-sm"
              >
                {errorMessage}
              </div>
            )}

            <AnimatePresence mode="wait" initial={false}>
              {step === 1 && (
                <motion.div
                  key="step-1"
                  initial={{ opacity: 0, x: direction * 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: direction * -20 }}
                  transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
                  className="space-y-8"
                >
                  <div>
                    <h2 className="font-serif text-3xl sm:text-4xl text-stone-900 leading-tight">
                      Raccontaci il tuo progetto.
                    </h2>
                    <p className="text-sm sm:text-base text-stone-600 mt-2">
                      Scegli la tipologia di lavoro e indica il comune: ci vogliono
                      meno di 60 secondi.
                    </p>
                  </div>

                  {/* Selectable Architectural Cards */}
                  <div>
                    <span className="block text-sm font-medium text-stone-900 mb-3">
                      Che tipo di intervento devi realizzare?{" "}
                      <span className="text-terracotta">*</span>
                    </span>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                      {SERVICE_OPTIONS.map((opt) => {
                        const Icon = opt.icon;
                        const selected = servizio === opt.value;
                        return (
                          <button
                            key={opt.value}
                            type="button"
                            onClick={() => {
                              setServizio(opt.value);
                              clearError("servizio");
                            }}
                            aria-pressed={selected}
                            className={`relative text-left p-5 border transition-all min-h-[108px] flex flex-col justify-between gap-3 ${
                              selected
                                ? "border-terracotta bg-terracotta-light/40 ring-1 ring-terracotta"
                                : "border-stone-300 bg-stone-50/50 hover:border-stone-900"
                            }`}
                          >
                            <div className="flex items-center justify-between">
                              <Icon
                                size={22}
                                className={
                                  selected ? "text-terracotta" : "text-stone-700"
                                }
                                strokeWidth={1.6}
                              />
                              {selected && (
                                <span className="w-6 h-6 rounded-full bg-terracotta text-white flex items-center justify-center">
                                  <Check size={14} strokeWidth={2.5} />
                                </span>
                              )}
                            </div>
                            <div>
                              <span className="block font-medium text-base text-stone-900">
                                {opt.title}
                              </span>
                              <span className="block text-xs text-stone-600 mt-1 leading-relaxed">
                                {opt.subtitle}
                              </span>
                            </div>
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  {/* Location Input */}
                  <div>
                    <label
                      htmlFor="luogo"
                      className="block text-sm font-medium text-stone-900 mb-2"
                    >
                      Comune e provincia dell&apos;intervento{" "}
                      <span className="text-terracotta">*</span>
                    </label>
                    <input
                      id="luogo"
                      name="luogo"
                      type="text"
                      autoComplete="address-level2"
                      value={luogo}
                      onChange={(e) => {
                        setLuogo(e.target.value);
                        clearError("luogo");
                      }}
                      placeholder="Es. Treviglio (BG), Bergamo, Brignano Gera d'Adda..."
                      className={`w-full px-4 py-3.5 text-base bg-white border text-stone-900 placeholder:text-stone-400 transition-colors min-h-[48px] ${
                        fieldErrors.luogo
                          ? "border-red-600"
                          : "border-stone-400 focus:border-stone-900"
                      }`}
                    />
                    {fieldErrors.luogo && (
                      <p role="alert" className="text-xs text-red-700 mt-1.5">
                        {fieldErrors.luogo}
                      </p>
                    )}
                  </div>

                  <button
                    type="button"
                    onClick={goNext}
                    className="group w-full sm:w-auto inline-flex items-center justify-center gap-2.5 bg-terracotta hover:bg-terracotta-hover active:scale-[0.98] text-stone-50 px-8 py-4 text-xs font-semibold uppercase tracking-[0.14em] transition-all min-h-[52px]"
                  >
                    Continua al passo 2
                    <ArrowRight
                      size={15}
                      className="transition-transform group-hover:translate-x-1"
                    />
                  </button>
                </motion.div>
              )}

              {step === 2 && (
                <motion.div
                  key="step-2"
                  initial={{ opacity: 0, x: direction * 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: direction * -20 }}
                  transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
                  className="space-y-7"
                >
                  <div>
                    <h2 className="font-serif text-3xl sm:text-4xl text-stone-900 leading-tight">
                      Qualche dettaglio in più.
                    </h2>
                    <p className="text-sm sm:text-base text-stone-600 mt-2">
                      Ci aiuta a preparare il sopralluogo con le competenze giuste.
                    </p>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div>
                      <label
                        htmlFor="superficie"
                        className="block text-sm font-medium text-stone-900 mb-2"
                      >
                        Superficie approssimativa (mq)
                      </label>
                      <input
                        id="superficie"
                        name="superficie"
                        type="number"
                        inputMode="numeric"
                        min={0}
                        value={superficie}
                        onChange={(e) => setSuperficie(e.target.value)}
                        placeholder="Es. 120"
                        className="w-full px-4 py-3.5 text-base bg-white border border-stone-400 focus:border-stone-900 text-stone-900 min-h-[48px]"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="budget"
                        className="block text-sm font-medium text-stone-900 mb-2"
                      >
                        Budget indicativo (opzionale)
                      </label>
                      <select
                        id="budget"
                        name="budget"
                        value={budget}
                        onChange={(e) => setBudget(e.target.value)}
                        className="w-full px-4 py-3.5 text-base bg-white border border-stone-400 focus:border-stone-900 text-stone-900 min-h-[48px]"
                      >
                        {BUDGET_OPTIONS.map((opt) => (
                          <option key={opt} value={opt}>
                            {opt}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>

                  <div>
                    <span className="block text-sm font-medium text-stone-900 mb-2.5">
                      Quando vorresti iniziare i lavori?
                    </span>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                      {TIMELINE_OPTIONS.map((opt) => {
                        const selected = tempi === opt;
                        return (
                          <button
                            key={opt}
                            type="button"
                            onClick={() => setTempi(opt)}
                            aria-pressed={selected}
                            className={`px-4 py-3 text-sm font-medium border text-left transition-colors min-h-[46px] ${
                              selected
                                ? "bg-stone-900 text-stone-50 border-stone-900"
                                : "bg-stone-50 text-stone-700 border-stone-300 hover:border-stone-900"
                            }`}
                          >
                            {opt}
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="descrizione"
                      className="block text-sm font-medium text-stone-900 mb-2"
                    >
                      Descrivi brevemente cosa vuoi realizzare{" "}
                      <span className="text-terracotta">*</span>
                    </label>
                    <textarea
                      id="descrizione"
                      name="descrizione"
                      rows={4}
                      value={descrizione}
                      onChange={(e) => {
                        setDescrizione(e.target.value);
                        clearError("descrizione");
                      }}
                      placeholder="Es. Ristrutturazione completa di un appartamento di 110 mq con rifacimento impianti, due bagni e pavimenti..."
                      className={`w-full px-4 py-3 text-base bg-white border text-stone-900 placeholder:text-stone-400 resize-y ${
                        fieldErrors.descrizione
                          ? "border-red-600"
                          : "border-stone-400 focus:border-stone-900"
                      }`}
                    />
                    {fieldErrors.descrizione && (
                      <p role="alert" className="text-xs text-red-700 mt-1.5">
                        {fieldErrors.descrizione}
                      </p>
                    )}
                  </div>

                  <div className="flex flex-col-reverse sm:flex-row items-stretch sm:items-center justify-between gap-3 pt-2">
                    <button
                      type="button"
                      onClick={goBack}
                      className="inline-flex items-center justify-center gap-2 border border-stone-400 hover:border-stone-900 text-stone-900 px-6 py-3.5 text-xs font-semibold uppercase tracking-[0.14em] min-h-[48px]"
                    >
                      <ArrowLeft size={15} />
                      Indietro
                    </button>

                    <button
                      type="button"
                      onClick={goNext}
                      className="group inline-flex items-center justify-center gap-2.5 bg-terracotta hover:bg-terracotta-hover active:scale-[0.98] text-stone-50 px-8 py-4 text-xs font-semibold uppercase tracking-[0.14em] transition-all min-h-[52px]"
                    >
                      Ultimo passo
                      <ArrowRight
                        size={15}
                        className="transition-transform group-hover:translate-x-1"
                      />
                    </button>
                  </div>
                </motion.div>
              )}

              {step === 3 && (
                <motion.div
                  key="step-3"
                  initial={{ opacity: 0, x: direction * 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: direction * -20 }}
                  transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
                  className="space-y-6"
                >
                  <div>
                    <h2 className="font-serif text-3xl sm:text-4xl text-stone-900 leading-tight">
                      Dove possiamo ricontattarti?
                    </h2>
                    <p className="text-sm sm:text-base text-stone-600 mt-2">
                      Nessun call center: ti risponde direttamente Lorenzo Fontana
                      entro 24 ore lavorative.
                    </p>
                  </div>

                  <div>
                    <label
                      htmlFor="nome"
                      className="block text-sm font-medium text-stone-900 mb-2"
                    >
                      Nome e cognome <span className="text-terracotta">*</span>
                    </label>
                    <input
                      id="nome"
                      name="nome"
                      type="text"
                      autoComplete="name"
                      value={nome}
                      onChange={(e) => {
                        setNome(e.target.value);
                        clearError("nome");
                      }}
                      placeholder="Es. Marco Rossi"
                      className={`w-full px-4 py-3.5 text-base bg-white border text-stone-900 min-h-[48px] ${
                        fieldErrors.nome
                          ? "border-red-600"
                          : "border-stone-400 focus:border-stone-900"
                      }`}
                    />
                    {fieldErrors.nome && (
                      <p role="alert" className="text-xs text-red-700 mt-1.5">
                        {fieldErrors.nome}
                      </p>
                    )}
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div>
                      <label
                        htmlFor="telefono"
                        className="block text-sm font-medium text-stone-900 mb-2"
                      >
                        Telefono <span className="text-terracotta">*</span>
                      </label>
                      <input
                        id="telefono"
                        name="telefono"
                        type="tel"
                        autoComplete="tel"
                        value={telefono}
                        onChange={(e) => {
                          setTelefono(e.target.value);
                          clearError("telefono");
                        }}
                        placeholder="Es. 348 123 4567"
                        className={`w-full px-4 py-3.5 text-base bg-white border text-stone-900 min-h-[48px] ${
                          fieldErrors.telefono
                            ? "border-red-600"
                            : "border-stone-400 focus:border-stone-900"
                        }`}
                      />
                      {fieldErrors.telefono && (
                        <p role="alert" className="text-xs text-red-700 mt-1.5">
                          {fieldErrors.telefono}
                        </p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="email"
                        className="block text-sm font-medium text-stone-900 mb-2"
                      >
                        Email <span className="text-terracotta">*</span>
                      </label>
                      <input
                        id="email"
                        name="email"
                        type="email"
                        autoComplete="email"
                        value={email}
                        onChange={(e) => {
                          setEmail(e.target.value);
                          clearError("email");
                        }}
                        placeholder="Es. marco.rossi@email.it"
                        className={`w-full px-4 py-3.5 text-base bg-white border text-stone-900 min-h-[48px] ${
                          fieldErrors.email
                            ? "border-red-600"
                            : "border-stone-400 focus:border-stone-900"
                        }`}
                      />
                      {fieldErrors.email && (
                        <p role="alert" className="text-xs text-red-700 mt-1.5">
                          {fieldErrors.email}
                        </p>
                      )}
                    </div>
                  </div>

                  <div>
                    <label className="flex items-start gap-3 cursor-pointer">
                      <input
                        type="checkbox"
                        checked={privacy}
                        onChange={(e) => {
                          setPrivacy(e.target.checked);
                          clearError("privacy");
                        }}
                        className="mt-1 w-5 h-5 accent-terracotta shrink-0"
                      />
                      <span className="text-xs sm:text-sm text-stone-700 leading-relaxed">
                        Ho letto la{" "}
                        <Link
                          href="/privacy-policy"
                          className="underline text-stone-900 hover:text-terracotta"
                        >
                          Privacy Policy
                        </Link>{" "}
                        e acconsento al trattamento dei dati per ricevere risposta
                        alla mia richiesta di preventivo.{" "}
                        <span className="text-terracotta">*</span>
                      </span>
                    </label>
                    {fieldErrors.privacy && (
                      <p role="alert" className="text-xs text-red-700 mt-1.5">
                        {fieldErrors.privacy}
                      </p>
                    )}
                  </div>

                  <div className="flex flex-col-reverse sm:flex-row items-stretch sm:items-center justify-between gap-3 pt-2">
                    <button
                      type="button"
                      onClick={goBack}
                      className="inline-flex items-center justify-center gap-2 border border-stone-400 hover:border-stone-900 text-stone-900 px-6 py-3.5 text-xs font-semibold uppercase tracking-[0.14em] min-h-[48px]"
                    >
                      <ArrowLeft size={15} />
                      Indietro
                    </button>

                    <button
                      type="submit"
                      disabled={formStatus === "submitting"}
                      className="group inline-flex items-center justify-center gap-2.5 bg-terracotta hover:bg-terracotta-hover active:scale-[0.98] disabled:opacity-60 text-stone-50 px-8 py-4 text-xs font-semibold uppercase tracking-[0.14em] transition-all min-h-[52px]"
                    >
                      {formStatus === "submitting"
                        ? "Invio in corso..."
                        : "Invia richiesta gratuita"}
                      <ArrowRight size={15} />
                    </button>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </form>
        )}
      </div>

      {/* Right Sidebar: Direct Reassurance & Human Contact */}
      <aside className="lg:col-span-4 space-y-6">
        <div className="bg-stone-200 border border-stone-300 p-7 lg:p-8 space-y-6">
          <div className="flex items-center gap-4">
            <div
              className="w-14 h-14 bg-stone-900 text-stone-50 font-serif text-xl flex items-center justify-center shrink-0"
              aria-hidden="true"
            >
              LF
            </div>
            <div>
              <p className="font-serif text-xl text-stone-900 leading-tight">
                {SITE.founder}
              </p>
              <p className="text-xs text-stone-600 mt-0.5">
                Fondatore &amp; Referente Cantieri · FCR Casa
              </p>
            </div>
          </div>

          <div className="space-y-3 pt-4 border-t border-stone-300 text-sm">
            <a
              href={SITE.phoneHref}
              className="flex items-center gap-3 text-stone-900 font-mono text-base font-semibold hover:text-terracotta transition-colors min-h-[44px]"
            >
              <Phone size={18} className="text-terracotta shrink-0" />
              {SITE.phoneDisplay}
            </a>
            <a
              href={SITE.emailHref}
              className="flex items-center gap-3 text-stone-700 hover:text-stone-900 transition-colors"
            >
              <Mail size={17} className="text-terracotta shrink-0" />
              {SITE.email}
            </a>
            <p className="flex items-start gap-3 text-stone-700">
              <MapPin size={17} className="text-terracotta shrink-0 mt-0.5" />
              <span>
                {SITE.address.street}, {SITE.address.postalCode}{" "}
                {SITE.address.city} ({SITE.address.province})
              </span>
            </p>
            <p className="flex items-center gap-3 text-stone-700">
              <Clock size={17} className="text-terracotta shrink-0" />
              <span>{SITE.hours}</span>
            </p>
          </div>

          <ul className="space-y-2.5 pt-4 border-t border-stone-300 text-xs sm:text-sm text-stone-700">
            <li className="flex items-center gap-2.5">
              <Check size={16} className="text-terracotta shrink-0" />
              Risposta diretta entro 24 ore lavorative
            </li>
            <li className="flex items-center gap-2.5">
              <Check size={16} className="text-terracotta shrink-0" />
              Sopralluogo gratuito in provincia di Bergamo
            </li>
            <li className="flex items-center gap-2.5">
              <Check size={16} className="text-terracotta shrink-0" />
              Computo metrico chiaro senza impegno
            </li>
          </ul>
        </div>
      </aside>
    </div>
  );
}
