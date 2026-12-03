# Application mobile Neyla Production

Enveloppe native (Capacitor) du site https://neylaproduction.ma pour iPhone et Android.
L'app charge le site en direct : chaque mise à jour du site apparaît dans l'app sans republier dans les stores.

- Nom : Neyla Production
- Identifiant : `ma.neylaproduction.app`
- Icône et écran de démarrage : `resources/icon.png` et `resources/splash.png`

## Prérequis (sur votre Mac)
- Node.js 20 ou plus récent
- Xcode (iPhone) et Android Studio (Android)
- Compte Apple Developer (99 $/an) pour l'App Store, compte Google Play Console (25 $ une fois) pour Google Play

## Étapes
```bash
cd mobile
npm install
npm run icons        # génère les icônes et écrans de démarrage
npm run add:ios      # crée le projet iOS
npm run add:android  # crée le projet Android
npm run sync
npm run open:ios     # ouvre Xcode : choisir l'équipe de signature, tester, Product > Archive
npm run open:android # ouvre Android Studio : Build > Generate Signed Bundle
```

## À savoir avant de publier
- **Apple** refuse parfois les apps qui ne sont qu'un site dans un cadre (règle 4.2, « fonctionnalités minimales »). Pour maximiser les chances, ajouter une vraie fonction native : notifications push, bouton d'appel et WhatsApp, partage, ou galerie hors ligne.
- Les deux stores demandent une politique de confidentialité en ligne (URL), des captures d'écran et une description en français.
- La version PWA (installer depuis Safari ou Chrome) fonctionne déjà sans compte développeur.
