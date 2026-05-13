import { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useDispatch } from 'react-redux';
import { AppDispatch } from '@/lib/store';
import { getCurrentUser } from '@/lib/slices/authSlice';
import { supabase } from '@/lib/supabase';

export default function AuthOAuthComplete() {
  const navigate = useNavigate();
  const dispatch = useDispatch<AppDispatch>();

  useEffect(() => {
    const handleOAuthComplete = async () => {
      try {
        // Get session from URL hash or storage
        const { data, error } = await supabase.auth.getSession();
        
        if (error) {
          console.error('OAuth completion error:', error);
          // Close popup window and send error message to parent
          if (window.opener) {
            window.opener.postMessage({ type: 'SUPABASE_AUTH_ERROR', error: error.message }, window.location.origin);
            window.close();
          } else {
            navigate('/login?error=oauth_failed');
          }
          return;
        }

        if (data.session) {
          // If this is a popup window, send success message to parent
          if (window.opener) {
            window.opener.postMessage({ type: 'SUPABASE_AUTH_SUCCESS', session: data.session }, window.location.origin);
            window.close();
          } else {
            // If not a popup, redirect normally
            await dispatch(getCurrentUser());
            navigate('/');
          }
        } else {
          if (window.opener) {
            window.opener.postMessage({ type: 'SUPABASE_AUTH_ERROR', error: 'No session found' }, window.location.origin);
            window.close();
          } else {
            navigate('/login');
          }
        }
      } catch (error) {
        console.error('OAuth completion error:', error);
        if (window.opener) {
          window.opener.postMessage({ type: 'SUPABASE_AUTH_ERROR', error: 'OAuth completion failed' }, window.location.origin);
          window.close();
        } else {
          navigate('/login?error=oauth_failed');
        }
      }
    };

    handleOAuthComplete();
  }, [dispatch, navigate]);

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50">
      <div className="text-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto mb-4"></div>
        <p className="text-gray-600">Completing OAuth authentication...</p>
      </div>
    </div>
  );
}