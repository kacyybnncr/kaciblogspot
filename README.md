# Le blog de Kaci

Site : https://kacyybnncr.github.io/kaciblogspot/

## Écrire un article

Crée un fichier dans `_posts/` nommé `AAAA-MM-JJ-titre-court.md`, puis commence par cet en-tête :

```yaml
---
title: "Le titre de l'article"
date: 2026-12-01 10:00:00 +0100
categories: [Philosophie]
tags: [mot-clé, autre mot-clé]
excerpt: "Une ou deux phrases affichées sous le titre et sur la page d'accueil."
---
```

Le texte s'écrit en Markdown en dessous. Les titres de section (`## Titre`) forment le sommaire affiché dans la marge.

### Options

- **Article inspiré d'un texte d'un autre auteur** : ajoute un bloc `source` pour afficher l'encadré « Article original ».

  ```yaml
  source:
    titre: "Titre de l'article original"
    auteur: "Nom de l'auteur"
    site: "Nom du site"
    lien: "https://..."
    date: 2026-11-30
  ```

- **Article en arabe** : ajoute `lang: ar` et `dir: rtl` dans l'en-tête. Le texte passe de droite à gauche avec une police arabe adaptée.

## Apparence

- Couleurs, polices et mise en page : `assets/css/site.css`
- Mode sombre, sommaire, barre de lecture, bouton de partage : `assets/js/site.js`
- Structure des pages : dossiers `_layouts/` et `_includes/`
- Réglages généraux (titre, description, liens du bas de page) : `_config.yml`

Les polices (Literata, Readex Pro, Noto Naskh Arabic) sont hébergées dans `assets/fonts/` sous licence SIL Open Font License.
