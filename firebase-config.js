// Configuration Firebase
import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";

const firebaseConfig = {
  apiKey: "AIzaSyBZ1DVmL14LPvY94RNiusdiMNyAfLYD7OA",
  authDomain: "amongus-d4650.firebaseapp.com",
  databaseURL: "https://amongus-d4650-default-rtdb.europe-west1.firebasedatabase.app",
  projectId: "amongus-d4650",
  storageBucket: "amongus-d4650.firebasestorage.app",
  messagingSenderId: "223226900961",
  appId: "1:223226900961:web:d18c6f4ddd22be20c262a0",
  measurementId: "G-DHPHW452YY"
};

const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);

export default app;
