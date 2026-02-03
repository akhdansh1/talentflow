import { createContext, useContext, useEffect, useState, ReactNode } from 'react';
import { User } from 'firebase/auth';
import { doc, getDoc, setDoc } from 'firebase/firestore';
import { auth, db } from '../config/firebase';
import { onAuthStateChanged } from 'firebase/auth';

export type UserRole = 'admin' | 'hr_manager' | 'department_manager' | 'employee';

export interface UserProfile extends User {
  role: UserRole;
  company?: string;
  department?: string;
}

interface AuthContextType {
  user: UserProfile | null;
  loading: boolean;
  isAdmin: boolean;
  isHRManager: boolean;
  isManager: boolean;
  hasAccess: (requiredRole: UserRole[]) => boolean;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider = ({ children }: { children: ReactNode }) => {
  const [user, setUser] = useState<UserProfile | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, async (firebaseUser) => {
      if (firebaseUser) {
        try {
          // Check if this is a demo account login (stored in localStorage)
          const demoRole = localStorage.getItem('demo_role');
          
          if (demoRole) {
            // Use demo role directly
            setUser({
              ...firebaseUser,
              role: demoRole as UserRole,
              company: 'Demo Company',
              department: 'Demo Department'
            } as UserProfile);
            setLoading(false);
            return;
          }
          
          // Get user profile from Firestore
          const userDoc = await getDoc(doc(db, 'users', firebaseUser.uid));
          
          if (userDoc.exists()) {
            const userData = userDoc.data();
            setUser({
              ...firebaseUser,
              role: userData.role || 'employee',
              company: userData.company,
              department: userData.department
            } as UserProfile);
          } else {
            // For demo accounts, auto-assign role based on email
            let assignedRole: UserRole = 'employee';
            if (firebaseUser.email?.includes('admin@talentflow.com')) {
              assignedRole = 'admin';
            } else if (firebaseUser.email?.includes('hr@talentflow.com')) {
              assignedRole = 'hr_manager';
            } else if (firebaseUser.email?.includes('manager@talentflow.com')) {
              assignedRole = 'department_manager';
            }
            
            // Create default profile if not exists
            const defaultProfile = {
              email: firebaseUser.email,
              role: assignedRole,
              company: 'Demo Company',
              department: 'Demo Department',
              createdAt: new Date().toISOString()
            };
            
            try {
              await setDoc(doc(db, 'users', firebaseUser.uid), defaultProfile);
            } catch (err) {
              console.log('Could not create user profile, using local role');
            }
            
            setUser({
              ...firebaseUser,
              role: assignedRole,
              company: 'Demo Company',
              department: 'Demo Department'
            } as UserProfile);
          }
        } catch (error) {
          console.error('Error fetching user profile:', error);
          
          // Fallback: assign role based on email
          let fallbackRole: UserRole = 'employee';
          if (firebaseUser.email?.includes('admin@talentflow.com')) {
            fallbackRole = 'admin';
          } else if (firebaseUser.email?.includes('hr@talentflow.com')) {
            fallbackRole = 'hr_manager';
          } else if (firebaseUser.email?.includes('manager@talentflow.com')) {
            fallbackRole = 'department_manager';
          }
          
          setUser({
            ...firebaseUser,
            role: fallbackRole,
            company: 'Demo Company',
            department: 'Demo Department'
          } as UserProfile);
        }
      } else {
        setUser(null);
        localStorage.removeItem('demo_role');
      }
      setLoading(false);
    });

    return unsubscribe;
  }, []);

  const isAdmin = user?.role === 'admin';
  const isHRManager = user?.role === 'hr_manager' || isAdmin;
  const isManager = user?.role === 'department_manager' || isHRManager;

  const hasAccess = (requiredRoles: UserRole[]): boolean => {
    if (!user) return false;
    
    // Admin has access to everything
    if (user.role === 'admin') return true;
    
    // Check if user's role is in required roles
    return requiredRoles.includes(user.role);
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        loading,
        isAdmin,
        isHRManager,
        isManager,
        hasAccess
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export const useAuthContext = () => {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuthContext must be used within an AuthProvider');
  }
  return context;
};
