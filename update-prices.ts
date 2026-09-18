import { loadEnvConfig } from '@next/env';
loadEnvConfig(process.cwd());
import { initializeApp } from "firebase/app";
import { getFirestore, collection, getDocs, doc, updateDoc, initializeFirestore } from "firebase/firestore";
import { getAuth, signInWithEmailAndPassword } from "firebase/auth";

const firebaseConfig = {
  apiKey: process.env.NEXT_PUBLIC_FIREBASE_API_KEY,
  authDomain: process.env.NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN,
  projectId: process.env.NEXT_PUBLIC_FIREBASE_PROJECT_ID,
  storageBucket: process.env.NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET,
  messagingSenderId: process.env.NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID,
  appId: process.env.NEXT_PUBLIC_FIREBASE_APP_ID,
  measurementId: process.env.NEXT_PUBLIC_FIREBASE_MEASUREMENT_ID,
};

const app = initializeApp(firebaseConfig);
const db = initializeFirestore(app, { experimentalForceLongPolling: true });
const auth = getAuth(app);

async function updatePrices() {
  console.log("Starting price update...");
  
  try {
    console.log("Authenticating with Firebase...");
    await signInWithEmailAndPassword(auth, "prateeksengar8882@gmail.com", "prateeksengar8882");
    console.log("Authenticated successfully.");
  } catch (err) {
    console.error("Failed to authenticate:", err);
    process.exit(1);
  }

  const snapshot = await getDocs(collection(db, "products"));
  let count = 0;

  for (const docSnap of snapshot.docs) {
    const productRef = doc(db, "products", docSnap.id);
    await updateDoc(productRef, {
      price: 50,
      quantities: [
        { label: "25ml", price: 50 },
        { label: "50ml", price: 100 },
        { label: "100ml", price: 150 }
      ]
    });
    console.log(`Updated product: ${docSnap.id}`);
    count++;
  }

  console.log(`Update complete! Successfully updated ${count} products.`);
  process.exit(0);
}

updatePrices();
