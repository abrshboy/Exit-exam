
import React, { useState, useEffect } from 'react';
import { 
  Mail, 
  Lock, 
  Eye, 
  EyeOff, 
  GraduationCap,
  ChevronRight,
  LogOut
} from 'lucide-react';
import { initializeApp } from 'firebase/app';
import { 
  getAuth, 
  signInWithEmailAndPassword, 
  createUserWithEmailAndPassword, 
  signInWithPopup, 
  GoogleAuthProvider,
  onAuthStateChanged,
  signOut,
  User as FirebaseUser
} from 'firebase/auth';

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyC49iu36U4_b77NDcopZrGsLuBjtZSsFs8",
  authDomain: "exampro-ce268.firebaseapp.com",
  projectId: "exampro-ce268",
  storageBucket: "exampro-ce268.firebasestorage.app",
  messagingSenderId: "464783800574",
  appId: "1:464783800574:web:b7c4c828c76a7d75ba4daf",
  measurementId: "G-RPPV9XL82W"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const auth = getAuth(app);
const googleProvider = new GoogleAuthProvider();

const GoogleIcon = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4"/>
    <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853"/>
    <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l3.66-2.84z" fill="#FBBC05"/>
    <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335"/>
  </svg>
);

const App: React.FC = () => {
  const [user, setUser] = useState<FirebaseUser | null>(null);
  const [isLogin, setIsLogin] = useState(true);
  const [isLoading, setIsLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
      setUser(currentUser);
    });
    return () => unsubscribe();
  }, []);

  const handleAuth = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    setError(null);
    try {
      if (isLogin) {
        await signInWithEmailAndPassword(auth, email, password);
      } else {
        await createUserWithEmailAndPassword(auth, email, password);
      }
    } catch (err: any) {
      console.error(err);
      setError(err.message || "An authentication error occurred.");
    } finally {
      setIsLoading(false);
    }
  };

  const handleGoogleSignIn = async () => {
    setIsLoading(true);
    setError(null);
    try {
      await signInWithPopup(auth, googleProvider);
    } catch (err: any) {
      console.error(err);
      setError(err.message || "Google sign-in failed.");
    } finally {
      setIsLoading(false);
    }
  };

  const handleSignOut = async () => {
    await signOut(auth);
  };

  if (user) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center p-6 bg-white selection:bg-zinc-900 selection:text-white">
        <div className="max-w-md w-full text-center space-y-6 animate-fade-in">
          <div className="flex justify-center mb-4">
            <div className="bg-zinc-950 p-4 rounded-full shadow-xl">
              <GraduationCap size={48} className="text-white" />
            </div>
          </div>
          <h1 className="text-3xl font-extrabold tracking-tight">Welcome, {user.displayName || user.email}</h1>
          <p className="text-zinc-500 font-medium text-sm">
            Authenticated as <span className="text-zinc-950 font-bold">{user.email}</span>
          </p>
          <div className="pt-4">
            <button 
              onClick={handleSignOut}
              className="flex items-center justify-center gap-2 w-full py-3.5 bg-zinc-950 text-white rounded-xl font-bold hover:bg-zinc-800 transition-all active:scale-[0.98]"
            >
              <LogOut size={18} />
              Sign Out
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen w-full flex flex-col bg-white text-zinc-950 selection:bg-zinc-900 selection:text-white">
      <nav className="flex items-center justify-between px-6 py-8 md:px-12 max-w-7xl mx-auto w-full">
        <div className="flex items-center gap-2">
          <div className="bg-zinc-950 p-1.5 rounded-lg">
            <GraduationCap size={20} className="text-white" />
          </div>
          <span className="font-bold text-lg tracking-tight uppercase">ExamPro</span>
        </div>
        <div className="hidden md:flex items-center gap-8">
          <button 
            onClick={() => { setIsLogin(!isLogin); setError(null); }}
            className="text-sm font-bold border border-zinc-200 px-5 py-2 rounded-full hover:bg-zinc-50 transition-all"
          >
            {isLogin ? 'Create Account' : 'Sign In'}
          </button>
        </div>
      </nav>

      <main className="flex-1 flex flex-col items-center justify-center px-6 pb-12">
        <div className="w-full max-w-md animate-fade-in">
          <div className="text-center mb-10">
            <h1 className="text-3xl font-extrabold tracking-tight mb-3">
              {isLogin ? 'Welcome back' : 'Start your journey'}
            </h1>
            <p className="text-zinc-500 font-medium">
              {isLogin 
                ? 'Enter your credentials to access your secure portal.' 
                : 'Join thousands of students and educators today.'}
            </p>
          </div>

          <button 
            onClick={handleGoogleSignIn}
            className="w-full flex items-center justify-center gap-3 py-3 border border-zinc-200 rounded-xl font-bold text-sm hover:bg-zinc-50 transition-all active:scale-[0.99] mb-6"
          >
            <GoogleIcon />
            Continue with Google
          </button>

          <div className="relative mb-6">
            <div className="absolute inset-0 flex items-center">
              <span className="w-full border-t border-zinc-100"></span>
            </div>
            <div className="relative flex justify-center text-xs uppercase font-bold tracking-widest text-zinc-400">
              <span className="bg-white px-4">OR</span>
            </div>
          </div>

          {error && (
            <div className="mb-4 p-3 text-xs font-bold text-red-600 bg-red-50 rounded-lg border border-red-100">
              {error}
            </div>
          )}

          <form onSubmit={handleAuth} className="space-y-4">
            <div className="space-y-1">
              <label className="text-xs font-bold uppercase tracking-widest text-zinc-400 ml-1">Email</label>
              <div className="relative">
                <Mail className="absolute left-4 top-1/2 -translate-y-1/2 text-zinc-400" size={18} />
                <input
                  type="email"
                  required
                  placeholder="name@example.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full border border-zinc-200 rounded-xl py-3 pl-12 pr-4 text-sm font-medium input-focus-ring placeholder:text-zinc-300 transition-all bg-zinc-50/50"
                />
              </div>
            </div>

            <div className="space-y-1">
              <label className="text-xs font-bold uppercase tracking-widest text-zinc-400 ml-1">Password</label>
              <div className="relative">
                <Lock className="absolute left-4 top-1/2 -translate-y-1/2 text-zinc-400" size={18} />
                <input
                  type={showPassword ? 'text' : 'password'}
                  required
                  placeholder="••••••••"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full border border-zinc-200 rounded-xl py-3 pl-12 pr-12 text-sm font-medium input-focus-ring placeholder:text-zinc-300 transition-all bg-zinc-50/50"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-4 top-1/2 -translate-y-1/2 text-zinc-400 hover:text-zinc-950 transition-colors"
                >
                  {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                </button>
              </div>
            </div>

            <button
              type="submit"
              disabled={isLoading}
              className="w-full bg-zinc-950 text-white rounded-xl py-3.5 font-bold text-sm flex items-center justify-center gap-2 hover:bg-zinc-800 transition-all active:scale-[0.98] disabled:opacity-50 mt-6"
            >
              {isLoading ? (
                <span className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
              ) : (
                <>
                  {isLogin ? 'Sign In' : 'Create Account'}
                  <ChevronRight size={18} />
                </>
              )}
            </button>
          </form>

          <p className="mt-8 text-center text-sm font-medium text-zinc-500">
            {isLogin ? "Don't have an account?" : "Already have an account?"}{' '}
            <button 
              onClick={() => { setIsLogin(!isLogin); setError(null); }}
              className="text-zinc-950 font-bold hover:underline"
            >
              {isLogin ? 'Sign up' : 'Log in'}
            </button>
          </p>
        </div>
      </main>

      <footer className="w-full py-8 border-t border-zinc-100 px-12">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-4 text-zinc-400 text-[10px] uppercase font-bold tracking-[0.2em]">
          <span>© 2025 ExamPro Inc.</span>
        </div>
      </footer>
    </div>
  );
};

export default App;
