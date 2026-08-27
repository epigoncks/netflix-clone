// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
import { createUserWithEmailAndPassword, getAuth, onAuthStateChanged, signInWithEmailAndPassword, signOut, updateProfile } from "firebase/auth/cordova";
import { addDoc, collection, getDocs, getFirestore, query, where } from "firebase/firestore/lite";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyDuvBIVDNou6KMSXmwtIlyecU9kjbnWySs",
  authDomain: "netflix-clone-283a9.firebaseapp.com",
  projectId: "netflix-clone-283a9",
  storageBucket: "netflix-clone-283a9.firebasestorage.app",
  messagingSenderId: "736741562342",
  appId: "1:736741562342:web:7497cb3868af6a99cce827",
  measurementId: "G-SE7KNLFFFM"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);
const auth = getAuth(app);
const db = getFirestore(app);

const signup = async (name, email, password) => {
    try {
        const res = await createUserWithEmailAndPassword(auth, email, password);
        const user = res.user;
        await updateProfile(user, {displayName: name});
        await addDoc(collection(db, "user"), {
            uid: user.uid,
            name,
            authProvider: "local",
            email,
        });
    } catch (error) {
        console.log(error);
        throw error;
    }
}

const login = async (email, password) => {
    try {
        const res = await signInWithEmailAndPassword(auth, email, password);
        return res.user;
    } catch (error) {
        console.log(error);
        throw error;
    }
}

const logout = async () => {
    try {
        await signOut(auth);
    } catch (error) {
        console.log(error);
        throw error;
    }
}

const getUsername = async (user) => {
    if (user.displayName) return user.displayName;

    const usersQuery = query(collection(db, "user"), where("uid", "==", user.uid));
    const usersSnapshot = await getDocs(usersQuery);
    return usersSnapshot.empty ? user.email : usersSnapshot.docs[0].data().name;
}

export { auth, getUsername, login, logout, onAuthStateChanged, signup };

