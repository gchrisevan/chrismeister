"use client";

import React, { useState } from "react";
import {
  Github,
  Linkedin,
  Mail,
  Phone,
  MapPin,
  ArrowRight,
  Code2,
  Cloud,
  Church,
  Terminal,
  ChevronRight,
  ExternalLink,
  Users,
  CalendarDays,
  Database,
  Accessibility,
  Menu,
  X,
} from "lucide-react";

/**
 * Portfolio — GNAORE Chris Evan Amoa
 * Développeur Full-Stack & Fondateur de Chrismaney
 *
 * Stack réelle (adaptée depuis le CV) :
 * PHP / Laravel / MySQL / JavaScript / HTML5 / CSS3 / Bootstrap / Git
 *
 * Signature visuelle : une "carte terminal" dans le hero qui affiche
 * le profil comme un objet JSON qu'on découvre en train de s'écrire —
 * clin d'œil direct au métier (le code comme carte de visite).
 */

const NAV_LINKS = [
  { label: "Services", href: "#services" },
  { label: "À propos", href: "#apropos" },
  { label: "Stack", href: "#stack" },
  { label: "Chrismaney", href: "#chrismaney" },
  { label: "Expérience", href: "#experience" },
  { label: "Projets", href: "#projets" },
  { label: "Contact", href: "#contact" },
];

const SERVICES = [
  {
    icon: Code2,
    title: "Développement Web",
    text: "Sites vitrines, applications de gestion et interfaces sur mesure, pensés pour durer et faciles à maintenir.",
  },
  {
    icon: Cloud,
    title: "SaaS & Cloud",
    text: "Conception et déploiement de produits SaaS multi-clients, de l'architecture à la mise en production.",
  },
  {
    icon: Church,
    title: "Solutions Église",
    text: "Logiciels spécialisés pour communautés religieuses : membres, dons, événements, cultes — tout au même endroit.",
  },
];

const STATS = [
  { value: "2+", label: "ans d'expérience" },
  { value: "10+", label: "projets livrés" },
  { value: "3", label: "employeurs successifs" },
  { value: "1", label: "SaaS fondé" },
];

const STACK = [
  {
    title: "Frontend",
    items: ["HTML5", "CSS3", "JavaScript", "Bootstrap", "Blade (Laravel)"],
  },
  {
    title: "Backend",
    items: ["PHP (procédural & POO)", "Laravel 10", "API REST", "MySQL", "PDO"],
  },
  {
    title: "Outils & environnement",
    items: ["Git / GitLab / GitHub", "WampServer / XAMPP", "VS Code", "PowerShell"],
  },
  {
    title: "Design & process",
    items: ["Conception de bases de données", "Responsive design", "Documentation & procédures", "Support & formation utilisateurs"],
  },
];

const CHRISMANEY_FEATURES = [
  { icon: Users, title: "Gestion des membres", text: "Fiches, rôles, historique et suivi de chaque adhérent." },
  { icon: CalendarDays, title: "Événements & cultes", text: "Planification, présence et communication en un clic." },
  { icon: Database, title: "Base de données centralisée", text: "Multi-églises, cloisonnée et sécurisée par conception." },
  { icon: Accessibility, title: "Accessibilité", text: "Pensé pour des utilisateurs de tous niveaux techniques." },
];

const EXPERIENCE = [
  {
    period: "2025 — Présent",
    role: "Fondateur & Développeur principal",
    org: "Chrismaney (SaaS)",
    text: "Conception et développement d'une plateforme multi-tenant de gestion d'église : abonnements, paiements, tableau de bord Super Admin.",
  },
  {
    period: "Avril 2025 — Présent",
    role: "Chargé de la gestion des souscriptions et de la production",
    org: "MAECI — Mutuelle Autonome des Enseignants de Côte d'Ivoire",
    text: "Traitement des dossiers de souscription, suivi des adhésions et mise à jour des données de plusieurs milliers d'adhérents.",
  },
  {
    period: "Févr. 2024 — Avril 2025",
    role: "Développeur & Technicien de maintenance",
    org: "MAECI",
    text: "Développement et maintenance d'applications de gestion, assistance technique et amélioration continue des outils internes.",
  },
  {
    period: "Sept. 2022 — Déc. 2022",
    role: "Stagiaire école",
    org: "Ministère de la Culture et de la Francophonie",
    text: "Installation de postes, support technique et maintenance de base des équipements.",
  },
];

