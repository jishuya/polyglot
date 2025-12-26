import { useState, useEffect } from 'react';
import {
  collection,
  doc,
  setDoc,
  deleteDoc,
  onSnapshot,
} from 'firebase/firestore';
import { db, appId } from '../config/firebase';

/**
 * 어휘 저장소 관리 훅
 */
export const useVocabulary = (user) => {
  const [savedVocab, setSavedVocab] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!user) {
      setSavedVocab([]);
      setLoading(false);
      return;
    }

    const vocabRef = collection(
      db,
      'artifacts',
      appId,
      'users',
      user.uid,
      'vocabulary'
    );

    const unsubscribe = onSnapshot(
      vocabRef,
      (snapshot) => {
        const docs = snapshot.docs.map((doc) => ({
          id: doc.id,
          ...doc.data(),
        }));
        setSavedVocab(docs);
        setLoading(false);
      },
      (err) => {
        console.error('Firestore Listen Error:', err);
        setLoading(false);
      }
    );

    return () => unsubscribe();
  }, [user]);

  const saveWord = async (wordObj, language) => {
    if (!user) return;

    const docId = `${language}_${wordObj.word.replace(/\s+/g, '_').toLowerCase()}`;
    const wordRef = doc(
      db,
      'artifacts',
      appId,
      'users',
      user.uid,
      'vocabulary',
      docId
    );

    await setDoc(wordRef, {
      ...wordObj,
      language,
      savedAt: Date.now(),
    });
  };

  const deleteWord = async (id) => {
    if (!user) return;

    await deleteDoc(
      doc(db, 'artifacts', appId, 'users', user.uid, 'vocabulary', id)
    );
  };

  const isWordSaved = (word, language) => {
    return savedVocab.some(
      (v) =>
        v.word.toLowerCase() === word.toLowerCase() && v.language === language
    );
  };

  return {
    savedVocab,
    loading,
    saveWord,
    deleteWord,
    isWordSaved,
  };
};

export default useVocabulary;
