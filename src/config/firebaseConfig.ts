
import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyCoLR_5MKms_J8wFXP2F24aFkDgZcisgto",
  authDomain: "bitacora-aclo-e53bd.firebaseapp.com",
  projectId: "bitacora-aclo-e53bd",
  storageBucket: "bitacora-aclo-e53bd.firebasestorage.app",
  messagingSenderId: "159050533085",
  appId: "1:159050533085:web:048dbb7035545b9b67f334"
};

const app = initializeApp(firebaseConfig);

export const auth = getAuth(app);
export const db = getFirestore(app);

export default app;
