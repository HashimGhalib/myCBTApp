import { initializeApp } from "firebase/app";
import { getDatabase, /*set, ref*/ } from "firebase/database"
import { getAuth } from "firebase/auth"; 

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyBpEdal9DOnixJK-3zpFyZg-M259e5NrxM",
  authDomain: "waecproject-310b2.firebaseapp.com",
  projectId: "waecproject-310b2",
  storageBucket: "waecproject-310b2.firebasestorage.app",
  messagingSenderId: "429602414372",
  appId: "1:429602414372:web:1304350501619189789db1"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const db = getDatabase(app);
const auth = getAuth(app);

// Reference


// function Set() {
//   for (let year = 2001; year<=2014; year++) {
//   const questionsRef = ref(db, `questions/jamb/accounting/accounting${year}`);

//   set(questionsRef,   {
//       number: '49',
//       question: ',The structure labelled I is',
//       options: {
//         A: 'tactile',
//         B: 'radiosensitive',
//         C: 'photosensitive',
//         D: 'chemoreceptive'
//       },
//       answer: 'A',
//       hasPassage: '',
//       image: 'resources/physics/2001/question6.jpg',
//       sectInstruction: 'UME 2018Questions',
//       sectValue: '1'
//       })
//       .then(() => console.log("Question added successfully"))
//       .catch((error) => console.error("Error adding question:", error));
//   }}

// Set()

export { app, db, auth };