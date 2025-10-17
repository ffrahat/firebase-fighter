// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import {getAuth} from "firebase/auth"
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyDETuZghVoCi7cGI5JpPaG2YFDpV0MI_fw",
  authDomain: "fir-fighter-3d022.firebaseapp.com",
  projectId: "fir-fighter-3d022",
  storageBucket: "fir-fighter-3d022.firebasestorage.app",
  messagingSenderId: "1078514309709",
  appId: "1:1078514309709:web:48454799d3a72db5b31a04"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);