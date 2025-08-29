# FC Ultimate Team — Frontend (Faux UI)

This project contains a minimalist frontend inspired by the EA Sports FC Ultimate Team web app (https://www.ea.com/ea-sports-fc/ultimate-team/web-app/). It is not affiliated with EA and does not include proprietary assets or functionality. It is intended as a UI scaffold only.

## Run locally

- npm start — start the development server (http://localhost:3000)
- npm run build — production build

## Structure

- src/components/TopNav.js — top navigation bar
- src/components/Sidebar.js — left navigation with primary sections
- src/components/pages/* — page placeholders (Accueil, Équipes, Transferts, Boutique, Club)
- src/App.js — app layout and state-based navigation (no router dependency)

## Notes

- No external routing library is used; navigation is handled by React state to keep dependencies minimal.
- All content is mock/demo. Replace with real APIs and data as needed.
- Visuals aim for a dark theme inspired by the referenced app without copying exact designs or assets.

### Authentification (écran de connexion)
- À l'ouverture, une page de connexion s'affiche avec un design très proche de la page EA, mais réalisé avec notre propre CSS/markup (aucun asset ni code propriétaire). 
- Cette connexion est purement démonstrative: aucune requête vers les services EA n'est effectuée.
- Saisissez un email valide et un mot de passe non vide, puis cliquez sur "Se connecter" pour accéder à l'app.
- "Rester connecté" persiste l'état en localStorage (ou sessionStorage si décoché).
- "Déconnexion" dans la barre supérieure efface l'état et ramène à l'écran de connexion.

---

# Getting Started with Create React App

This project was bootstrapped with [Create React App](https://github.com/facebook/create-react-app).

## Available Scripts

In the project directory, you can run:

### `npm start`

Runs the app in the development mode.\
Open [http://localhost:3000](http://localhost:3000) to view it in your browser.

The page will reload when you make changes.\
You may also see any lint errors in the console.

### `npm test`

Launches the test runner in the interactive watch mode.\
See the section about [running tests](https://facebook.github.io/create-react-app/docs/running-tests) for more information.

### `npm run build`

Builds the app for production to the `build` folder.\
It correctly bundles React in production mode and optimizes the build for the best performance.

The build is minified and the filenames include the hashes.\
Your app is ready to be deployed!

See the section about [deployment](https://facebook.github.io/create-react-app/docs/deployment) for more information.

### `npm run eject`

**Note: this is a one-way operation. Once you `eject`, you can't go back!**

If you aren't satisfied with the build tool and configuration choices, you can `eject` at any time. This command will remove the single build dependency from your project.

Instead, it will copy all the configuration files and the transitive dependencies (webpack, Babel, ESLint, etc) right into your project so you have full control over them. All of the commands except `eject` will still work, but they will point to the copied scripts so you can tweak them. At this point you're on your own.

You don't have to ever use `eject`. The curated feature set is suitable for small and middle deployments, and you shouldn't feel obligated to use this feature. However we understand that this tool wouldn't be useful if you couldn't customize it when you are ready for it.

## Learn More

You can learn more in the [Create React App documentation](https://facebook.github.io/create-react-app/docs/getting-started).

To learn React, check out the [React documentation](https://reactjs.org/).

### Code Splitting

This section has moved here: [https://facebook.github.io/create-react-app/docs/code-splitting](https://facebook.github.io/create-react-app/docs/code-splitting)

### Analyzing the Bundle Size

This section has moved here: [https://facebook.github.io/create-react-app/docs/analyzing-the-bundle-size](https://facebook.github.io/create-react-app/docs/analyzing-the-bundle-size)

### Making a Progressive Web App

This section has moved here: [https://facebook.github.io/create-react-app/docs/making-a-progressive-web-app](https://facebook.github.io/create-react-app/docs/making-a-progressive-web-app)

### Advanced Configuration

This section has moved here: [https://facebook.github.io/create-react-app/docs/advanced-configuration](https://facebook.github.io/create-react-app/docs/advanced-configuration)

### Deployment

This section has moved here: [https://facebook.github.io/create-react-app/docs/deployment](https://facebook.github.io/create-react-app/docs/deployment)

### `npm run build` fails to minify

This section has moved here: [https://facebook.github.io/create-react-app/docs/troubleshooting#npm-run-build-fails-to-minify](https://facebook.github.io/create-react-app/docs/troubleshooting#npm-run-build-fails-to-minify)
