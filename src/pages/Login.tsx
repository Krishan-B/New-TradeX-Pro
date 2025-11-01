import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { TextInput, PasswordInput, Button, Divider, Alert } from '@mantine/core';
import { useAuthStore } from '../store/authStore';

export default function Login() {
  const navigate = useNavigate();
  const { login, loginWithGoogle } = useAuthStore();

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleEmailLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setIsLoading(true);

    try {
      const { error: loginError } = await login(email, password);

      if (loginError) {
        setError(loginError);
      } else {
        // Redirect to dashboard after successful login
        navigate('/dashboard');
      }
    } catch (err: any) {
      setError(err.message || 'Login failed. Please try again.');
    } finally {
      setIsLoading(false);
    }
  };

  const handleGoogleLogin = async () => {
    setError(null);
    setIsLoading(true);

    try {
      const { error: googleError } = await loginWithGoogle();

      if (googleError) {
        setError(googleError);
        setIsLoading(false);
      }
      // Google OAuth redirects automatically, no need to handle success here
    } catch (err: any) {
      setError(err.message || 'Google login failed. Please try again.');
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-bg-primary text-text-primary flex items-center justify-center p-4">
      <div className="bg-bg-secondary p-8 rounded-lg border border-border-color w-full max-w-md">
        {/* Header */}
        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold text-brand mb-2">TradeX Pro</h1>
          <p className="text-text-secondary">Welcome back! Sign in to your account</p>
        </div>

        {/* Error Alert */}
        {error && (
          <Alert color="red" className="mb-6" onClose={() => setError(null)} withCloseButton>
            {error}
          </Alert>
        )}

        {/* Email/Password Form */}
        <form onSubmit={handleEmailLogin}>
          <TextInput
            label="Email"
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="trader@example.com"
            required
            className="mb-4"
            styles={{
              input: {
                backgroundColor: '#1a1a1a',
                borderColor: '#333333',
                color: '#e0e0e0',
              },
              label: {
                color: '#999999',
                marginBottom: '0.5rem',
              },
            }}
          />

          <PasswordInput
            label="Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="Enter your password"
            required
            className="mb-6"
            styles={{
              input: {
                backgroundColor: '#1a1a1a',
                borderColor: '#333333',
                color: '#e0e0e0',
              },
              label: {
                color: '#999999',
                marginBottom: '0.5rem',
              },
            }}
          />

          <Button
            type="submit"
            fullWidth
            loading={isLoading}
            disabled={isLoading}
            className="bg-brand hover:bg-brand/80 h-12 text-base font-bold mb-4"
          >
            Sign In
          </Button>
        </form>

        {/* Divider */}
        <Divider
          label="OR"
          labelPosition="center"
          className="my-6"
          styles={{
            label: {
              color: '#666666',
            },
          }}
        />

        {/* Google OAuth Button */}
        <Button
          onClick={handleGoogleLogin}
          fullWidth
          variant="outline"
          disabled={isLoading}
          className="border-border-color hover:bg-bg-tertiary h-12 text-base mb-6"
          leftSection={
            <svg width="18" height="18" viewBox="0 0 18 18" xmlns="http://www.w3.org/2000/svg">
              <path
                d="M17.64 9.2c0-.637-.057-1.251-.164-1.84H9v3.481h4.844c-.209 1.125-.843 2.078-1.796 2.717v2.258h2.908c1.702-1.567 2.684-3.874 2.684-6.615z"
                fill="#4285F4"
              />
              <path
                d="M9.003 18c2.43 0 4.467-.806 5.956-2.184l-2.909-2.258c-.806.54-1.836.86-3.047.86-2.344 0-4.328-1.584-5.036-3.711H.957v2.332C2.438 15.983 5.482 18 9.003 18z"
                fill="#34A853"
              />
              <path
                d="M3.964 10.707c-.18-.54-.282-1.117-.282-1.707 0-.593.102-1.17.282-1.709V4.958H.957C.347 6.173 0 7.548 0 9c0 1.452.348 2.827.957 4.042l3.007-2.335z"
                fill="#FBBC05"
              />
              <path
                d="M9.003 3.58c1.321 0 2.508.454 3.44 1.345l2.582-2.58C13.464.891 11.426 0 9.003 0 5.482 0 2.438 2.017.957 4.958L3.964 7.29c.708-2.127 2.692-3.71 5.039-3.71z"
                fill="#EA4335"
              />
            </svg>
          }
        >
          Continue with Google
        </Button>

        {/* Register Link */}
        <div className="text-center text-sm">
          <span className="text-text-secondary">Don't have an account? </span>
          <Link to="/register" className="text-brand hover:underline font-bold">
            Sign Up
          </Link>
        </div>
      </div>
    </div>
  );
}
