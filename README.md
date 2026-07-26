# Portfolio — GNAORE Chris Evan Amoa

## 1. Lancer en local

```bash
cd portfolio-nextjs
npm install
npm run dev
```

Ouvre ensuite http://localhost:3000 dans le navigateur.

## 2. Le rendre visible sur internet (gratuit, ~5 min)

La façon la plus simple : Vercel (créé par les auteurs de Next.js, hébergement gratuit pour un portfolio).

### Option A — via GitHub (recommandé)
1. Crée un repo sur https://github.com/new (ex: `portfolio`)
2. Dans le dossier du projet :
   ```bash
   git init
   git add .
   git commit -m "Premier commit"
   git branch -M main
   git remote add origin https://github.com/TON-USER/portfolio.git
   git push -u origin main
   ```
3. Va sur https://vercel.com, connecte-toi avec GitHub
4. Clique "Add New Project", sélectionne ton repo `portfolio`
5. Laisse les réglages par défaut (Vercel détecte Next.js automatiquement) et clique "Deploy"
6. Après ~1 minute, ton site est en ligne sur une URL du type `portfolio-xxxx.vercel.app`

### Option B — sans GitHub, en une commande
```bash
npm install -g vercel
vercel
```
Réponds aux quelques questions (nom du projet, etc.), Vercel te donne directement un lien public.

## 3. Nom de domaine personnalisé (optionnel)
Dans les réglages du projet sur Vercel → "Domains" → ajoute ton propre nom de domaine (ex: `chrisevangnaore.com`) si tu en achètes un (Namecheap, OVH, etc.).

## 4. Modifier le contenu
Le portfolio est un seul composant : `app/components/Portfolio.jsx`.
Toutes les infos (nom, contact, expériences, projets) sont dans les constantes en haut du fichier (`SERVICES`, `STACK`, `EXPERIENCE`, `PROJECTS`, etc.) — facile à éditer sans toucher au reste.
