# My Travel Guide (Travel Explorer)
 
Project for the course **Development of Web Based Applications (1ik163)**, Linnaeus University, Fall 2026.
 
**Authors:** Amel Naak and Mayas Chebouti
 
## About the project
 
My Travel Guide is a single page application about travel. It shows the cities we have visited (Paris, Avignon, Barcelona, Venice, Växjö...), with a photo for each one. Visitors can open a destination to read the comments of other travelers. Logged-in users can add their own comment and delete it later.
 
It is built with **Angular**, **Firebase** (Authentication and Firestore) and **Angular Material**.
 
## Pages
 
| Page | What it does |
|---|---|
| Home | Presentation of the site and a selection of destinations |
| Destinations | List of all the destinations with a rating, a budget and the number of visitor comments |
| Details | Photo of the destination and its comments. Logged-in users can add or delete a comment |
| About | Short presentation of the website |
| Login / Register | Sign in or create an account (Firebase Authentication) |
 
## How it works
 
- The **destinations** are written in the code (`src/app/data/destinations.data.ts`).
- The **comments** are stored in the Firestore database, in the collection `comments`. Each comment has: `comment`, `createdAt`, `destinationId`, `userId` and `userName`.
- A `CommentsService` (`src/app/services/comments.service.ts`) reads, adds and deletes the comments.
- **Only logged-in users** can add a comment. A user can only delete **their own** comments. This is checked in the app and also by the Firestore security rules.
- The **comment form** is validated: the comment is required and must have between 3 and 500 characters. The **register form** checks that the name, the email (valid format) and the password (at least 6 characters) are filled in.
- The navigation menu uses the **Angular Router**. The layout has a header with the menu, a main area and a footer.
- All pages use **Angular Material** components (toolbar, cards, buttons, form fields).
 
## How to run the project
 
You need [Node.js](https://nodejs.org) (version 20.19 or newer, or 22 / 24).
 
```bash
npm install
npm start
```
 
Then open `http://localhost:4200` in your browser.
 
The Firebase configuration is in `src/app/firebase.ts`.
 
## How to add users
 
There are two ways:
 
1. **In the application:** click on **Register**, fill in the form and create an account.
2. **Manually in Firebase:** open the Firebase console, go to **Authentication**, then **Users**, click **Add user**, and enter an email and a password. This user can then log in on the website.
 
## Firestore security rules
 
```
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    match /comments/{commentId} {
      allow read: if true;
      allow create: if request.auth != null
                    && request.resource.data.userId == request.auth.uid;
      allow delete: if request.auth != null
                    && resource.data.userId == request.auth.uid;
    }
  }
}
```
 
## Project structure
 
```
src/app/
  data/            list of destinations
  services/        CommentsService (Firestore)
  pages/           home, destinations, details, about, login, register
  app.*            main layout (menu, footer)
  firebase.ts      Firebase configuration
```
 