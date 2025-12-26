import { useState, useEffect } from 'react';
import { signInAnonymously, onAuthStateChanged } from 'firebase/auth';
import { auth } from '../config/firebase';

/**
 * Firebase 인증 상태 관리 훅
 */
export const useAuth = () => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const initAuth = async () => {
      try {
        // 익명 로그인
        await signInAnonymously(auth);
      } catch (err) {
        console.error('Auth Error:', err);
        setError(err.message);
      }
    };

    initAuth();

    // 인증 상태 변경 리스너
    const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
      setUser(currentUser);
      setLoading(false);
    });

    return () => unsubscribe();
  }, []);

  return { user, loading, error };
};

export default useAuth;
