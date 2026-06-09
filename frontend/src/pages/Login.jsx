import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import Button from '../components/ui/Button';
import Input from '../components/ui/Input';
import { useAuth } from '../context/AuthContext';
import { DEMO_PASSWORD } from '../utils/demoAuth';

const ROLE_LABELS = {
  entrepreneur: '🚀 Entrepreneur',
  investor: '💼 Investor',
};

const demoAccounts = {
  entrepreneur: { email: 'sarah@techwave.io', password: DEMO_PASSWORD, role: 'entrepreneur' },
  investor: { email: 'michael@vcinnovate.com', password: DEMO_PASSWORD, role: 'investor' },
};

export default function Login() {
  const { login } = useAuth();
  const navigate = useNavigate();
  const [role, setRole] = useState('entrepreneur');
  const [form, setForm] = useState({ email: '', password: '', otp: '' });
  const [requiresOtp, setRequiresOtp] = useState(false);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleLogin = async (credentials) => {
    setError('');
    setLoading(true);
    try {
      const data = await login(credentials);
      if (data.requiresOtp) {
        setRequiresOtp(true);
      } else {
        navigate(`/dashboard/${data.user.role}`);
      }
    } catch (err) {
      if (!err.response) {
        setError('Cannot reach API server. Start the backend or use Demo buttons for offline mode.');
      } else {
        setError(err.response?.data?.message || 'Invalid email or password');
      }
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    handleLogin({ ...form, role });
  };

  const fillAndLoginDemo = (type) => {
    const demo = demoAccounts[type];
    setRole(demo.role);
    const credentials = { email: demo.email, password: demo.password, otp: '', role: demo.role };
    setForm(credentials);
    handleLogin(credentials);
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50 py-12 px-4">
      <div className="max-w-md w-full space-y-8">
        <div className="text-center">
          <img src="/logo.svg" alt="Logo" className="h-12 w-12 mx-auto mb-4" />
          <h2 className="text-3xl font-extrabold text-gray-900">Sign in to Business Nexus</h2>
          <p className="mt-2 text-sm text-gray-600">Connect with investors and entrepreneurs</p>
        </div>

        <form className="mt-8 space-y-6 bg-white p-8 rounded-lg shadow-md" onSubmit={handleSubmit}>
          <div>
            <p className="text-sm font-medium text-gray-700 mb-2">I am a</p>
            <div className="grid grid-cols-2 gap-2">
              {Object.entries(ROLE_LABELS).map(([r, label]) => (
                <button
                  key={r}
                  type="button"
                  onClick={() => setRole(r)}
                  className={`py-2 px-4 rounded-md text-sm font-medium border ${
                    role === r ? 'bg-primary-600 text-white border-primary-600' : 'bg-white text-gray-700 border-gray-300'
                  }`}
                >
                  {label}
                </button>
              ))}
            </div>
          </div>

          <Input label="Email address" type="email" required value={form.email}
            onChange={(e) => setForm({ ...form, email: e.target.value })} />
          <Input label="Password" type="password" required value={form.password}
            onChange={(e) => setForm({ ...form, password: e.target.value })} />
          {requiresOtp && (
            <Input label="OTP Code" value={form.otp}
              onChange={(e) => setForm({ ...form, otp: e.target.value })} />
          )}

          {error && <p className="text-sm text-error-500">{error}</p>}

          <div className="flex items-center justify-between">
            <label className="flex items-center text-sm text-gray-600">
              <input type="checkbox" className="mr-2" /> Remember me
            </label>
            <Link to="/help" className="text-sm text-primary-600 hover:text-primary-500">Forgot your password?</Link>
          </div>

          <Button type="submit" fullWidth isLoading={loading}>Sign in</Button>

          <div className="space-y-2">
            <p className="text-xs text-center text-gray-500">Demo Accounts</p>
            <div className="grid grid-cols-2 gap-2">
              <Button type="button" variant="outline" isLoading={loading} onClick={() => fillAndLoginDemo('entrepreneur')}>
                🚀 Entrepreneur Demo
              </Button>
              <Button type="button" variant="outline" isLoading={loading} onClick={() => fillAndLoginDemo('investor')}>
                💼 Investor Demo
              </Button>
            </div>
          </div>

          <p className="text-center text-sm text-gray-600">
            Don&apos;t have an account? <Link to="/register" className="text-primary-600 hover:text-primary-500">Sign up</Link>
          </p>
        </form>
      </div>
    </div>
  );
}
