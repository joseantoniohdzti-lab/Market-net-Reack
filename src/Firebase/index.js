import firebase  from "firebase/app";
import "firebase/auth";
import "firebase/firebase-storage";
import "firebase/firestore";

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyAOs6q6ccx4xlDtAVltJdnlGFlIl1_M-8I",
  authDomain: "ecomers-715bd.firebaseapp.com",
  projectId: "ecomers-715bd",
  storageBucket: "ecomers-715bd.firebasestorage.app",
  messagingSenderId: "170913970451",
  appId: "1:170913970451:web:00309b98bcca8376e4c2e6"
};

const fireBaseApp = !firebase.apps.length ?  firebase.initializeApp(firebaseConfig) : firebase.app();

const db = firebase.firestore(); //base de datos
const auth = firebase.auth();  // autenticación
const  storage = firebase.storage(); 

export const uploadImage = (file) => {
    return new Promise((resolve , reject) => {
        const  uploadProcess = storage.ref(`imagenes/${file.name}-${file.lastModified}`).put(file); 

        uploadProcess.on(
            "state_changed",
            (snapshot) => {
                console.log("La imagen se está subiendo", snapshot);
            },
            (error) => {
                reject(error);
            },
            () => {
                storage
                    .ref("imagenes")
                    .child(`${file.name}-${file.lastModified}`)
                    .getDownloadURL()
                    .then(resolve)
                    .catch(reject);
            }
        );
    });
}