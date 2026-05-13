import { useState, useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import { Mail, Lock, Chrome } from 'lucide-react';
import { signInWithEmail, signInWithOAuth, clearError } from '@/lib/slices/authSlice';
import { AppDispatch, RootState } from '@/lib/store';
import Button from '@/components/ui/Button';
import Card from '@/components/ui/Card';
import { toast } from 'sonner';
import styles from './LoginPage.module.css';

export default function LoginPage() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const dispatch = useDispatch<AppDispatch>();
  const navigate = useNavigate();
  const { loading, error, user } = useSelector((state: RootState) => state.auth);

  useEffect(() => {
    if (user) {
      navigate('/');
    }
  }, [user, navigate]);

  useEffect(() => {
    if (error) {
      toast.error(error);
      dispatch(clearError());
    }
  }, [error, dispatch]);

  useEffect(() => {
    // Listen for OAuth completion
    const handleMessage = (event: MessageEvent) => {
      if (event.data.type === 'summon-supabase-auth-popup-done' && event.data.ok) {
        window.location.reload();
      }
    };

    window.addEventListener('message', handleMessage);
    return () => window.removeEventListener('message', handleMessage);
  }, []);

  const handleEmailSignIn = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email || !password) {
      toast.error('Please fill in all fields');
      return;
    }
    
    // Demo credentials
    if (email === 'admin@demo.com' && password === 'demo123') {
      // Mock successful login
      const mockUser = {
        id: 'demo-user',
        email: 'admin@demo.com',
        name: 'Demo Admin',
        role: 'admin' as const,
        avatar: 'https://via.placeholder.com/40',
        created_at: new Date().toISOString(),
        updated_at: new Date().toISOString(),
      };
      
      // Simulate successful auth
      dispatch({ type: 'auth/signInWithEmail/fulfilled', payload: mockUser });
      toast.success('Welcome back!');
      return;
    }
    
    await dispatch(signInWithEmail({ email, password }));
  };

  const handleGoogleSignIn = async () => {
    await dispatch(signInWithOAuth('google'));
  };

  return (
    <div className={styles.container}>
      <div className={styles.content}>
        <div className={styles.header}>
          <h1 className={styles.title}>Digital Marketplace</h1>
          <p className={styles.subtitle}>Sign in to your admin dashboard</p>
        </div>
        
        <Card className={styles.card}>
          <form onSubmit={handleEmailSignIn} className={styles.form}>
            <div className={styles.field}>
              <label htmlFor="email" className={styles.label}>
                <Mail size={16} />
                Email
              </label>
              <input
                id="email"
                type="email"
                value={email}
                onChange={(e: React.ChangeEvent<HTMLInputElement>) => setEmail(e.target.value)}
                className={styles.input}
                placeholder="admin@demo.com"
              />
            </div>
            
            <div className={styles.field}>
              <label htmlFor="password" className={styles.label}>
                <Lock size={16} />
                Password
              </label>
              <input
                id="password"
                type="password"
                value={password}
                onChange={(e: React.ChangeEvent<HTMLInputElement>) => setPassword(e.target.value)}
                className={styles.input}
                placeholder="demo123"
              />
            </div>
            
            <Button
              type="submit"
              loading={loading}
              className={styles.submitButton}
            >
              Sign In
            </Button>
          </form>
          
          <div className={styles.divider}>
            <span>or</span>
          </div>
          
          <Button
            variant="outline"
            onClick={handleGoogleSignIn}
            className={styles.oauthButton}
          >
            <Chrome size={16} />
            Continue with Google
          </Button>
          
          <div className={styles.demo}>
            <p className={styles.demoText}>Demo credentials:</p>
            <p className={styles.demoCredentials}>Email: admin@demo.com</p>
            <p className={styles.demoCredentials}>Password: demo123</p>
          </div>
        </Card>
      </div>
    </div>
  );
}