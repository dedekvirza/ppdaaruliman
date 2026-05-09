import { collection, query, orderBy, limit, getDocs, addDoc, serverTimestamp, where, doc, updateDoc, deleteDoc } from 'firebase/firestore';
import { db, handleFirestoreError, OperationType } from '@/lib/firebase';

export const getLatestNews = async (count = 3) => {
  try {
    const q = query(collection(db, 'news'), orderBy('date', 'desc'), limit(count));
    const querySnapshot = await getDocs(q);
    return querySnapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
  } catch (error) {
    handleFirestoreError(error, OperationType.LIST, 'news');
  }
};

export const getAnnouncements = async (count = 5) => {
  try {
    const q = query(collection(db, 'announcements'), orderBy('date', 'desc'), limit(count));
    const querySnapshot = await getDocs(q);
    return querySnapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
  } catch (error) {
    handleFirestoreError(error, OperationType.LIST, 'announcements');
  }
};

export const getSchedules = async () => {
  try {
    const q = query(collection(db, 'schedules'), orderBy('day'), orderBy('time'));
    const querySnapshot = await getDocs(q);
    return querySnapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
  } catch (error) {
    handleFirestoreError(error, OperationType.LIST, 'schedules');
  }
};

export const submitRegistration = async (data: any) => {
  try {
    const docRef = await addDoc(collection(db, 'students'), {
      ...data,
      status: 'pending',
      createdAt: serverTimestamp(),
    });
    return docRef.id;
  } catch (error) {
    handleFirestoreError(error, OperationType.CREATE, 'students');
  }
};

export const searchAlumni = async (searchTerm: string) => {
  try {
    const q = query(
      collection(db, 'alumni'),
      where('fullName', '>=', searchTerm),
      where('fullName', '<=', searchTerm + '\uf8ff'),
      limit(20)
    );
    const querySnapshot = await getDocs(q);
    return querySnapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
  } catch (error) {
    handleFirestoreError(error, OperationType.LIST, 'alumni');
  }
};

export const getReports = async () => {
  try {
    const q = query(collection(db, 'reports'), orderBy('year', 'desc'), orderBy('month', 'desc'));
    const querySnapshot = await getDocs(q);
    return querySnapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
  } catch (error) {
    handleFirestoreError(error, OperationType.LIST, 'reports');
  }
};

export const getActivities = async (count = 8) => {
  try {
    const q = query(collection(db, 'activities'), orderBy('date', 'desc'), limit(count));
    const querySnapshot = await getDocs(q);
    return querySnapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
  } catch (error) {
    handleFirestoreError(error, OperationType.LIST, 'activities');
  }
};
