import { useState } from 'react';
import Card from '../components/ui/Card';
import Button from '../components/ui/Button';
import Input from '../components/ui/Input';
import api from '../api/client';

export default function Settings() {
  const [passwords, setPasswords] = useState({ currentPassword: '', newPassword: '' });
  const [message, setMessage] = useState('');

  const changePassword = async (e) => {
    e.preventDefault();
    await api.put('/users/password', passwords);
    setMessage('Password updated successfully');
    setPasswords({ currentPassword: '', newPassword: '' });
  };

  const enable2FA = async () => {
    await api.post('/auth/2fa/enable');
    setMessage('Two-factor authentication enabled');
  };

  return (
    <div className="max-w-2xl space-y-6">
      <h1 className="text-2xl font-bold">Settings</h1>
      {message && <p className="text-success-700 text-sm">{message}</p>}

      <Card title="Security Settings">
        <form onSubmit={changePassword} className="space-y-4">
          <Input label="Current Password" type="password" required value={passwords.currentPassword}
            onChange={(e) => setPasswords({ ...passwords, currentPassword: e.target.value })} />
          <Input label="New Password" type="password" required value={passwords.newPassword}
            onChange={(e) => setPasswords({ ...passwords, newPassword: e.target.value })} />
          <Button type="submit">Update Password</Button>
        </form>
      </Card>

      <Card title="Two-Factor Authentication">
        <p className="text-sm text-gray-600 mb-4">Add an extra layer of security to your account</p>
        <Button variant="secondary" onClick={enable2FA}>Enable</Button>
      </Card>
    </div>
  );
}
