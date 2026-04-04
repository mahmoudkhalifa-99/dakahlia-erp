
import { initializeApp } from 'firebase/app';
import { initializeFirestore, persistentLocalCache, persistentMultipleTabManager, getFirestore } from 'firebase/firestore';
import { getAuth } from 'firebase/auth';
import firebaseConfig from './firebase-applet-config.json';

const app = initializeApp(firebaseConfig);

/**
 * تهيئة Firestore مع تحسينات الاتصال:
 * 1. تفعيل experimentalForceLongPolling لحل مشكلة الـ 10 ثواني timeout في الشبكات الضعيفة أو المقيدة.
 * 2. تفعيل التخزين المحلي المتعدد التبويبات لضمان عمل النظام بدون إنترنت بشكل كامل.
 */
const db = initializeFirestore(app, {
  localCache: persistentLocalCache({ 
    tabManager: persistentMultipleTabManager() 
  }),
  experimentalForceLongPolling: true // حل جذري لمشكلة "Could not reach Cloud Firestore backend"
}, firebaseConfig.firestoreDatabaseId);

const auth = getAuth(app);

export { db, auth };
