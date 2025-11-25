# Vision - Boutique E-Commerce de Luxe

Boutique en ligne de vêtements de luxe développée avec Next.js 14, Supabase et Stripe.

## 🚀 Fonctionnalités

### Front-end
- ✅ Landing page moderne et luxueuse
- ✅ Catalogue de produits avec filtres et tri
- ✅ Pages produits détaillées
- ✅ Panier d'achat persistant (Zustand)
- ✅ Système d'authentification
- ✅ Espace compte utilisateur
- ✅ Gestion des adresses de livraison
- ✅ Système de favoris
- ✅ Processus de checkout en plusieurs étapes
- ✅ Suivi de commandes
- ✅ Codes promo
- ✅ Design responsive et élégant

### Admin
- ✅ Dashboard avec statistiques
- ✅ Gestion des produits (CRUD)
- ✅ Gestion des commandes
- ✅ Gestion des clients
- ✅ Système de notifications

### Technique
- ✅ Next.js 14 avec App Router
- ✅ TypeScript
- ✅ Tailwind CSS
- ✅ Supabase (Base de données PostgreSQL)
- ✅ Stripe (Paiements sécurisés)
- ✅ Zustand (State management)
- ✅ React Hot Toast (Notifications)
- ✅ Lucide Icons

## 📦 Installation

1. **Cloner le projet**
```bash
git clone <votre-repo>
cd Vision
```

2. **Installer les dépendances**
```bash
npm install
```

3. **Configurer les variables d'environnement**

Créez un fichier `.env` à la racine du projet:

```env
# Supabase
NEXT_PUBLIC_SUPABASE_URL=votre_url_supabase
NEXT_PUBLIC_SUPABASE_ANON_KEY=votre_clé_anonyme_supabase
SUPABASE_SERVICE_ROLE_KEY=votre_clé_service_supabase

# Stripe
NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY=votre_clé_publique_stripe
STRIPE_SECRET_KEY=votre_clé_secrète_stripe
STRIPE_WEBHOOK_SECRET=votre_secret_webhook_stripe

# App
NEXT_PUBLIC_APP_URL=http://localhost:3000
```

4. **Configurer Supabase**

Exécutez le script SQL dans `src/lib/supabase/schema.sql` dans votre console Supabase pour créer:
- Les tables (users, products, orders, cart_items, addresses, promo_codes, etc.)
- Les Row Level Security policies
- Les fonctions et triggers

5. **Configurer Stripe**

- Créez un compte Stripe
- Configurez les webhooks pour pointer vers `/api/webhooks/stripe`
- Ajoutez vos clés dans le fichier `.env`

6. **Lancer le serveur de développement**
```bash
npm run dev
```

Ouvrez [http://localhost:3000](http://localhost:3000) dans votre navigateur.

## 🗂️ Structure du projet

```
Vision/
├── src/
│   ├── app/                    # Pages Next.js (App Router)
│   │   ├── admin/             # Panel d'administration
│   │   ├── auth/              # Authentification
│   │   ├── compte/            # Compte utilisateur
│   │   ├── collections/       # Pages de collections
│   │   ├── commandes/         # Commandes et checkout
│   │   ├── panier/            # Panier d'achat
│   │   ├── produits/          # Pages produits
│   │   └── api/               # API Routes
│   ├── components/            # Composants React
│   │   ├── layout/            # Header, Footer, Hero, etc.
│   │   ├── products/          # Composants produits
│   │   ├── cart/              # Composants panier
│   │   ├── auth/              # Composants auth
│   │   └── ui/                # Composants UI réutilisables
│   ├── lib/                   # Utilitaires et configurations
│   │   ├── supabase/          # Client Supabase
│   │   └── stripe/            # Client Stripe
│   ├── store/                 # State management (Zustand)
│   └── types/                 # Types TypeScript
├── public/                    # Assets statiques
└── package.json
```

## 🎨 Personnalisation

### Couleurs
Les couleurs sont définies dans `tailwind.config.ts`:
- `primary`: Couleurs principales (bleu marine)
- `gold`: Couleurs dorées pour les accents

### Polices
- **Playfair Display**: Titres et logo (serif)
- **Inter**: Texte principal (sans-serif)

## 📱 Pages principales

- `/` - Landing page
- `/collections/[category]` - Pages de collections
- `/produits/[id]` - Page produit
- `/panier` - Panier d'achat
- `/commandes/checkout` - Processus de paiement
- `/commandes/[id]` - Détails et suivi de commande
- `/compte` - Espace compte utilisateur
- `/auth` - Connexion/Inscription
- `/admin` - Panel d'administration

## 🔐 Sécurité

- Row Level Security (RLS) activé sur toutes les tables Supabase
- Authentification gérée par Supabase Auth
- Paiements sécurisés via Stripe
- Variables d'environnement pour les clés sensibles
- Validation des données côté serveur

## 🚀 Déploiement

### Vercel (Recommandé)
```bash
npm run build
vercel deploy
```

### Autres plateformes
Le projet peut être déployé sur n'importe quelle plateforme supportant Next.js:
- Netlify
- Railway
- AWS Amplify
- etc.

## 📝 TODO

- [ ] Intégrer l'upload d'images produits (Supabase Storage)
- [ ] Ajouter la recherche de produits
- [ ] Implémenter les filtres avancés
- [ ] Ajouter les avis clients
- [ ] Intégrer un système de wishlist partageable
- [ ] Ajouter les notifications email (via Resend ou SendGrid)
- [ ] Implémenter la gestion des stocks en temps réel
- [ ] Ajouter des analytics (Google Analytics, Plausible)

## 🤝 Contribution

Les contributions sont les bienvenues ! N'hésitez pas à ouvrir une issue ou un pull request.

## 📄 Licence

Ce projet est sous licence MIT.

## 👨‍💻 Support

Pour toute question ou support, contactez: support@vision-luxury.com

---

**Vision** - L'excellence du luxe à portée de main 🌟
