import { useId, useState } from "react";
import { Link } from "react-router-dom";
import { ArrowRight, Check, ExternalLink } from "lucide-react";
import SectionTitle from "@/components/ui/SectionTitle";
import { useScrollAnimation } from "@/hooks/useScrollAnimation";
import {
  ARCHECOMPTA_APP_URL, trustBadges, dashboardPreview, reasons, features, steps,
  audiences, companyPlans, firmPlans, securityPoints, type Plan,
} from "@/data/archecompta";

const DEMO_LINK = "/contact?sujet=archecompta";

/** Lien sortant vers l'application : nouvel onglet, sans accès à window.opener ni referrer. */
function AppLink({ className, children }: { className: string; children: React.ReactNode }) {
  return (
    <a
      href={ARCHECOMPTA_APP_URL}
      target="_blank"
      rel="noopener noreferrer"
      className={className}
      aria-label="Accéder à l'application ArcheCompta (s'ouvre dans un nouvel onglet)"
    >
      {children}
    </a>
  );
}

function Reveal({ children, className = "", delay = 0 }: { children: React.ReactNode; className?: string; delay?: number }) {
  const { ref, isInView } = useScrollAnimation<HTMLDivElement>();
  return (
    <div
      ref={ref}
      className={`transition-all duration-700 motion-reduce:transition-none ${isInView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8 motion-reduce:opacity-100 motion-reduce:translate-y-0"} ${className}`}
      style={{ transitionDelay: `${delay}ms` }}
    >
      {children}
    </div>
  );
}

function Hero() {
  return (
    <section className="relative overflow-hidden pt-[130px] lg:pt-[160px] pb-16 lg:pb-24">
      <div className="absolute inset-0 page-gradient" aria-hidden="true" />
      <div className="absolute -right-24 -top-24 w-96 h-96 rounded-full bg-accent/10 blur-3xl" aria-hidden="true" />

      <div className="container-xl relative z-10">
        <nav aria-label="Fil d'Ariane" className="flex flex-wrap items-center gap-2 text-white/60 text-sm mb-8">
          <Link to="/" className="hover:text-white transition-colors">Accueil</Link>
          <span aria-hidden="true">/</span>
          <Link to="/solutions" className="hover:text-white transition-colors">Solutions</Link>
          <span aria-hidden="true">/</span>
          <span className="text-white font-medium" aria-current="page">ArcheCompta</span>
        </nav>

        <div className="grid lg:grid-cols-[1.15fr_0.85fr] gap-10 lg:gap-14 items-center">
          <div className="space-y-6">
            <span className="inline-flex items-center gap-2 rounded-full border border-white/25 bg-white/10 px-4 py-1.5 text-xs font-semibold text-white">
              <span className="w-2 h-2 rounded-full bg-emerald-400" aria-hidden="true" />
              Disponible — Côte d'Ivoire
            </span>

            <div className="flex items-center gap-4">
              <span className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-accent font-display text-2xl font-bold text-primary-dark" aria-hidden="true">
                A
              </span>
              <h1 className="font-display text-4xl lg:text-[52px] font-bold text-white leading-tight">ArcheCompta</h1>
            </div>

            <p className="font-display text-lg lg:text-xl text-accent">
              La comptabilité de votre entreprise, archivée, sécurisée et toujours accessible.
            </p>
            <p className="text-white/80 text-base lg:text-lg leading-relaxed max-w-xl">
              Plateforme SaaS Web &amp; Mobile qui digitalise l'archivage, la validation et le suivi de vos pièces
              comptables — en toute collaboration avec votre expert-comptable.
            </p>

            <div className="flex flex-col sm:flex-row gap-3 pt-2">
              <Link to={DEMO_LINK} className="btn-secondary">Demander une démo</Link>
              <a href="#tarifs" className="btn-outline">Voir les tarifs</a>
            </div>
          </div>

          <div className="w-full max-w-md mx-auto lg:mx-0 lg:justify-self-end rounded-2xl border border-white/15 bg-white/10 p-6 backdrop-blur-sm shadow-2xl">
            <div className="flex items-center justify-between mb-5">
              <span className="font-semibold text-white">Tableau de bord</span>
              <span className="text-xs text-white/60">Exercice 2026</span>
            </div>
            <ul className="space-y-3" aria-label="Aperçu du tableau de bord (exemple)">
              {dashboardPreview.map((row) => (
                <li key={row.label} className="flex items-center justify-between gap-3 rounded-xl bg-white/10 px-4 py-3">
                  <span className="text-sm text-white/80">{row.label}</span>
                  <span className={`font-semibold whitespace-nowrap ${row.positive ? "text-emerald-300" : "text-white"}`}>{row.value}</span>
                </li>
              ))}
            </ul>
            <p className="mt-4 text-[11px] text-white/50">Données d'illustration</p>
          </div>
        </div>

        <ul className="mt-12 pt-8 border-t border-white/15 flex flex-wrap gap-3" aria-label="Normes et compatibilités">
          {trustBadges.map((b) => (
            <li key={b} className="rounded-full bg-white/10 px-4 py-2 text-xs sm:text-sm font-medium text-white/85">{b}</li>
          ))}
        </ul>
      </div>
    </section>
  );
}

