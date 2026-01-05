import { initializeApp } from 'firebase/app';
import { getFirestore } from 'firebase/firestore';

const firebaseConfig = {
  apiKey: 'AIzaSyD6F9mwGM6ii8wWR6Ix_5ORaaMcV3LY-ok',
  authDomain: 'jobhunt-bfd42.firebaseapp.com',
  projectId: 'jobhunt-bfd42',
  storageBucket: 'jobhunt-bfd42.firebasestorage.app',
  messagingSenderId: '284359969650',
  appId: '1:284359969650:web:9f8bd0bec72694b60c2beb',
  measurementId: 'G-NRZTWEFL02',
};

const app = initializeApp(firebaseConfig);

export const db = getFirestore(app);
