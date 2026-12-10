# Guide : finir le site Marque-Page (Kit 54) à partir du code commencé

Le code complet est déjà dans ce dossier. Ce guide explique, étape par étape, ce qui a été ajouté ou corrigé par rapport au code commencé, et donne un nom de commit pour chaque étape.
Tout le code vient des cours (intégration, R111, R112) et des TP R111 TP4/TP5 et R112 TP2/TP4/TP5. Seule exception : le bouton qui s'enfonce, parce que c'est le défi de la charte Rétro.
La maquette Figma n'a pas été modifiée.

Pour voir le site : ouvre le dossier dans VS Code, clic droit sur `index.html` puis « Open with Live Server ». Le script est un `type="module"`, il ne marche pas en double-cliquant sur le fichier.

## 0. Ce qui n'allait pas dans le code commencé

- Les titres `<h7>` à `<h14>` n'existent pas en HTML : il n'y a que `<h1>` à `<h6>`. Les titres suivent l'ordre : un `<h1>` par page, des `<h2>` pour les sections, des `<h3>` dans les sections.
- `//` n'est pas un commentaire en HTML : le texte s'affichait sur la page. Il a été enlevé.
- Un `<ul>` ne peut contenir que des `<li>` : le `<h2>` et le `<p>` sont sortis de la liste, dans une `<section>`.
- « Voir les rencontres » mène à une autre page : c'est un lien `<a class="btn">`, pas un `<button>`. Un `<button>` sert à faire une action sur la page (ouvrir le menu, changer de carte).
- Le menu avait deux `<nav>` et un `</button>` en trop. Il n'y en a plus qu'un, en `popover`.
- Les `alt` qui répétaient le nom du fichier sont remplacés par une vraie description de la photo.

## 1. Les médias, les polices et les icônes

- Les photos restent dans `medias/`, telles qu'elles sont dans le kit. Le HTML pointe directement dessus, par exemple `src="medias/accroche.jpg"`. `width` et `height` gardent les proportions de chaque photo, pour réserver la place avant le chargement.
- Le plan d'accès et les logos des partenaires sont aussi dans `medias/`, en SVG. Il n'y a plus de dossier `assets/` : tout est dans `medias/`.
- `medias/fonts/` : Rubik 600 et 800, Work Sans 400 et 700 en `.woff2`.
- `medias/icons/` : les icônes Lucide, en version foncée et en version `-clair` pour les fonds sombres.

Commit : `Ajoute les polices et les icônes`

## 2. Le `<head>` et l'en-tête avec le menu

Chaque page a un vrai `<title>`, une `meta description`, la feuille de style et le script. Le menu est un `popover` (cours intégration) : un bouton l'ouvre, un autre le ferme, sans JavaScript.

```html
<header class="site-header">
  <a class="logo" href="index.html">
    <img src="medias/icons/logo.svg" alt="" width="24" height="24">
    Marque-Page
  </a>

  <button class="bouton-icone" type="button" popovertarget="menu">
    <img src="medias/icons/menu.svg" alt="Menu" width="24" height="24">
  </button>

  <nav class="menu" id="menu" popover aria-label="Menu principal">
    <div class="menu__haut">
      <a class="logo" href="index.html">
        <img src="medias/icons/logo-clair.svg" alt="" width="24" height="24">
        Marque-Page
      </a>
      <button class="bouton-icone" type="button" popovertarget="menu" popovertargetaction="hide" autofocus>
        <img src="medias/icons/fermer-clair.svg" alt="Fermer le menu" width="24" height="24">
      </button>
    </div>
    <ul class="menu__liste">
      <li><a href="index.html" aria-current="page">Accueil</a></li>
      <li><a href="rencontres.html">Les rencontres</a></li>
      <li><a href="la-librairie.html">La librairie</a></li>
      <li><a href="contact.html">Contact</a></li>
    </ul>
  </nav>
</header>
```

Le logo a un `alt=""` parce que le texte « Marque-Page » est déjà dans le lien. `aria-current="page"` se met sur le lien de la page où l'on est.

Commit : `Corrige l'en-tête et le menu popover`

## 3. Le HTML des pages

Pages : `index.html`, `rencontres.html`, `rencontre-helene-varenne.html`, `club-premiers-romans.html`, `la-librairie.html`, `contact.html`, `mentions-legales.html`, `404.html`. Les textes viennent de `CONTENU.md`.

- Accueil : l'accroche, le carrousel des 3 prochaines rencontres, les 3 étapes, le témoignage dans un `<figure>` + `<figcaption>`, le club de lecture.
- Les fiches ont un fil d'Ariane (`<nav aria-label="Fil d’Ariane">`) et une galerie de photos qui s'agrandissent.
- `contact.html` : un `<form>` avec un `<label>` pour chaque champ.
- `mentions-legales.html` : éditeur, hébergeur (GitHub Pages), données personnelles et crédits de `CREDITS.md`.
- Le pied de page est le même sur toutes les pages.

