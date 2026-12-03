"use client";

import { useState } from "react";
import {
  ArrowDown, ArrowRight, ArrowUpRight, BriefcaseBusiness, Code2, Database,
  Github, GraduationCap, Linkedin, Mail, MapPin, Menu, MonitorSmartphone,
  Phone, ShieldCheck, X, Workflow, Wrench, ExternalLink
} from "lucide-react";

const NAV = [
  ["À propos", "#apropos"], ["Compétences", "#competences"],
  ["Expérience", "#experience"], ["Projets", "#projets"],
  ["Formation", "#formation"], ["Contact", "#contact"],
];

const skills = [
  { title: "Développement frontend", icon: MonitorSmartphone, items: ["HTML5", "CSS3", "JavaScript", "Bootstrap", "Responsive design"] },
  { title: "Développement backend", icon: Code2, items: ["PHP", "Laravel", "Blade", "API REST", "PDO"] },
  { title: "Données & conception", icon: Database, items: ["MySQL", "SQL", "Modélisation de bases de données", "Conception applicative"] },
  { title: "Outils & méthodes", icon: Workflow, items: ["Git", "GitHub", "GitLab", "VS Code", "WampServer", "Documentation technique"] },
];

const experiences = [
  {
    period: "Avril 2025 — Aujourd’hui",
    role: "Chargé de gestion des souscriptions et de la production",
    company: "MAECI — Mutuelle Autonome des Enseignants de Côte d’Ivoire",
    points: [
      "Traitement et suivi des dossiers de souscription et des adhésions.",
      "Mise à jour et contrôle des informations des adhérents.",
      "Participation aux activités de production et à la gestion administrative.",
    ],
  },
  {
    period: "Février 2024 — Avril 2025",
    role: "Développeur & technicien de maintenance informatique",
    company: "MAECI — Mutuelle Autonome des Enseignants de Côte d’Ivoire",
    points: [
      "Développement et maintenance d’applications de gestion internes.",
      "Assistance technique aux utilisateurs et dépannage informatique.",
      "Contribution à l’amélioration des outils et procédures numériques.",
    ],
  },
  {
    period: "2025 — Aujourd’hui · Activité entrepreneuriale",
    role: "Fondateur & développeur principal",
    company: "Chrismaney",
    points: [
      "Conception et développement d’une plateforme SaaS de gestion pour les communautés religieuses.",
      "Développement des fonctionnalités métier, de la gestion des abonnements et des paiements.",
      "Déploiement et évolution de la solution en production.",
    ],
  },
  {
    period: "Septembre 2022 — Décembre 2022",
    role: "Stagiaire en informatique",
    company: "Ministère de la Culture et de la Francophonie",
    points: [
      "Installation et configuration de postes informatiques.",
      "Assistance aux utilisateurs et maintenance de premier niveau.",
    ],
  },
];

const projects = [
  {
    number: "01",
    category: "Produit SaaS · En production",
    title: "Chrismaney",
    description: "Plateforme SaaS de gestion destinée aux communautés religieuses : espaces membre et administration, membres, groupes, événements, dons, cotisations et abonnements.",
    stack: ["Laravel", "PHP", "MySQL", "Blade", "API REST"],
    images: [
      { src: "/images/projects/chrismaney-admin.png", alt: "Tableau de bord d’administration Chrismaney" },
      { src: "/images/projects/chrismaney-member.png", alt: "Espace membre Chrismaney" },
    ],
    role: "Fondateur et développeur principal",
    url: "https://chrismaney.com/",
    cta: "Visiter la plateforme",
    featured: true,
  },
  {
    number: "02",
    category: "Marketplace · Application web",
    title: "Chez-Vous",
    description: "Marketplace de mise en relation entre clients et techniciens pour les services de dépannage et les interventions à domicile.",
    stack: ["Laravel", "PHP", "MySQL", "JavaScript"],
    images: [
      { src: "/images/projects/chez-vous-dashboard.png", alt: "Tableau de bord client Chez-Vous" },
      { src: "/images/projects/chez-vous-interventions.png", alt: "Liste des interventions Chez-Vous" },
      { src: "/images/projects/chez-vous-request.png", alt: "Formulaire de demande de dépannage Chez-Vous" },
    ],
    role: "Conception et développement de l’application",
    url: "https://chezvous.chrismaney.com/",
    cta: "Visiter la plateforme",
  },
  {
    number: "03",
    category: "Application métier · Gestion RH",
    title: "Application de Gestion RH",
    description: "Application web de gestion administrative des ressources humaines, avec un module de demandes d’absence et un suivi des dossiers des employés.",
    stack: ["PHP", "MySQL", "HTML", "CSS", "JavaScript", "Bootstrap"],
    images: [
      { src: "/images/projects/rh-absence-list.png", alt: "Tableau des demandes d’absence de l’application RH" },
      { src: "/images/projects/rh-absence-form.png", alt: "Formulaire de demande d’absence de l’application RH" },
    ],
    role: "Développement et maintenance de l’application",
  },
];

