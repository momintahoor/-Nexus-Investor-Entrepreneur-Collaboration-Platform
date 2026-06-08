import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import Button from '../components/ui/Button';
import Input from '../components/ui/Input';
import { useAuth } from '../context/AuthContext';

const demoAccounts = {
  entrepreneur: { email: 'sarah@techwave.io', password: 'Password123', role: 'entrepreneur' },
  investor: { email: 'michael@vcinnovate.com', password: 'Password123', role: 'investor' },
};

export default function Login() {
  const { login } = useAuth();
  const navigate = useNavigate();
  const [role, setRole] = useState('entrepreneur');
  const [form, setForm] = useState({ email: '', password: '', otp: '' });
  const [requiresOtp, setRequiresOtp] = useState(false);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);
    try {
      const data = await login({ ...form, role });
      if (data.requiresOtp) {
        setRequiresOtp(true);
      } else {
        navigate(`/dashboard/${data.user.role}`);
      }
    } catch (err) {
      setError(err.response?.data?.message || 'Login failed');
    } finally {
      setLoading(false);
    }
  };

  const fillDemo = (type) => {
    const demo = demoAccounts[type];
    setRole(demo.role);
    setForm({ email: demo.email, password: demo.password, otp: '' });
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
              {['entrepreneur', 'investor'].map((r) => (
                <button
                  key={r}
                  type="button"
                  onClick={() => setRole(r)}
                  className={`py-2 px-4 rounded-md text-sm font-medium capitalize border ${
                    role === r ? 'bg-primary-600 text-white border-primary-600' : 'bg-white text-gray-700 border-gray-300'
                  }`}
                >
                  {r}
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
              <Button type="button" variant="outline" onClick={() => fillDemo('entrepreneur')}>Entrepreneur Demo</Button>
              <Button type="button" variant="outline" onClick={() => fillDemo('investor')}>Investor Demo</Button>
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