Commits :
- `Termine le HTML de l'accueil`
- `Ajoute la page des rencontres et les deux fiches`
- `Ajoute les pages librairie, contact, mentions légales et 404`

## 4. Le CSS

`css/style.css` suit le plan du cours : 1. variables · 2. bases · 3. blocs.
Les couleurs de la charte (crème, paille, sapin, moutarde, brique, encre, taupe) sont dans `:root`, puis des rôles (`--surface`, `--texte`, `--accent`…). Les blocs n'utilisent que les rôles.

Le menu s'ouvre en fondu avec `:popover-open` et `@starting-style` :

```css
.menu {
  opacity: 0;
  transition: opacity var(--duree),
              overlay var(--duree) allow-discrete,
              display var(--duree) allow-discrete;
}

.menu:popover-open {
  display: flex;
  flex-direction: column;
  gap: var(--space-6);
  opacity: 1;
}

@starting-style {
  .menu:popover-open {
    opacity: 0;
  }
}
```

Commits :
- `Pose les variables de la charte et les bases du CSS`
- `Met en forme l'en-tête, le menu et le pied de page`
- `Met en forme les cartes, les étapes et les formulaires`

## 5. Le défi Rétro : ombres décalées et bouton qui s'enfonce

L'ombre est une `box-shadow` sans flou (le troisième chiffre est 0) : elle est nette comme un tampon. Au clic (`:active`), le bouton glisse de 4 px vers l'ombre et l'ombre disparaît : on a l'impression qu'il s'enfonce.

```css
:root {
  --ombre-carte: 6px 6px 0 var(--encre);
  --ombre-bouton: 4px 4px 0 var(--encre);
  --duree-mouvement: 150ms;
}

@media (prefers-reduced-motion: reduce) {
  :root {
    --duree-mouvement: 0s;
  }
}

.btn {
  box-shadow: var(--ombre-bouton);
  transition: background-color var(--duree),
              transform var(--duree-mouvement),
              box-shadow var(--duree-mouvement);
}

.btn:active {
  transform: translate(4px, 4px);
  box-shadow: 0 0 0 var(--encre);
}
```

Si la personne a demandé moins d'animations, `--duree-mouvement` vaut `0s` : le bouton s'enfonce sans mouvement.

Commit : `Ajoute le défi : ombres décalées et bouton qui s'enfonce`

## 6. Le JavaScript (TP R112 TP5)

`js/script.js` reprend la lightbox du TP5, puis le carrousel écrit sur le même modèle.

```js
const lightBox = document.querySelector("#lightbox");

const lightBoxImg = document.querySelector("#lightbox img");

lightBox?.addEventListener("click", () => lightBox.close());

document.body.addEventListener("click", (evt) => {
  if (!evt.target.matches("[data-full-img]")) return;
  lightBoxImg.src = evt.target.dataset.fullImg;
  lightBoxImg.alt = evt.target.alt;
  lightBox.showModal();
});

const carrousel = document.querySelector("#carrousel");

document.body.addEventListener("click", (evt) => {
  if (!evt.target.matches("[data-carte]")) return;
  carrousel.dataset.carte = evt.target.dataset.carte;
});
```

- Lightbox : chaque petite photo a un `data-full-img` avec l'adresse de la grande. Au clic, le script la met dans le `<dialog id="lightbox">` et l'ouvre.
- Carrousel : chaque bouton a un `data-carte` avec le numéro de la carte à montrer. Le script le recopie sur la liste, et le CSS n'affiche que la bonne carte :

```css
.carrousel .cartes > li {
  display: none;
}

.carrousel [data-carte="1"] [data-n="1"],
.carrousel [data-carte="2"] [data-n="2"],
.carrousel [data-carte="3"] [data-n="3"] {
  display: block;
}
```

Commit : `Ajoute la lightbox et le carrousel en JavaScript`

## 7. Ce qui reste à faire toi-même

1. **Vidéo** de `la-librairie.html` : trouve-la sur Pexels (recherche « bookstore reading event »), avec les sous-titres déjà dans l'image, et mets-la dans `medias/rencontre.mp4`. Note son auteur dans `mentions-legales.html` à la place de `[auteur, Pexels]`.
2. **README.md** : ajoute l'URL du site après la mise en ligne.
3. **NOTES.md** : remplis chaque section, et dans « L'IA » note que tu t'es fait aider par Claude et ce que tu as corrigé.
4. **Mise en ligne** : les fichiers sont dans le sous-dossier `sae105-sae105-2026-jennycece-lisa copie`. Pour GitHub Pages, le plus simple est de les remonter à la racine du dépôt.

Commit : `Ajoute la vidéo et complète les crédits`
