import { initializeApp } from "firebase/app";
import { getAuth, GoogleAuthProvider} from "firebase/auth";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyDPzQ3g7PbJ6s4p4XVA-vGebXWHzW5pZEA",
  authDomain: "my-weather-app-7d9be.firebaseapp.com",
  projectId: "my-weather-app-7d9be",
  storageBucket: "my-weather-app-7d9be.appspot.com",
  messagingSenderId: "802166284027",
  appId: "1:802166284027:web:96f12d6e59062c20225a5e",
  measurementId: "G-Q62035HFNW"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

// ✅ Initialize services
const auth = getAuth(app);
const db = getFirestore(app);
const provider = new GoogleAuthProvider();


// ✅ Export them so other files can use
export { app, auth, db, provider };
