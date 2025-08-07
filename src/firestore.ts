import admin from 'firebase-admin';

admin.initializeApp({
  credential: admin.credential.cert(JSON.parse(process.env.FIREBASE_SERVICE_ACCOUNT_KEY!)),
});

const db = admin.firestore();

export async function saveJobToFirestore(jobId: string, data: any) {
  await db.collection('itineraries').doc(jobId).set(data);
}

export async function updateJobStatus(jobId: string, update: any) {
  await db.collection('itineraries').doc(jobId).update(update);
}