function Reasons() {
  return (
    <section id="pourquoi" className="section-padding bg-white scroll-mt-24">
      <div className="container-xl">
        <SectionTitle label="Pourquoi ArcheCompta" title="Trois problèmes réglés, un seul outil" />
        <div className="grid md:grid-cols-3 gap-6">
          {reasons.map(({ icon: Icon, title, text }, i) => (
            <Reveal key={title} delay={i * 100}>
              <article className={`h-full rounded-2xl border border-gray-200 bg-white p-7 border-t-4 ${i === 1 ? "border-t-secondary" : "border-t-primary"} transition-all duration-300 hover:-translate-y-1 hover:shadow-card-hover`}>
                <Icon className={`w-8 h-8 ${i === 1 ? "text-secondary" : "text-primary"}`} aria-hidden="true" />
                <h3 className="font-display text-xl font-semibold text-dark mt-4 mb-2">{title}</h3>
                <p className="text-body text-sm leading-relaxed">{text}</p>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

function Features() {
  return (
    <section id="fonctionnalites" className="section-padding bg-offwhite scroll-mt-24">
      <div className="container-xl">
        <SectionTitle label="Fonctionnalités" title="Tout ce qu'il faut pour une comptabilité sans friction" />
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {features.map(({ icon: Icon, title, text }, i) => (
            <Reveal key={title} delay={(i % 4) * 80}>
              <article className="h-full rounded-2xl border border-gray-200 bg-white p-6 transition-all duration-300 hover:border-primary/40 hover:shadow-card">
                <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-primary/10">
                  <Icon className="w-5 h-5 text-primary" aria-hidden="true" />
                </span>
                <h3 className="font-semibold text-dark mt-4 mb-2">{title}</h3>
                <p className="text-body text-sm leading-relaxed">{text}</p>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

function Steps() {
  return (
    <section className="section-padding bg-white">
      <div className="container-xl">
        <SectionTitle label="Comment ça marche" title="Du scan de la pièce au rapport final" />
        <ol className="relative grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
          <span className="hidden lg:block absolute top-6 left-[12%] right-[12%] h-0.5 bg-primary/15" aria-hidden="true" />
          {steps.map((s, i) => (
            <li key={s.title} className="relative flex flex-col items-center text-center gap-3">
              <span className={`relative z-10 flex h-12 w-12 items-center justify-center rounded-full font-display text-lg font-bold text-white ${i === steps.length - 1 ? "bg-secondary" : "bg-primary"}`}>
                {i + 1}
              </span>
              <h3 className="font-semibold text-dark">{s.title}</h3>
              <p className="text-body text-sm leading-relaxed max-w-[240px]">{s.text}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

function Audiences() {
  return (
    <section className="section-padding bg-offwhite">
      <div className="container-xl">
        <SectionTitle label="Pensé pour deux usages" title="Que vous soyez une entreprise ou un cabinet" />
        <div className="grid md:grid-cols-2 gap-6">
          {audiences.map((a, i) => (
            <Reveal key={a.tag} delay={i * 120}>
              <article className="h-full rounded-2xl border border-gray-200 bg-white p-8">
                <span className={`inline-block rounded-full px-3 py-1 text-xs font-semibold uppercase tracking-wider ${i === 0 ? "bg-primary/10 text-primary" : "bg-secondary/10 text-secondary"}`}>
                  {a.tag}
                </span>
                <h3 className="font-display text-xl lg:text-2xl font-semibold text-dark mt-5 mb-4">{a.title}</h3>
                <ul className="space-y-3">
                  {a.points.map((p) => (
                    <li key={p} className="flex items-start gap-3 text-sm text-body leading-relaxed">
                      <Check className="w-4 h-4 text-accent-dark shrink-0 mt-0.5" aria-hidden="true" />
                      <span>{p}</span>
                    </li>
                  ))}
                </ul>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

function PlanCard({ plan }: { plan: Plan }) {
  const dark = plan.highlight === "dark";
  const popular = plan.highlight === "popular";
  return (
    <li
      className={`relative flex flex-col gap-2 rounded-2xl p-6 border ${
        dark ? "bg-primary-dark border-primary-dark text-white"
        : popular ? "bg-white border-2 border-secondary"
        : plan.highlight === "outline" ? "bg-white border-2 border-primary"
        : "bg-white border-gray-200"
      }`}
    >
      {popular && (
        <span className="absolute -top-3 left-5 rounded-full bg-secondary px-3 py-1 text-[11px] font-bold tracking-wide text-white">POPULAIRE</span>
      )}
      <h3 className={`font-semibold text-lg ${dark ? "text-white" : "text-dark"}`}>{plan.name}</h3>
      <p className={`font-display text-2xl font-bold ${dark ? "text-accent" : popular ? "text-secondary" : "text-primary"}`}>
        {plan.price} <span className={`text-xs font-medium ${dark ? "text-white/60" : "text-gray-500"}`}>{plan.period}</span>
      </p>
      <p className={`text-sm ${dark ? "text-white/75" : "text-body"}`}>{plan.details}</p>
    </li>
  );
}

function Pricing() {
  const [tab, setTab] = useState<"entreprise" | "cabinet">("entreprise");
  const baseId = useId();
  const tabs = [
    { key: "entreprise" as const, label: "Entreprises" },
    { key: "cabinet" as const, label: "Cabinets comptables" },
  ];

  const onKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "ArrowRight" || e.key === "ArrowLeft") {
      e.preventDefault();
      const next = tab === "entreprise" ? "cabinet" : "entreprise";
      setTab(next);
      document.getElementById(`${baseId}-tab-${next}`)?.focus();
    }
  };

  return (
    <section id="tarifs" className="section-padding bg-white scroll-mt-24">
      <div className="container-xl">
        <SectionTitle label="Tarifs" title="Une offre adaptée à chaque étape de votre croissance" />
        <p className="text-body text-center max-w-2xl mx-auto -mt-6 mb-10">
          Abonnement avec quota de pièces et d'utilisateurs pour les entreprises. Paiement unique pour le suivi client des cabinets.
        </p>

        <div role="tablist" aria-label="Type d'offre" className="flex justify-center gap-2 mb-10" onKeyDown={onKeyDown}>
          {tabs.map((t) => {
            const active = tab === t.key;
            return (
              <button
                key={t.key}
                id={`${baseId}-tab-${t.key}`}
                type="button"
                role="tab"
                aria-selected={active}
                aria-controls={`${baseId}-panel-${t.key}`}
                tabIndex={active ? 0 : -1}
                onClick={() => setTab(t.key)}
                className={`rounded-full px-5 sm:px-6 py-2.5 text-sm font-semibold border transition-colors ${
                  active ? "bg-primary border-primary text-white" : "bg-white border-primary/20 text-primary hover:bg-primary/5"
                }`}
              >
                {t.label}
              </button>
            );
          })}
        </div>

        {tab === "entreprise" ? (
          <div role="tabpanel" id={`${baseId}-panel-entreprise`} aria-labelledby={`${baseId}-tab-entreprise`}>
            <ul className="grid sm:grid-cols-2 lg:grid-cols-5 gap-4 pt-3">
              {companyPlans.map((p) => <PlanCard key={p.name} plan={p} />)}
            </ul>
          </div>
        ) : (
          <div role="tabpanel" id={`${baseId}-panel-cabinet`} aria-labelledby={`${baseId}-tab-cabinet`}>
            <ul className="grid sm:grid-cols-3 gap-5 max-w-4xl mx-auto pt-3">
              {firmPlans.map((p) => <PlanCard key={p.name} plan={p} />)}
            </ul>
            <p className="text-body text-sm text-center mt-6 max-w-2xl mx-auto">
              Un cabinet souscrit d'abord une offre Entreprise pour sa propre gestion ; le suivi des clients est alors inclus
              gratuitement sur la même période.
            </p>
          </div>
        )}

        <p className="text-body text-sm text-center mt-8">
          Paiement via Mobile Money, carte bancaire ou virement · Pièce additionnelle : 150 FCFA · Utilisateurs additionnels dès 4 900 FCFA
        </p>
        <div className="flex justify-center mt-8">
          <Link to={DEMO_LINK} className="btn-primary gap-2">
            Choisir mon offre <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </Link>
        </div>
      </div>
    </section>
  );
}

function Security() {
  return (
    <section className="bg-primary-dark py-12 lg:py-14" aria-label="Sécurité">
      <ul className="container-xl grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {securityPoints.map(({ icon: Icon, text }) => (
          <li key={text} className="flex items-start gap-3">
            <Icon className="w-6 h-6 text-accent shrink-0" aria-hidden="true" />
            <span className="text-sm text-white/85">{text}</span>
          </li>
        ))}
      </ul>
    </section>
  );
}

function FinalCta() {
  return (
    <section className="section-padding" style={{ background: "linear-gradient(120deg, #8B1A1A 0%, #5C0F8B 100%)" }}>
      <div className="container-sm text-center">
        <h2 className="font-display text-2xl lg:text-4xl font-bold text-white mb-4">Prêt à digitaliser votre comptabilité ?</h2>
        <p className="text-white/85 mb-8 leading-relaxed">
          Nos équipes vous accompagnent dans la mise en place d'ArcheCompta, du paramétrage de votre référentiel à la formation
          de vos équipes.
        </p>
        <div className="flex flex-col sm:flex-row gap-3 justify-center">
          <AppLink className="btn-secondary gap-2">
            Accéder à l'application <ExternalLink className="w-4 h-4" aria-hidden="true" />
          </AppLink>
          <Link to={DEMO_LINK} className="btn-outline">Nous contacter</Link>
        </div>
      </div>
    </section>
  );
}

export default function ArcheComptaPage() {
  return (
    <>
      <Hero />
      <Reasons />
      <Features />
      <Steps />
      <Audiences />
      <Pricing />
      <Security />
      <FinalCta />
    </>
  );
}
