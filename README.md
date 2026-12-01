# Le blog de Kaci

Site : https://kacyybnncr.github.io/kaciblogspot/

Le site est construit automatiquement par GitHub (Jekyll + thème [Minimal Mistakes](https://mmistakes.github.io/minimal-mistakes/)) à chaque modification. Compte 1 à 2 minutes avant de voir le changement en ligne.

## Publier un article

1. Ouvre le dossier `_posts`, puis **Add file → Create new file**.
2. Nomme le fichier `AAAA-MM-JJ-titre-court.md`, par exemple `2026-12-05-mon-article.md` (pas d'espaces ni d'accents dans le nom).
3. Colle ce modèle, remplis-le, puis **Commit changes** :

```markdown
---
title: "Le titre de mon article"
excerpt: "Une phrase de résumé, affichée sur l'accueil (160 caractères max)."
categories: [Sciences]
tags: [mot-clé 1, mot-clé 2]
source:
  titre: "Titre de l'article original"
  auteur: "Nom de l'auteur"
  site: "Nom du site"
  lien: "https://lien-vers-l-article"
---

Ton texte ici, en Markdown.

## Un intertitre

Du **gras**, de l'*italique*, un [lien](https://exemple.com).
```

- Le bloc `source:` affiche l'encadré **Article original** en haut de l'article. Supprime-le pour un article que tu as écrit toi-même.
- `categories` : une grande rubrique (Sciences, Technologie, Société…). `tags` : des mots-clés plus précis.

## Modifier le site

| Je veux changer…                           | Fichier                      |
|--------------------------------------------|------------------------------|
| le nom du blog, la bio, les liens, la couleur | `_config.yml`             |
| le menu du haut                             | `_data/navigation.yml`       |
| la page « À propos »                        | `_pages/a-propos.md`         |
| le texte d'accueil                          | `index.html`                 |
| la photo de profil                          | `assets/images/` puis `avatar:` dans `_config.yml` |

Couleurs disponibles (`minimal_mistakes_skin` dans `_config.yml`) : `default`, `air`, `aqua`, `contrast`, `dark`, `dirt`, `neon`, `mint`, `plum`, `sunrise`.

Note technique : `_includes/page__meta.html` est une copie du fichier du thème (version 4.28.1) avec l'encadré « Article original » ajouté à la fin. Si tu changes la version du thème dans `_config.yml`, reprends ce fichier depuis la nouvelle version.
