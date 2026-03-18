import { useEffect } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Loader2 } from 'lucide-react';
import { useAuthStore } from '@/stores/authStore';
import toast from 'react-hot-toast';

export default function GoogleCallbackPage() {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const { login } = useAuthStore();

  useEffect(() => {
    const accessToken = searchParams.get('accessToken');
    const refreshToken = searchParams.get('refreshToken');
    const error = searchParams.get('error');

    if (error) {
      toast.error('Google sign-in failed');
      navigate('/login');
      return;
    }

    if (accessToken && refreshToken) {
      // Decode user from token (simplified - in production, fetch user details)
      try {
        const payload = JSON.parse(atob(accessToken.split('.')[1]));
        
        login(
          {
            id: payload.userId,
            email: payload.email,
            firstName: payload.firstName || 'User',
            lastName: payload.lastName || '',
            role: payload.role,
            emailVerified: true,
          },
          { accessToken, refreshToken }
        );

        toast.success('Welcome! Signed in with Google');
        navigate('/dashboard');
      } catch (err) {
        toast.error('Failed to process authentication');
        navigate('/login');
      }
    } else {
      toast.error('Invalid authentication response');
      navigate('/login');
    }
  }, [searchParams, login, navigate]);

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-indigo-50 via-white to-purple-50">
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        className="text-center"
      >
        <Loader2 className="w-12 h-12 text-indigo-600 animate-spin mx-auto mb-4" />
        <p className="text-gray-600">Completing sign in...</p>
      </motion.div>
    </div>
  );
}
