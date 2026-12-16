import { initializeApp } from "https://www.gstatic.com/firebasejs/11.10.0/firebase-app.js";
import {
  addDoc,
  collection,
  getFirestore,
  serverTimestamp
} from "https://www.gstatic.com/firebasejs/11.10.0/firebase-firestore.js";

const firebaseConfig = {
  apiKey: "AIzaSyAswC5oLYXQlkv8JBs1mY2S4WzdmrC7YHo",
  authDomain: "brasaburguer-5bf17.firebaseapp.com",
  projectId: "brasaburguer-5bf17",
  storageBucket: "brasaburguer-5bf17.firebasestorage.app",
  messagingSenderId: "337020144840",
  appId: "1:337020144840:web:c46fe34754f8be4e2ee9fd",
  measurementId: "G-CEXCS2040P"
};

const app = initializeApp(firebaseConfig);
const db = getFirestore(app);

export function registrarPedido(pedido) {
  return addDoc(collection(db, "pedidos"), {
    ...pedido,
    criadoEm: serverTimestamp()
  });
}