function Eyebrow({ children }) {
  return <p className="mb-4 text-xs font-semibold uppercase tracking-[.24em] text-violet-300">{children}</p>;
}

export default function Portfolio() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [sending, setSending] = useState(false);
  const [sent, setSent] = useState(false);
  const [error, setError] = useState(false);

  async function handleSubmit(event) {
    event.preventDefault();
    setSending(true);
    setError(false);
    try {
      const response = await fetch("https://formspree.io/f/xaqrgeog", {
        method: "POST",
        headers: { Accept: "application/json" },
        body: new FormData(event.currentTarget),
      });
      if (!response.ok) throw new Error("Envoi impossible");
      setSent(true);
      event.currentTarget.reset();
    } catch {
      setError(true);
    } finally {
      setSending(false);
    }
  }

  return (
    <main className="min-h-screen overflow-hidden bg-[#080811] text-slate-100 selection:bg-violet-500/30">
      <div className="pointer-events-none fixed inset-0 -z-0 bg-[radial-gradient(ellipse_at_15%_5%,rgba(91,53,180,.18),transparent_38%),radial-gradient(ellipse_at_90%_35%,rgba(49,46,129,.14),transparent_36%)]" />
      <header className="sticky top-0 z-50 border-b border-white/[.07] bg-[#080811]/85 backdrop-blur-xl">
        <div className="mx-auto flex h-[76px] max-w-7xl items-center justify-between px-5 sm:px-8">
          <a href="#accueil" className="text-lg font-bold tracking-tight"><span className="text-violet-400">G.</span> Chris Evan</a>
          <nav className="hidden items-center gap-7 lg:flex">
            {NAV.map(([label, href]) => <a key={href} href={href} className="text-sm text-slate-400 transition hover:text-white">{label}</a>)}
          </nav>
          <a href="#contact" className="hidden rounded-full border border-violet-400/40 px-5 py-2.5 text-sm font-medium text-violet-200 transition hover:border-violet-300 hover:bg-violet-500/10 sm:inline-flex">Parlons de votre projet <ArrowUpRight size={15} className="ml-2" /></a>
          <button className="rounded-lg border border-white/10 p-2 lg:hidden" onClick={() => setMenuOpen(!menuOpen)} aria-label="Ouvrir le menu">{menuOpen ? <X /> : <Menu />}</button>
        </div>
        {menuOpen && <nav className="flex flex-col gap-4 border-t border-white/10 bg-[#0b0b18] px-6 py-5 lg:hidden">{NAV.map(([label, href]) => <a key={href} href={href} onClick={() => setMenuOpen(false)} className="text-sm text-slate-300">{label}</a>)}</nav>}
      </header>

      <section id="accueil" className="relative z-10 mx-auto grid min-h-[690px] max-w-7xl items-center gap-14 px-5 py-20 sm:px-8 lg:grid-cols-[1.15fr_.85fr] lg:py-28">
        <div className="animate-fade-up">
          <div className="mb-7 inline-flex items-center gap-2 rounded-full border border-emerald-400/20 bg-emerald-400/[.07] px-4 py-2 text-xs font-medium text-emerald-300"><span className="h-2 w-2 rounded-full bg-emerald-400 shadow-[0_0_12px_#34d399]" /> Développeur Web & Logiciel · Abidjan</div>
          <Eyebrow>Bienvenue sur mon portfolio</Eyebrow>
          <h1 className="max-w-3xl text-5xl font-semibold leading-[1.08] tracking-[-.045em] sm:text-6xl xl:text-7xl">Je transforme les idées en <span className="bg-gradient-to-r from-violet-300 via-indigo-300 to-sky-300 bg-clip-text text-transparent">solutions numériques.</span></h1>
          <p className="mt-7 max-w-2xl text-base leading-8 text-slate-400 sm:text-lg">Je suis <strong className="font-semibold text-white">GNAORE Chris Evan Amoa</strong>, développeur web et logiciel, titulaire d’une Licence en Génie Logiciel. Je conçois des applications métier et des plateformes web adaptées aux besoins concrets des utilisateurs.</p>
          <p className="mt-3 max-w-xl text-sm leading-7 text-slate-500">Fondateur de Chrismaney, je m’intéresse également à la cybersécurité et à l’Internet des objets (IoT), des domaines dans lesquels je souhaite approfondir mes compétences.</p>
          <div className="mt-9 flex flex-wrap gap-3">
            <a href="#projets" className="inline-flex items-center rounded-full bg-gradient-to-r from-violet-600 to-indigo-600 px-6 py-3.5 text-sm font-semibold shadow-lg shadow-violet-950/40 transition hover:-translate-y-0.5 hover:brightness-110">Découvrir mes projets <ArrowRight size={17} className="ml-2" /></a>
            <a href="#contact" className="inline-flex items-center rounded-full border border-white/15 px-6 py-3.5 text-sm font-semibold text-slate-200 transition hover:border-violet-300/60 hover:bg-white/[.04]">Me contacter</a>
            <a href="/CV_Chris_Evan_GNAORE.pdf" download className="inline-flex items-center rounded-full border border-violet-400/30 px-6 py-3.5 text-sm font-semibold text-violet-200 transition hover:bg-violet-500/10"><ArrowDown size={16} className="mr-2"/> Télécharger mon CV</a>
          </div>
          <div className="mt-9 flex items-center gap-5 text-slate-500">
            <a aria-label="GitHub" href="https://github.com/gchrisevan" target="_blank" rel="noreferrer" className="transition hover:text-violet-300"><Github size={19} /></a>
            <a aria-label="LinkedIn" href="https://www.linkedin.com/in/chris-evan-gnaor%C3%A9-b23064201" target="_blank" rel="noreferrer" className="transition hover:text-violet-300"><Linkedin size={19} /></a>
            <a aria-label="Email" href="mailto:gchrisevan7@gmail.com" className="transition hover:text-violet-300"><Mail size={19} /></a>
            <span className="h-4 w-px bg-white/10" /><span className="text-xs">Disponible pour échanger sur des opportunités</span>
          </div>
        </div>
        <div className="relative mx-auto w-full max-w-[440px] animate-fade-up [animation-delay:180ms]">
          <div className="absolute -inset-5 rounded-[2.5rem] bg-gradient-to-br from-violet-600/25 via-indigo-500/10 to-transparent blur-2xl" />
          <div className="relative overflow-hidden rounded-[2rem] border border-white/10 bg-gradient-to-b from-white/[.09] to-white/[.02] p-3 shadow-2xl shadow-black/40">
            <div className="absolute right-7 top-7 z-10 rounded-full border border-white/15 bg-[#111020]/80 px-3 py-1.5 text-[10px] font-medium tracking-wide text-violet-200 backdrop-blur">GÉNIE LOGICIEL</div>
            <img src="/images/chris-evan-portrait.png" alt="Portrait professionnel de GNAORE Chris Evan Amoa" className="aspect-[4/5] w-full rounded-[1.5rem] object-cover object-center" />
            <div className="absolute bottom-7 left-7 right-7 rounded-2xl border border-white/10 bg-[#090914]/85 p-4 backdrop-blur-xl">
              <p className="text-sm font-semibold text-white">GNAORE Chris Evan Amoa</p>
              <p className="mt-1 text-xs text-slate-400">Développeur Web & Logiciel · Fondateur de Chrismaney</p>
            </div>
          </div>
          <div className="absolute -bottom-6 -left-7 hidden rounded-2xl border border-violet-300/20 bg-[#111020] px-4 py-3 shadow-xl sm:block"><p className="text-[10px] uppercase tracking-widest text-slate-500">Expérience</p><p className="mt-1 text-xl font-semibold text-white">2+ <span className="text-xs font-normal text-slate-400">ans</span></p></div>
        </div>
        <a href="#apropos" className="absolute bottom-7 left-1/2 hidden -translate-x-1/2 items-center gap-2 text-xs text-slate-600 transition hover:text-violet-300 lg:flex">Défiler pour découvrir <ArrowDown size={14} /></a>
      </section>

      <section id="apropos" className="relative z-10 border-y border-white/[.06] bg-white/[.015]">
        <div className="mx-auto grid max-w-7xl gap-12 px-5 py-24 sm:px-8 lg:grid-cols-[.8fr_1.2fr]">
          <div><Eyebrow>Mon parcours</Eyebrow><h2 className="text-3xl font-semibold tracking-tight sm:text-4xl">Un profil technique, une approche orientée métier.</h2></div>
          <div><p className="text-lg leading-8 text-slate-300">Titulaire d’une Licence en Génie Logiciel, j’ai développé une expérience professionnelle dans le développement et la maintenance d’applications, l’assistance informatique et la gestion des souscriptions.</p><p className="mt-5 leading-8 text-slate-400">À la MAECI, j’ai exercé des fonctions techniques avant d’évoluer vers la gestion des souscriptions et de la production. En parallèle, je conçois des solutions numériques, dont Chrismaney et Chez-Vous. Cette double expérience me permet de comprendre à la fois les besoins des utilisateurs et les enjeux de réalisation d’un outil informatique.</p>
            <div className="mt-9 grid grid-cols-2 gap-3 sm:grid-cols-3">
              {[["2+","années d’expérience"],["3","projets fonctionnels"],["1","SaaS en production"]].map(([v,l])=><div key={l} className="rounded-2xl border border-white/10 bg-white/[.03] p-5"><p className="text-3xl font-semibold text-violet-300">{v}</p><p className="mt-1 text-xs leading-5 text-slate-500">{l}</p></div>)}
            </div>
          </div>
        </div>
      </section>

      <section id="competences" className="relative z-10 mx-auto max-w-7xl px-5 py-24 sm:px-8">
        <Eyebrow>Compétences</Eyebrow><h2 className="text-3xl font-semibold tracking-tight sm:text-4xl">Mes outils de développement</h2><p className="mt-4 max-w-2xl leading-7 text-slate-400">Les technologies et méthodes que j’utilise dans mes projets et mes activités informatiques.</p>
        <div className="mt-12 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
          {skills.map(({title,icon:Icon,items})=><article key={title} className="rounded-2xl border border-white/10 bg-gradient-to-b from-white/[.055] to-white/[.02] p-6 transition hover:-translate-y-1 hover:border-violet-400/30"><div className="mb-5 flex h-11 w-11 items-center justify-center rounded-xl bg-violet-500/15 text-violet-300"><Icon size={21}/></div><h3 className="font-semibold">{title}</h3><ul className="mt-5 space-y-3">{items.map(item=><li key={item} className="flex items-center gap-2 text-sm text-slate-400"><span className="h-1.5 w-1.5 rounded-full bg-violet-400"/>{item}</li>)}</ul></article>)}
        </div>
        <p className="mt-6 text-xs text-slate-600">Cybersécurité et IoT : domaines d’intérêt et d’apprentissage, non présentés comme des spécialisations acquises.</p>
      </section>

      <section id="experience" className="relative z-10 border-y border-white/[.06] bg-white/[.015]">
        <div className="mx-auto max-w-7xl px-5 py-24 sm:px-8"><Eyebrow>Parcours professionnel</Eyebrow><h2 className="text-3xl font-semibold tracking-tight sm:text-4xl">Expérience</h2>
          <div className="mt-12 space-y-0">{experiences.map((item,i)=><article key={item.role+item.period} className="grid gap-4 border-t border-white/10 py-8 md:grid-cols-[230px_1fr] md:gap-12"><p className="text-sm text-violet-300">{item.period}</p><div><h3 className="text-lg font-semibold">{item.role}</h3><p className="mt-1 text-sm text-slate-500">{item.company}</p><ul className="mt-4 space-y-2">{item.points.map(point=><li key={point} className="flex gap-3 text-sm leading-6 text-slate-400"><span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-violet-400"/>{point}</li>)}</ul></div></article>)}</div>
        </div>
      </section>

      <section id="projets" className="relative z-10 mx-auto max-w-7xl px-5 py-24 sm:px-8">
        <Eyebrow>Réalisations sélectionnées</Eyebrow><h2 className="text-3xl font-semibold tracking-tight sm:text-4xl">Des projets concrets, de l’idée à l’application.</h2><p className="mt-4 max-w-2xl leading-7 text-slate-400">Trois réalisations qui illustrent mon expérience en développement d’applications web et de solutions de gestion.</p>
        <div className="mt-12 grid gap-6 lg:grid-cols-2">
          {projects.map(p=><article key={p.number} className={`group overflow-hidden rounded-3xl border border-white/10 bg-gradient-to-br from-white/[.06] to-white/[.015] transition hover:border-violet-400/30 ${p.featured?"lg:col-span-2":""}`}>
            <div className="grid gap-3 bg-black/20 p-3 sm:grid-cols-2">
              {p.images.map((image, i) => (
                <a
                  key={image.src}
                  href={image.src}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={`Afficher la capture originale : ${image.alt}`}
                  className={`block overflow-hidden rounded-2xl border border-white/10 bg-[#11111d] ${p.featured && i === 0 ? "sm:col-span-2" : ""}`}
                >
                  <img
                    src={image.src}
                    alt={image.alt}
                    loading="lazy"
                    className="block h-auto w-full object-contain blur-0 filter-none"
                  />
                </a>
              ))}
            </div>
            <div className="p-7 sm:p-9">
              <div className="flex items-start justify-between gap-4"><span className="text-xs font-semibold tracking-[.18em] text-violet-300">{p.number} / {p.category}</span>{p.url&&<a href={p.url} target="_blank" rel="noreferrer" aria-label={`Ouvrir ${p.title}`} className="rounded-full border border-white/10 p-2 text-slate-400 transition group-hover:border-violet-300/40 group-hover:text-violet-200"><ExternalLink size={17}/></a>}</div>
              <h3 className="mt-5 text-2xl font-semibold sm:text-3xl">{p.title}</h3>
              <p className="mt-3 max-w-3xl leading-7 text-slate-400">{p.description}</p>
              <p className="mt-3 text-sm text-slate-300"><span className="text-slate-500">Mon rôle :</span> {p.role}</p>
              <div className="mt-5 flex flex-wrap gap-2">{p.stack.map(s=><span key={s} className="rounded-full border border-white/10 bg-white/[.04] px-3 py-1.5 text-xs text-slate-300">{s}</span>)}</div>
              {p.url&&<a href={p.url} target="_blank" rel="noreferrer" className="mt-6 inline-flex items-center text-sm font-semibold text-violet-300 transition hover:text-white">{p.cta}<ArrowUpRight size={17} className="ml-2"/></a>}
            </div>
          </article>)}
        </div>
        <p className="mt-5 text-xs leading-6 text-slate-600">Les images présentées sont des captures d’écran des interfaces des applications. Cliquez sur une capture pour l’afficher en taille originale.</p>
      </section>

      <section id="formation" className="relative z-10 border-y border-white/[.06] bg-white/[.015]">
        <div className="mx-auto grid max-w-7xl gap-8 px-5 py-20 sm:px-8 md:grid-cols-[.7fr_1.3fr]"><div><Eyebrow>Formation</Eyebrow><h2 className="text-3xl font-semibold">Parcours académique</h2></div><div className="rounded-2xl border border-white/10 bg-white/[.03] p-7"><div className="flex items-start gap-4"><div className="rounded-xl bg-violet-500/15 p-3 text-violet-300"><GraduationCap size={23}/></div><div><h3 className="text-lg font-semibold">Licence en Génie Logiciel</h3><p className="mt-2 text-sm leading-6 text-slate-400">Université Internationale de Yamoussoukro · 2022</p><p className="mt-2 text-sm leading-6 text-slate-400">Formation universitaire en conception, développement et maintenance de logiciels.</p></div></div></div></div>
      </section>

      <section id="contact" className="relative z-10 mx-auto grid max-w-7xl gap-12 px-5 py-24 sm:px-8 lg:grid-cols-[.9fr_1.1fr]">
        <div><Eyebrow>Entrons en contact</Eyebrow><h2 className="max-w-lg text-3xl font-semibold tracking-tight sm:text-4xl">Vous avez un projet ou une opportunité ?</h2><p className="mt-5 max-w-md leading-7 text-slate-400">Je suis disponible pour échanger autour de projets de développement, d’applications métier et d’opportunités professionnelles.</p>
          <div className="mt-9 space-y-5 text-sm text-slate-300"><a href="mailto:gchrisevan7@gmail.com" className="flex items-center gap-3 transition hover:text-violet-300"><Mail className="text-violet-300" size={18}/>gchrisevan7@gmail.com</a><a href="tel:+2250709255562" className="flex items-center gap-3 transition hover:text-violet-300"><Phone className="text-violet-300" size={18}/>07 09 25 55 62</a><p className="flex items-center gap-3"><MapPin className="text-violet-300" size={18}/>Abidjan, Côte d’Ivoire</p></div>
          <div className="mt-8 flex gap-3"><a href="https://github.com/gchrisevan" target="_blank" rel="noreferrer" className="rounded-full border border-white/10 p-3 text-slate-400 transition hover:border-violet-300/40 hover:text-violet-200"><Github size={18}/></a><a href="https://www.linkedin.com/in/chris-evan-gnaor%C3%A9-b23064201" target="_blank" rel="noreferrer" className="rounded-full border border-white/10 p-3 text-slate-400 transition hover:border-violet-300/40 hover:text-violet-200"><Linkedin size={18}/></a></div>
        </div>
        <form onSubmit={handleSubmit} className="rounded-3xl border border-white/10 bg-white/[.035] p-6 sm:p-8">
          {sent ? <div className="py-12 text-center"><div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-emerald-400/10 text-emerald-300"><Mail/></div><h3 className="mt-4 font-semibold">Message envoyé</h3><p className="mt-2 text-sm text-slate-400">Merci pour votre message. Je vous répondrai dès que possible.</p></div> : <>
            <label htmlFor="name" className="mb-2 block text-sm text-slate-300">Votre nom</label><input id="name" name="name" required placeholder="Nom et prénom" className="mb-5 w-full rounded-xl border border-white/10 bg-[#090914] px-4 py-3 text-sm outline-none transition placeholder:text-slate-600 focus:border-violet-400/60"/>
            <label htmlFor="email" className="mb-2 block text-sm text-slate-300">Votre adresse email</label><input id="email" name="email" type="email" required placeholder="nom@exemple.com" className="mb-5 w-full rounded-xl border border-white/10 bg-[#090914] px-4 py-3 text-sm outline-none transition placeholder:text-slate-600 focus:border-violet-400/60"/>
            <label htmlFor="message" className="mb-2 block text-sm text-slate-300">Votre message</label><textarea id="message" name="message" required rows={5} placeholder="Parlez-moi de votre besoin..." className="mb-5 w-full resize-y rounded-xl border border-white/10 bg-[#090914] px-4 py-3 text-sm outline-none transition placeholder:text-slate-600 focus:border-violet-400/60"/>
            {error&&<p role="alert" className="mb-4 text-sm text-rose-300">L’envoi a échoué. Vous pouvez m’écrire directement par email.</p>}
            <button disabled={sending} className="inline-flex w-full items-center justify-center rounded-full bg-gradient-to-r from-violet-600 to-indigo-600 px-6 py-3.5 text-sm font-semibold transition hover:brightness-110 disabled:opacity-60">{sending?"Envoi en cours…":"Envoyer le message"}<ArrowRight size={16} className="ml-2"/></button>
          </>}
        </form>
      </section>

      <footer className="relative z-10 border-t border-white/[.07] px-5 py-8 text-center text-xs text-slate-600">© {new Date().getFullYear()} GNAORE Chris Evan Amoa — Développeur Web & Logiciel</footer>
    </main>
  );
}
