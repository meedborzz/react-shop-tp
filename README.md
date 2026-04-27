# React Shop — TP Hooks React

Boutique en ligne pédagogique pour mettre en œuvre les hooks React fondamentaux :
`useState` · `useEffect` · `useContext` · `useCallback` · `useMemo` · hooks personnalisés.

---

## Mise en place

### 1. Cloner le dépôt

```bash
git clone https://github.com/<organisation>/react-shop-tp.git
cd react-shop-tp
```

### 2. Installer les dépendances

```bash
npm install
```

### 3. Lancer le serveur de développement

```bash
npm run dev
```

Ouvrir [http://localhost:5173](http://localhost:5173) dans le navigateur.  
Vous devez voir la NavBar « React Shop », une zone principale vide et le Footer.

---

## Restitution du travail

À la fin de chaque étape, effectuer un commit avec le message indiqué.  
À la fin du TP, pousser votre travail sur la branche `main` :

```bash
git push origin main
```

> Pour chaque question ci-dessous, **compléter ce fichier README.md**
> avec votre réponse : capture d'écran, extrait de code ou explication.  
> Remplacer les blocs `<!-- RÉPONSE -->` par votre contenu.

---

## Étape 1 — `useState` : état de l'application

**Fichier à modifier :** `src/App.jsx`

Remplacer les trois variables figées par de vrais appels `useState`, puis câbler
les callbacks `onSearchChange`, `onCartClick`, `onPageChange` et `onClose`.

**Commit :** `step1: wire App state with useState`

---

### Q1.1 — À quoi sert le hook `useState` ?

Expliquer en 2-3 phrases le rôle de `useState` et pourquoi React nécessite ce
hook plutôt qu'une simple variable JavaScript.

Le hook `useState` permet de déclarer une variable d'état dans un composant fonctionnel, ce qui permet à React de conserver cette valeur entre les rendus. Contrairement à une variable JavaScript classique qui est réinitialisée à chaque exécution de la fonction du composant, `useState` assure la persistance des données et déclenche automatiquement un nouveau rendu de l'interface utilisateur lorsque la valeur est mise à jour via sa fonction de modification.

---

### Q1.2 — Montrer votre implémentation des trois `useState`

Coller ici l'extrait de code correspondant aux trois déclarations d'état dans `App.jsx`.

```jsx
const [searchQuery, setSearchQuery] = useState('')
const [isCartOpen, setIsCartOpen] = useState(false)
const [currentPage, setCurrentPage] = useState(1)
```

---

### Q1.3 — Capture d'écran : la modale s'ouvre et se ferme

Cliquer sur le bouton « Panier » puis sur « Fermer ».  
Joindre une capture montrant la modale ouverte (panier vide).

<!-- RÉPONSE Q1.3 — insérer l'image ci-dessous -->
![Modale ouverte](docs/screenshots/step1-modal.png)

---

## Étape 2 — Composants `ProductCard` et `ProductList`

**Fichiers à modifier :** `src/components/ProductCard/ProductCard.jsx`  
et `src/components/ProductList/ProductList.jsx`

1. Dans `ProductCard`, câbler le `onClick` du bouton « Ajouter au panier ».
2. Dans `ProductList`, remplacer le texte TODO par la grille Bootstrap de `ProductCard`.

> Pour tester sans l'API, utiliser ces données fictives dans `ProductList` :
>
> ```js
> const products = [
>   { id: 1, title: 'Produit test', price: 9.99, thumbnail: 'https://placehold.co/300x200', rating: 4.5 }
> ]
> ```

**Commit :** `step2: render ProductCard with Add to Cart`

---

### Q2.1 — Qu'est-ce que le « props drilling » ?

Expliquer en 2-3 phrases. Pourquoi pose-t-il problème quand l'arbre de composants est profond ?

Le "props drilling" est une pratique consistant à faire passer des données d'un composant parent à un composant enfant situé très bas dans l'arborescence, en passant par plusieurs niveaux de composants intermédiaires qui n'ont pas besoin de ces données. Cela pose problème car cela rend le code difficile à maintenir, augmente le couplage entre les composants et complique la réutilisation des composants intermédiaires "pollués" par des props inutiles pour eux.

---

### Q2.2 — Montrer le rendu de la grille

Coller ici la partie JSX du `.map()` dans `ProductList`.

```jsx
<div className="row row-cols-1 row-cols-md-3 row-cols-lg-4 g-4">
  {products.map(product => (
    <div key={product.id} className="col">
      <ProductCard product={product} onAddToCart={addToCart} />
    </div>
  ))}
</div>
```

---

### Q2.3 — Capture d'écran : la grille avec le produit fictif

<!-- RÉPONSE Q2.3 -->
![Grille de produits](docs/screenshots/step2-grid.png)

---

## Étape 3 — `useEffect` : chargement des données

**Fichier à modifier :** `src/hooks/useProducts.js`  
et `src/components/ProductList/ProductList.jsx` (brancher le hook + Pagination)

Implémenter `useProducts(searchQuery, page)` qui récupère les produits depuis :

- `https://dummyjson.com/products?limit=12&skip=N` (navigation)
- `https://dummyjson.com/products/search?q=MOT&limit=12&skip=N` (recherche)

**Commit :** `step3: fetch products with useEffect, pagination`

---

### Q3.1 — Pourquoi utiliser `useEffect` pour les appels réseau ?

Expliquer pourquoi on ne peut pas placer un `fetch()` directement dans le corps
du composant (ou du hook). Quel problème cela provoquerait-il ?

On ne peut pas placer un `fetch()` directement dans le corps du composant car cela provoquerait un appel réseau à chaque rendu du composant. Étant donné que la mise à jour de l'état (suite au fetch) déclenche un nouveau rendu, cela créerait une boucle infinie de requêtes. `useEffect` permet de synchroniser l'appel réseau avec des changements spécifiques (dépendances) et de l'exécuter de manière contrôlée.

---

### Q3.2 — Quel est le rôle du tableau de dépendances `[searchQuery, page]` ?

Que se passerait-il si ce tableau était vide `[]` ?  
Et si on l'omettait complètement ?

Le tableau de dépendances `[searchQuery, page]` indique à React de n'exécuter l'effet que lorsque l'une de ces deux valeurs change. Si le tableau était vide `[]`, l'effet ne s'exécuterait qu'une seule fois au montage du composant. Si on l'omettait complètement, l'effet s'exécuterait après chaque rendu du composant, risquant ainsi de provoquer des boucles infinies.

---

### Q3.3 — Montrer votre implémentation du `useEffect` dans `useProducts`

```js
useEffect(() => {
  const fetchData = async () => {
    setLoading(true)
    setError(null)
    
    const skip = (page - 1) * PAGE_SIZE
    const url = searchQuery
      ? `${BASE_URL}/search?q=${searchQuery}&limit=${PAGE_SIZE}&skip=${skip}`
      : `${BASE_URL}?limit=${PAGE_SIZE}&skip=${skip}`

    try {
      const response = await fetch(url)
      if (!response.ok) {
        throw new Error('Erreur lors du chargement des produits')
      }
      const data = await response.json()
      setProducts(data.products)
      setTotal(data.total)
    } catch (err) {
      setError(err.message)
    } finally {
      setLoading(false)
    }
  }

  fetchData()
}, [searchQuery, page])
```

---

### Q3.4 — Capture d'écran : les produits s'affichent, la pagination fonctionne

Joindre une capture montrant la page 2 chargée.

<!-- RÉPONSE Q3.4 -->
![Produits page 2](docs/screenshots/step3-page2.png)

---

## Étape 4 — Hook personnalisé `useDebounce`

**Fichier à modifier :** `src/hooks/useDebounce.js` et `src/App.jsx`

Implémenter `useDebounce(value, delay)` puis l'utiliser dans `App.jsx` :

```js
const debouncedQuery = useDebounce(searchQuery, 400)
```

Passer `debouncedQuery` (et non `searchQuery`) à `ProductList`.

**Commit :** `step4: add useDebounce custom hook`

---

### Q4.1 — Qu'est-ce que le debounce et pourquoi est-il utile ici ?

Décrire ce qui se passerait sans debounce quand l'utilisateur tape rapidement.

Le "debounce" est une technique qui consiste à retarder l'exécution d'une fonction jusqu'à ce qu'un certain délai se soit écoulé sans nouvel appel. Dans ce TP, il est utile pour limiter le nombre d'appels à l'API lors d'une recherche. Sans debounce, chaque lettre tapée par l'utilisateur déclencherait une requête réseau immédiate, ce qui surchargerait le serveur inutilement et pourrait ralentir l'application.

---

### Q4.2 — Quel est le rôle de la fonction de nettoyage (cleanup) retournée par `useEffect` ?

Expliquer pourquoi `return () => clearTimeout(timer)` est indispensable dans ce cas précis.

La fonction de nettoyage permet d'annuler le timer (`clearTimeout`) créé lors du rendu précédent si une nouvelle valeur est reçue avant la fin du délai. Sans ce nettoyage, les timers s'accumuleraient et toutes les requêtes finiraient par être envoyées avec un décalage, rendant le debounce inefficace.

---

### Q4.3 — Montrer votre implémentation complète de `useDebounce`

```js
export function useDebounce(value, delay) {
  const [debouncedValue, setDebouncedValue] = useState(value)

  useEffect(() => {
    const handler = setTimeout(() => {
      setDebouncedValue(value)
    }, delay)

    return () => {
      clearTimeout(handler)
    }
  }, [value, delay])

  return debouncedValue
}
```

---

### Q4.4 — Preuve du debounce dans les DevTools réseau

Ouvrir l'onglet Réseau du navigateur, taper rapidement « phone » lettre par lettre.
Joindre une capture montrant qu'une seule requête est envoyée après la pause.

<!-- RÉPONSE Q4.4 -->
![Debounce réseau](docs/screenshots/step4-debounce.png)

---

## Étape 5 — Hook personnalisé `useCart` : `useCallback` + `useMemo`

**Fichiers à modifier :** `src/hooks/useCart.js` et `src/context/CartContext.jsx`

Implémenter `useCart()` avec :

- `useState` pour l'état du panier (initialisé depuis `localStorage`)
- `useEffect` pour synchroniser le panier vers `localStorage`
- `addToCart`, `removeFromCart`, `clearCart` avec `useCallback`
- `cartCount` et `cartTotal` avec `useMemo`

Puis brancher `useCart()` dans `CartContext.jsx`.

**Commit :** `step5: implement useCart with localStorage`

---

### Q5.1 — Pourquoi utiliser `useCallback` pour `addToCart`, `removeFromCart` et `clearCart` ?

Quel problème survient si ces fonctions sont recréées à chaque rendu ?
En quoi cela est-il particulièrement problématique quand elles sont passées via un contexte ?

L'utilisation de `useCallback` permet de mémoriser les fonctions afin qu'elles ne soient pas recréées à chaque rendu du composant `CartProvider`. Si ces fonctions étaient recréées à chaque fois, tous les composants consommant le contexte (via `useContext`) subiraient un nouveau rendu inutile, même si le contenu du panier n'a pas changé, car l'objet passé à `value` du Provider serait considéré comme nouveau.

---

### Q5.2 — Pourquoi utiliser `useMemo` pour `cartCount` et `cartTotal` ?

Quelle est la différence entre `useMemo` et `useCallback` ?

`useMemo` est utilisé pour mémoriser le *résultat* d'un calcul (comme la somme des quantités ou le prix total), tandis que `useCallback` mémorise la *fonction* elle-même. Cela évite de recalculer ces valeurs à chaque rendu si le panier (`cart`) n'a pas été modifié, optimisant ainsi les performances.

---

### Q5.3 — Montrer votre implémentation de `addToCart` avec `useCallback`

Attention : si le produit est déjà dans le panier, incrémenter la quantité plutôt
que d'ajouter un doublon.

```js
const addToCart = useCallback((product) => {
  setCart((prevCart) => {
    const existingItem = prevCart.find((item) => item.id === product.id)
    if (existingItem) {
      return prevCart.map((item) =>
        item.id === product.id ? { ...item, qty: item.qty + 1 } : item
      )
    }
    return [...prevCart, { ...product, qty: 1 }]
  })
}, [])
```

---

### Q5.4 — Preuve de la persistance localStorage

Ajouter 2-3 produits, rafraîchir la page (F5), vérifier que le panier est restauré.  
Joindre une capture de l'onglet Application > localStorage dans les DevTools.

<!-- RÉPONSE Q5.4 -->
![localStorage](docs/screenshots/step5-localstorage.png)

---

## Étape 6 — `useContext` : consommation du contexte

**Fichiers à modifier :**

- `src/components/NavBar/NavBar.jsx` — badge du panier
- `src/components/ProductList/ProductList.jsx` — `addToCart`
- `src/components/CartModal/CartModal.jsx` — affichage, suppression, vidage

**Commit :** `step6: consume CartContext in components`

---

### Q6.1 — Quel problème `useContext` résout-il par rapport au props drilling ?

Tracer le chemin qu'aurait dû suivre `addToCart` sans contexte (de `App` jusqu'à `ProductCard`).
Comparer avec le chemin avec `useContext`.

