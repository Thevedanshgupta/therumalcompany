import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
    apiKey: "AIzaSyDWfMlvBWUMf6x1PUvldfnaapUGuQrAg5A",
    authDomain: "therumalcompany.firebaseapp.com",
    projectId: "therumalcompany",
    storageBucket: "therumalcompany.firebasestorage.app",
    messagingSenderId: "185224703130",
    appId: "1:185224703130:web:15d25b8401ddb0c6660323",
    measurementId: "G-V2NWTSHJ2S" 
};


const app = initializeApp(firebaseConfig);

export const db = getFirestore(app);

// Import the functions you need from the SDKs you need import { initializeApp } from "firebase/app"; import { getAnalytics } from "firebase/analytics"; // TODO: Add SDKs for Firebase products that you want to use // https://firebase.google.com/docs/web/setup#available-libraries // Your web app's Firebase configuration // For Firebase JS SDK v7.20.0 and later, measurementId is optional const firebaseConfig = { apiKey: , authDomain: , projectId: , storageBucket: , messagingSenderId: , appId: , }; // Initialize Firebase const app = initializeApp(firebaseConfig); const analytics = getAnalytics(app);