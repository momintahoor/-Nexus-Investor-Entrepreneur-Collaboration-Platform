import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import Button from '../components/ui/Button';
import Input from '../components/ui/Input';
import { useAuth } from '../context/AuthContext';

export default function Register() {
  const { register } = useAuth();
  const navigate = useNavigate();
  const [role, setRole] = useState('entrepreneur');
  const [form, setForm] = useState({ name: '', email: '', password: '', confirmPassword: '' });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (form.password !== form.confirmPassword) {
      setError('Passwords do not match');
      return;
    }
    setError('');
    setLoading(true);
    try {
      const data = await register({
        name: form.name,
        email: form.email,
        password: form.password,
        role,
      });
      navigate(`/dashboard/${data.user.role}`);
    } catch (err) {
      setError(err.response?.data?.message || 'Registration failed');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50 py-12 px-4">
      <div className="max-w-md w-full">
        <div className="text-center mb-8">
          <h2 className="text-3xl font-extrabold">Create your account</h2>
          <p className="text-sm text-gray-600 mt-2">Join Business Nexus to connect with partners</p>
        </div>
        <form onSubmit={handleSubmit} className="bg-white p-8 rounded-lg shadow-md space-y-4">
          <div>
            <p className="text-sm font-medium mb-2">I am registering as a</p>
            <div className="grid grid-cols-2 gap-2">
              <button type="button" onClick={() => setRole('entrepreneur')}
                className={`py-2 rounded-md text-sm font-medium border ${role === 'entrepreneur' ? 'bg-primary-600 text-white' : 'border-gray-300'}`}>
                🚀 Entrepreneur
              </button>
              <button type="button" onClick={() => setRole('investor')}
                className={`py-2 rounded-md text-sm font-medium border ${role === 'investor' ? 'bg-primary-600 text-white' : 'border-gray-300'}`}>
                💼 Investor
              </button>
            </div>
          </div>
          <Input label="Full name" required value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} />
          <Input label="Email address" type="email" required value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} />
          <Input label="Password" type="password" required value={form.password} onChange={(e) => setForm({ ...form, password: e.target.value })} />
          <Input label="Confirm password" type="password" required value={form.confirmPassword} onChange={(e) => setForm({ ...form, confirmPassword: e.target.value })} />
          {error && <p className="text-sm text-error-500">{error}</p>}
          <label className="flex items-start text-sm text-gray-600">
            <input type="checkbox" required className="mt-1 mr-2" />
            I agree to the Terms of Service and Privacy Policy
          </label>
          <Button type="submit" fullWidth isLoading={loading}>Create account</Button>
          <p className="text-center text-sm">Already have an account? <Link to="/login" className="text-primary-600">Sign in</Link></p>
        </form>
      </div>
    </div>
  );
}