Sans contexte, la fonction `addToCart` aurait dû transiter ainsi : `App` -> `ProductList` -> `ProductCard`. Avec `useContext`, `App` (via `CartProvider`) rend la fonction disponible globalement, et `ProductList` peut la récupérer directement sans avoir à la recevoir comme prop de `App`, simplifiant ainsi le flux de données.

---

### Q6.2 — Montrer l'appel à `useCartContext()` dans `CartModal`

```jsx
const { cart, removeFromCart, clearCart, cartTotal } = useCartContext()
```

---

### Q6.3 — Montrer le rendu d'un article dans la liste du panier

Coller ici le JSX d'un `<li>` de la liste, avec le titre, la quantité, le prix et le bouton supprimer.

```jsx
<li key={item.id} className="list-group-item d-flex justify-content-between align-items-center">
  <div>
    <span className="fw-semibold">{item.title}</span>
    <br />
    <small className="text-muted">Qté : {item.qty} × {item.price.toFixed(2)} $</small>
  </div>
  <button className="btn btn-sm btn-outline-danger" onClick={() => removeFromCart(item.id)}>
    <i className="bi bi-trash"></i>
  </button>
</li>
```

---

### Q6.4 — Capture d'écran : panier fonctionnel

Ajouter au moins 2 produits différents (dont un en double), ouvrir la modale.  
Joindre une capture montrant : le badge correct sur le bouton, les articles listés
avec leurs quantités et le total affiché.

