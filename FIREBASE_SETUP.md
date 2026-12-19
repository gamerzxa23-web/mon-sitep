# ZIE Lyrics — configuration Firebase

La version préparée de l'application ajoute une page de connexion/inscription et protège l'accès au studio avec Firebase Authentication.

## Fournisseurs actuellement pris en charge dans le code
- E-mail et mot de passe : inscription, connexion et réinitialisation du mot de passe.
- Google : connexion par fenêtre OAuth.

Apple, Facebook et téléphone/SMS ne sont pas activés dans cette version : ils demandent des paramètres OAuth/SMS supplémentaires dans Firebase et auprès des fournisseurs.

## Configuration
1. Dans Firebase Console, crée un projet et ajoute une application Web.
2. Ouvre Authentication > Sign-in method et active E-mail/Mot de passe et Google.
3. Dans Authentication > Settings > Authorized domains, ajoute le domaine de ton hébergement.
4. Dans les variables d'environnement de l'hébergement, ajoute :
   - VITE_FIREBASE_API_KEY
   - VITE_FIREBASE_AUTH_DOMAIN
   - VITE_FIREBASE_PROJECT_ID
   - VITE_FIREBASE_STORAGE_BUCKET
   - VITE_FIREBASE_MESSAGING_SENDER_ID
   - VITE_FIREBASE_APP_ID
5. En local, copie .env.example en .env.local et renseigne les mêmes valeurs.

Ne publie jamais le fichier .env.local. Les fonctions de création de paroles, de design, de prévisualisation et d'export restent dans l'application d'origine.

Le ZIP préparé à télécharger depuis la conversation contient l'intégration dans le projet complet. Ce dépôt conserve également le ZIP source initial.