const PROJECTS = [
  {
    tag: "SaaS B2B",
    title: "Chrismaney",
    text: "Plateforme SaaS de gestion d'église : membres, dons, événements, abonnements et paiement automatisé.",
    stack: ["Laravel", "MySQL", "Blade", "API REST"],
  },
  {
    tag: "Freelance",
    title: "Application de Gestion RH",
    text: "Gestion des employés et des absences, génération de documents PDF, authentification des utilisateurs.",
    stack: ["PHP", "MySQL", "Bootstrap"],
  },
];

function SectionEyebrow({ children }) {
  return (
    <p className="text-xs font-semibold tracking-[0.2em] uppercase text-indigo-500 dark:text-indigo-400 mb-3">
      {children}
    </p>
  );
}

export default function Portfolio() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [sent, setSent] = useState(false);
  const [form, setForm] = useState({ email: "", message: "" });

  const [sending, setSending] = useState(false);
const [error, setError] = useState(false);

const handleSubmit = async (e) => {
    e.preventDefault();
    setSending(true);
    setError(false);
    try {
      const res = await fetch("https://formspree.io/f/xaqrgeog", {
        method: "POST",
        headers: { Accept: "application/json" },
        body: new FormData(e.target),
      });
      if (res.ok) {
        setSent(true);
      } else {
        setError(true);
      }
    } catch (err) {
      setError(true);
    } finally {
      setSending(false);
    }
};

  return (
    <div className="min-h-screen bg-white text-slate-900 dark:bg-[#0b0b16] dark:text-slate-100 transition-colors">
      {/* NAV */}
      <header className="sticky top-0 z-50 backdrop-blur-md bg-white/70 dark:bg-[#0b0b16]/70 border-b border-slate-200/60 dark:border-white/10">
        <div className="max-w-6xl mx-auto px-6 h-16 flex items-center justify-between">
          <a href="#top" className="font-semibold tracking-tight text-lg">
            <span className="bg-gradient-to-r from-indigo-500 to-violet-500 bg-clip-text text-transparent">
              G.
            </span>{" "}
            Chris Evan
          </a>

          <nav className="hidden md:flex items-center gap-7 text-sm text-slate-600 dark:text-slate-300">
            {NAV_LINKS.map((l) => (
              <a key={l.href} href={l.href} className="hover:text-indigo-500 dark:hover:text-indigo-400 transition-colors">
                {l.label}
              </a>
            ))}
          </nav>

          <div className="hidden md:flex items-center gap-3">
            <a href="mailto:gchrisevan7@gmail.com" aria-label="Email" className="p-2 rounded-full hover:bg-slate-100 dark:hover:bg-white/10 transition-colors">
              <Mail className="w-4 h-4" />
            </a>
            <a href="https://www.linkedin.com/in/chris-evan-gnaor%C3%A9-b23064201" target="_blank" rel="noreferrer" aria-label="LinkedIn" className="p-2 rounded-full hover:bg-slate-100 dark:hover:bg-white/10 transition-colors">
              <Linkedin className="w-4 h-4" />
            </a>
            <a href="https://github.com" target="_blank" rel="noreferrer" aria-label="GitHub" className="p-2 rounded-full hover:bg-slate-100 dark:hover:bg-white/10 transition-colors">
              <Github className="w-4 h-4" />
            </a>
          </div>

          <button className="md:hidden p-2" onClick={() => setMenuOpen((o) => !o)} aria-label="Menu">
            {menuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>

        {menuOpen && (
          <div className="md:hidden border-t border-slate-200 dark:border-white/10 px-6 py-4 flex flex-col gap-4 text-sm">
            {NAV_LINKS.map((l) => (
              <a key={l.href} href={l.href} onClick={() => setMenuOpen(false)} className="text-slate-600 dark:text-slate-300">
                {l.label}
              </a>
            ))}
          </div>
        )}
      </header>

      {/* HERO */}
      <section id="top" className="max-w-6xl mx-auto px-6 pt-20 pb-24 grid md:grid-cols-2 gap-14 items-center">
        <div>
          <p className="text-sm font-medium text-indigo-500 dark:text-indigo-400 mb-4">
            Développeur Full-Stack & Fondateur SaaS
          </p>
          <h1 className="text-4xl md:text-5xl font-semibold tracking-tight leading-[1.1] mb-6">
            GNAORE Chris Evan Amoa
          </h1>
          <p className="text-lg text-slate-600 dark:text-slate-300 mb-8 max-w-md">
            Transformons ensemble vos idées en solutions digitales innovantes.
          </p>

          <div className="flex flex-wrap gap-3 mb-8">
            <a
              href="#contact"
              className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-indigo-500 to-violet-500 text-white px-6 py-3 text-sm font-medium hover:opacity-90 transition-opacity"
            >
              Discutons ensemble <ArrowRight className="w-4 h-4" />
            </a>
            <a
              href="#chrismaney"
              className="inline-flex items-center gap-2 rounded-full border border-slate-300 dark:border-white/20 px-6 py-3 text-sm font-medium hover:border-indigo-400 dark:hover:border-indigo-400 transition-colors"
            >
              Découvrir Chrismaney
            </a>
          </div>

          <div className="flex items-center gap-4 text-slate-500 dark:text-slate-400">
            <a href="https://www.linkedin.com/in/chris-evan-gnaor%C3%A9-b23064201" target="_blank" rel="noreferrer" className="hover:text-indigo-500 dark:hover:text-indigo-400">
              <Linkedin className="w-5 h-5" />
            </a>
            <a href="https://github.com" target="_blank" rel="noreferrer" className="hover:text-indigo-500 dark:hover:text-indigo-400">
              <Github className="w-5 h-5" />
            </a>
            <a href="mailto:gchrisevan7@gmail.com" className="hover:text-indigo-500 dark:hover:text-indigo-400">
              <Mail className="w-5 h-5" />
            </a>
          </div>
        </div>

        {/* Signature element: terminal / JSON card */}
        <div className="rounded-2xl bg-slate-900 dark:bg-black/40 border border-slate-800 dark:border-white/10 shadow-xl overflow-hidden">
          <div className="flex items-center gap-2 px-4 py-3 border-b border-slate-800 dark:border-white/10">
            <span className="w-3 h-3 rounded-full bg-red-400/70" />
            <span className="w-3 h-3 rounded-full bg-amber-400/70" />
            <span className="w-3 h-3 rounded-full bg-emerald-400/70" />
            <span className="ml-3 text-xs text-slate-400 flex items-center gap-1.5">
              <Terminal className="w-3.5 h-3.5" /> profil.json
            </span>
          </div>
          <pre className="p-5 text-[13px] leading-relaxed font-mono text-slate-300 overflow-x-auto">
{`{
  "nom": "GNAORE Chris Evan Amoa",
  "role": "Développeur Full-Stack",
  "fondateur_de": "Chrismaney",
  "stack": ["PHP", "Laravel", "MySQL", "JS"],
  "localisation": "Abidjan, Côte d'Ivoire",
  "disponibilite": "à convenir",
  "passion": "le code, du problème
              à la solution"
}`}
          </pre>
        </div>
      </section>

      {/* SERVICES */}
      <section id="services" className="max-w-6xl mx-auto px-6 py-20">
        <SectionEyebrow>Ce que je fais</SectionEyebrow>
        <h2 className="text-3xl font-semibold tracking-tight mb-12">Services</h2>
        <div className="grid md:grid-cols-3 gap-6">
          {SERVICES.map((s) => (
            <div
              key={s.title}
              className="group rounded-2xl border border-slate-200 dark:border-white/10 p-7 hover:border-indigo-300 dark:hover:border-indigo-500/50 hover:shadow-lg hover:-translate-y-1 transition-all bg-white dark:bg-white/[0.02]"
            >
              <div className="w-11 h-11 rounded-xl bg-gradient-to-br from-indigo-500 to-violet-500 flex items-center justify-center mb-5">
                <s.icon className="w-5 h-5 text-white" />
              </div>
              <h3 className="font-semibold mb-2">{s.title}</h3>
              <p className="text-sm text-slate-600 dark:text-slate-400">{s.text}</p>
            </div>
          ))}
        </div>
      </section>

      {/* A PROPOS */}
      <section id="apropos" className="max-w-6xl mx-auto px-6 py-20 grid md:grid-cols-2 gap-14 items-start">
        <div>
          <SectionEyebrow>Qui je suis</SectionEyebrow>
          <h2 className="text-3xl font-semibold tracking-tight mb-6">À propos</h2>
          <p className="text-slate-600 dark:text-slate-300 leading-relaxed mb-4">
            Informaticien diplômé en Génie Logiciel, je conçois des applications de gestion et des
            plateformes SaaS depuis plusieurs années — du support applicatif jusqu'à l'architecture
            complète d'un produit. J'ai fondé Chrismaney après avoir constaté, sur le terrain, à quel
            point les communautés religieuses manquaient d'outils numériques adaptés à leur réalité.
          </p>
          <p className="text-slate-600 dark:text-slate-300 leading-relaxed">
            Rigoureux, autonome et orienté solutions, j'aime transformer un besoin concret en un
            logiciel simple à utiliser — et à maintenir.
          </p>
        </div>
        <div className="grid grid-cols-2 gap-4">
          {STATS.map((s) => (
            <div key={s.label} className="rounded-2xl border border-slate-200 dark:border-white/10 p-6 bg-white dark:bg-white/[0.02]">
              <p className="text-3xl font-semibold bg-gradient-to-r from-indigo-500 to-violet-500 bg-clip-text text-transparent">
                {s.value}
              </p>
              <p className="text-sm text-slate-500 dark:text-slate-400 mt-1">{s.label}</p>
            </div>
          ))}
        </div>
      </section>

      {/* STACK */}
      <section id="stack" className="max-w-6xl mx-auto px-6 py-20">
        <SectionEyebrow>Expertise</SectionEyebrow>
        <h2 className="text-3xl font-semibold tracking-tight mb-2">Stack technique</h2>
        <p className="text-sm text-slate-500 dark:text-slate-400 mb-12">
          Les technologies avec lesquelles je construis Chrismaney et mes projets clients au quotidien.
        </p>
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {STACK.map((cat) => (
            <div key={cat.title} className="rounded-2xl border border-slate-200 dark:border-white/10 p-6 bg-white dark:bg-white/[0.02]">
              <h3 className="font-semibold mb-4 text-sm text-indigo-500 dark:text-indigo-400">{cat.title}</h3>
              <ul className="space-y-2.5">
                {cat.items.map((it) => (
                  <li key={it} className="text-sm text-slate-600 dark:text-slate-300 flex items-center gap-2">
                    <ChevronRight className="w-3.5 h-3.5 text-indigo-400 shrink-0" />
                    {it}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>

      {/* CHRISMANEY */}
      <section id="chrismaney" className="relative py-24 my-8 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-indigo-600 via-violet-600 to-indigo-700" />
        <div className="relative max-w-6xl mx-auto px-6 text-white">
          <span className="inline-flex items-center gap-2 text-xs font-medium bg-white/15 px-3 py-1.5 rounded-full mb-6">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-300 animate-pulse" />
            En ligne et en croissance
          </span>
          <h2 className="text-3xl md:text-4xl font-semibold tracking-tight mb-4 max-w-xl">
            Le logiciel de gestion tout-en-un pour votre église
          </h2>
          <p className="text-indigo-100 max-w-xl mb-12 leading-relaxed">
            Chrismaney est une plateforme SaaS moderne conçue pour les communautés religieuses :
            gestion des membres, des groupes, des événements et des dons, réunis dans un espace
            simple et accessible à tous.
          </p>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {CHRISMANEY_FEATURES.map((f) => (
              <div key={f.title} className="rounded-xl bg-white/10 border border-white/15 p-5 backdrop-blur-sm">
                <f.icon className="w-5 h-5 mb-3 text-white" />
                <h3 className="font-medium text-sm mb-1.5">{f.title}</h3>
                <p className="text-xs text-indigo-100/90 leading-relaxed">{f.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* EXPERIENCE */}
      <section id="experience" className="max-w-6xl mx-auto px-6 py-20">
        <SectionEyebrow>Parcours</SectionEyebrow>
        <h2 className="text-3xl font-semibold tracking-tight mb-12">Expérience professionnelle</h2>
        <div className="space-y-0">
          {EXPERIENCE.map((e, i) => (
            <div key={e.role} className="grid md:grid-cols-[160px_1fr] gap-4 md:gap-8 py-6 border-t border-slate-200 dark:border-white/10 first:border-t-0">
              <p className="text-sm text-slate-500 dark:text-slate-400">{e.period}</p>
              <div>
                <h3 className="font-semibold">{e.role}</h3>
                <p className="text-sm text-indigo-500 dark:text-indigo-400 mb-2">{e.org}</p>
                <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed">{e.text}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* PROJETS */}
      <section id="projets" className="max-w-6xl mx-auto px-6 py-20">
        <SectionEyebrow>Réalisations</SectionEyebrow>
        <h2 className="text-3xl font-semibold tracking-tight mb-12">Projets</h2>
        <div className="grid md:grid-cols-2 gap-6">
          {PROJECTS.map((p) => (
            <div key={p.title} className="rounded-2xl border border-slate-200 dark:border-white/10 p-7 bg-white dark:bg-white/[0.02] hover:border-indigo-300 dark:hover:border-indigo-500/50 transition-colors">
              <span className="text-xs font-medium text-indigo-500 dark:text-indigo-400 uppercase tracking-wide">{p.tag}</span>
              <h3 className="font-semibold text-lg mt-2 mb-2">{p.title}</h3>
              <p className="text-sm text-slate-600 dark:text-slate-400 mb-4 leading-relaxed">{p.text}</p>
              <div className="flex flex-wrap gap-2">
                {p.stack.map((s) => (
                  <span key={s} className="text-xs px-2.5 py-1 rounded-full bg-slate-100 dark:bg-white/10 text-slate-600 dark:text-slate-300">
                    {s}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* CONTACT */}
      <section id="contact" className="max-w-6xl mx-auto px-6 py-20 grid md:grid-cols-2 gap-14">
        <div>
          <SectionEyebrow>Parlons-en</SectionEyebrow>
          <h2 className="text-3xl font-semibold tracking-tight mb-6">Contact</h2>
          <p className="text-slate-600 dark:text-slate-300 mb-8 leading-relaxed max-w-sm">
            Un projet en tête ? Une question sur Chrismaney ? Écrivez-moi, je réponds rapidement.
          </p>
          <div className="space-y-4 text-sm">
            <a href="mailto:gchrisevan7@gmail.com" className="flex items-center gap-3 text-slate-600 dark:text-slate-300 hover:text-indigo-500 dark:hover:text-indigo-400">
              <Mail className="w-4 h-4" /> gchrisevan7@gmail.com
            </a>
            <a href="tel:+2250709255562" className="flex items-center gap-3 text-slate-600 dark:text-slate-300 hover:text-indigo-500 dark:hover:text-indigo-400">
              <Phone className="w-4 h-4" /> 07 09 25 55 62
            </a>
            <p className="flex items-center gap-3 text-slate-600 dark:text-slate-300">
              <MapPin className="w-4 h-4" /> Abidjan, Côte d'Ivoire
            </p>
          </div>
          <div className="flex items-center gap-3 mt-8">
            <a
              href="https://www.linkedin.com/in/chris-evan-gnaor%C3%A9-b23064201"
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 text-sm rounded-full border border-slate-300 dark:border-white/20 px-4 py-2 hover:border-indigo-400 dark:hover:border-indigo-400 transition-colors"
            >
              <Linkedin className="w-4 h-4" /> LinkedIn <ExternalLink className="w-3 h-3" />
            </a>
            <a
              href="https://github.com"
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 text-sm rounded-full border border-slate-300 dark:border-white/20 px-4 py-2 hover:border-indigo-400 dark:hover:border-indigo-400 transition-colors"
            >
              <Github className="w-4 h-4" /> GitHub <ExternalLink className="w-3 h-3" />
            </a>
          </div>
        </div>

        <form onSubmit={handleSubmit} className="rounded-2xl border border-slate-200 dark:border-white/10 p-7 bg-white dark:bg-white/[0.02]">
          {sent ? (
            <div className="h-full flex flex-col items-center justify-center text-center py-10">
              <div className="w-12 h-12 rounded-full bg-gradient-to-br from-indigo-500 to-violet-500 flex items-center justify-center mb-4">
                <Mail className="w-5 h-5 text-white" />
              </div>
              <p className="font-medium mb-1">Message envoyé</p>
              <p className="text-sm text-slate-500 dark:text-slate-400">Je reviens vers vous très vite.</p>
            </div>
          ) : (
            <>
              <label className="block text-sm font-medium mb-1.5" htmlFor="email">Email</label>
              <input
  id="email"
  name="email"
  type="email"
  required
  value={form.email}
  onChange={(e) => setForm({ ...form, email: e.target.value })}
  placeholder="votre@email.com"
  className="w-full rounded-lg border border-slate-300 dark:border-white/15 bg-transparent px-4 py-2.5 text-sm mb-5 focus:outline-none focus:ring-2 focus:ring-indigo-400"
/>
              <label className="block text-sm font-medium mb-1.5" htmlFor="message">Message</label>
              <textarea
  id="message"
  name="message"
  required
  rows={5}
  value={form.message}
  onChange={(e) => setForm({ ...form, message: e.target.value })}
  placeholder="Parlez-moi de votre projet..."
  className="w-full rounded-lg border border-slate-300 dark:border-white/15 bg-transparent px-4 py-2.5 text-sm mb-6 focus:outline-none focus:ring-2 focus:ring-indigo-400 resize-none"
/>
              <button
                type="submit"
                className="w-full rounded-full bg-gradient-to-r from-indigo-500 to-violet-500 text-white py-3 text-sm font-medium hover:opacity-90 transition-opacity"
              >
                Envoyer le message
              </button>
            </>
          )}
        </form>
      </section>

      <footer className="border-t border-slate-200 dark:border-white/10 py-8 text-center text-sm text-slate-500 dark:text-slate-400">
        © {new Date().getFullYear()} GNAORE Chris Evan Amoa — Chrismaney
      </footer>
    </div>
  );
}