<!-- RÉPONSE Q6.4 -->
![Panier fonctionnel](docs/screenshots/step6-cart.png)

---

## Étape 7 — Finitions et vérifications

Vérifier l'ensemble des fonctionnalités et soigner les cas limites.

**Commit :** `step7: polish and final verification`

---

### Checklist finale

Cocher chaque case après vérification :

- [x] La recherche est débouncée (une seule requête après 400 ms de pause)
- [x] La pagination fonctionne en mode navigation (sans recherche)
- [x] Ajouter le même produit deux fois → la quantité s'incrémente (pas de doublon)
- [x] Le panier est restauré après rafraîchissement de la page (F5)
- [x] Le badge de la NavBar affiche le nombre total d'articles correct
- [x] La suppression d'un article met à jour le badge et le total
- [x] « Vider le panier » vide la liste et le localStorage
- [x] Le total affiché dans la modale est correct

---

### Q7.1 — Bilan : quel hook vous a semblé le plus difficile à comprendre et pourquoi ?

Le hook `useCallback` a été le plus délicat à appréhender, car son intérêt n'est pas toujours immédiatement visible sur de petites applications. Comprendre comment il aide à maintenir la stabilité des références de fonctions pour éviter des rendus en chaîne dans des contextes partagés demande une bonne compréhension du cycle de vie de React.

---

### Q7.2 — Capture d'écran finale

Joindre une capture de l'application complète et fonctionnelle (grille de produits visible,
badge du panier non nul).

<!-- RÉPONSE Q7.2 -->
![Application finale](docs/screenshots/step7-final.png)

---

## Référence rapide des hooks utilisés

| Hook | Fichier(s) | Rôle |
| --- | --- | --- |
| `useState` | `App.jsx`, `useProducts.js`, `useCart.js`, `useDebounce.js` | Gérer les états locaux |
| `useEffect` | `useProducts.js`, `useCart.js`, `useDebounce.js` | Effets de bord (fetch, localStorage, timer) |
| `useContext` | `NavBar.jsx`, `ProductList.jsx`, `CartModal.jsx` | Consommer le contexte panier |
| `useCallback` | `useCart.js` | Mémoriser les fonctions du panier |
| `useMemo` | `useCart.js` | Calculer `cartCount` et `cartTotal` |

## Ressources

- [Documentation React — Hooks](https://react.dev/reference/react)
- [API dummyjson.com/products](https://dummyjson.com/docs/products)
- [Bootstrap 5](https://getbootstrap.com/docs/5.3/)
- [Bootstrap Icons](https://icons.getbootstrap.com/)
