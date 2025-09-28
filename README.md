# Getting Started with Create React App

This project was bootstrapped with [Create React App](https://github.com/facebook/create-react-app).

## ==============Project Information========================

name: common-web-mvp

A fully responsive, modular React web application built with Material UI, Firebase, React Router, and reusable components.
It includes authentication, routing, carousel, file uploads, header/footer layouts, and Firestore-based data handling.

🚀 Features Overview
✅ UI & Layout

Responsive design using Material UI

Global Header with:

Logo

Top navigation menu

User avatar (logged-in state)

Burger menu for mobile

Global Footer

Hero section on the Home page

## Carousel (with dynamic cards from JSON) -----Yet to fixed

## Sub-header section added in home page (event & Business)--

✅ Routing (react-router-dom v6)

Public pages: Home, About, Events, Login

Protected pages: Profile, Payment, Upload

Automatic redirect to /login if the user accesses a secured route

/login redirects to / if user is already logged in

✅ Authentication (Firebase Google Auth)

Google Sign-In

Avatar updates dynamically:

Shows profile picture if available

Otherwise shows initials

Dropdown menu with:

Profile

Logout

User session persisted via sessionStorage

Auto redirect after login

✅ Firebase Integration

Firebase SDK v10+

Features included:

✅ Authentication (Google)

✅ Firestore (document-based data store)

✅ Firebase Storage (file/image upload)

Configurable via .env file

✅ Carousel

Implemented with react-slick

Auto sliding + dots + arrows

Responsive:

Desktop → 3 cards

Tablet → 2 cards

Mobile → 1 card

Content sourced from src/data/cards.json

✅ Image Upload + Firestore

Upload page for files

Uploads sent to Firebase Storage

Metadata stored as a Firestore document

File path + title stored for retrieval

Document read/update supported via service functions

🛠 Tech Stack
Layer Technology
UI React 18, Material UI
Routing react-router-dom v6
Auth Firebase Authentication
DB Firestore
File Upload Firebase Storage
Carousel react-slick + slick-carousel
State/Logic Hooks + Context/services
Design Tokens global.css + MUI sx props

# Project structure

src
┣ components
┃ ┣ common
┃ ┃ ┣ header
┃ ┃ ┃ ┣ Header.js
┃ ┃ ┃ ┗ Header.css
┃ ┃ ┣ footer
┃ ┃ ┃ ┣ Footer.js
┃ ┃ ┃ ┗ Footer.css
┃ ┃ ┗ carousel
┃ ┃ ┣ Carousel.js
┃ ┃ ┣ Carousel.css
┃ ┃ ┗ CarouselCard.js
┃ ┣ home
┃ ┃ ┣ HeroSection.js
┃ ┃ ┗ HeroSection.css
┣ config
┃ ┗ firebase.js
┣ data
┃ ┗ cards.json
┣ hooks
┃ ┗ useAuth.js
┣ pages
┃ ┣ Home.js
┃ ┣ About.js
┃ ┣ Events.js
┃ ┣ Login.js
┃ ┣ Profile.js
┃ ┣ Payment.js
┃ ┗ Upload.js
┣ services
┃ ┣ authService.js
┃ ┗ dataService.js
┣ styles
┃ ┗ global.css
┣ utils
┃ ┗ ProtectedRoute.js
┣ App.js
┣ index.js
┗ ...

# feature - display socienty events and businesses

src
┗ components
┗ common
┗ society-section
┣ SocietySection.js ✅ main switch component
┣ SocietySection.css ✅ styles (responsive)
┣ EventList.js ✅ loads & renders event cards
┣ EventCard.js ✅ single event card
┣ BusinessList.js ✅ loads & renders business cards
┣ BusinessCard.js ✅ single business card

## =============================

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
