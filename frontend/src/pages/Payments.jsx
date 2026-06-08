import { useEffect, useState } from 'react';
import Card from '../components/ui/Card';
import Button from '../components/ui/Button';
import Input from '../components/ui/Input';
import api from '../api/client';
import { useAuth } from '../context/AuthContext';

export default function Payments() {
  const { user } = useAuth();
  const [transactions, setTransactions] = useState([]);
  const [amount, setAmount] = useState('');
  const [receiver, setReceiver] = useState('');
  const [users, setUsers] = useState([]);

  const load = () => api.get('/payments/history').then(({ data }) => setTransactions(data.transactions));

  useEffect(() => {
    load();
    const role = user.role === 'entrepreneur' ? 'investor' : 'entrepreneur';
    api.get(`/users/role/${role}`).then(({ data }) => setUsers(data.users));
  }, [user.role]);

  const deposit = async () => {
    await api.post('/payments/deposit', { amount: Number(amount) });
    setAmount('');
    load();
  };

  const withdraw = async () => {
    await api.post('/payments/withdraw', { amount: Number(amount) });
    setAmount('');
    load();
  };

  const transfer = async () => {
    await api.post('/payments/transfer', { amount: Number(amount), receiver });
    setAmount('');
    setReceiver('');
    load();
  };

  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-bold">Payments</h1>

      <div className="grid md:grid-cols-3 gap-4">
        <Card title="Deposit">
          <Input label="Amount ($)" type="number" value={amount} onChange={(e) => setAmount(e.target.value)} />
          <Button className="mt-4 w-full" onClick={deposit}>Deposit (Stripe Sandbox)</Button>
        </Card>
        {user.role === 'investor' && (
          <Card title="Withdraw">
            <Input label="Amount ($)" type="number" value={amount} onChange={(e) => setAmount(e.target.value)} />
            <Button className="mt-4 w-full" variant="secondary" onClick={withdraw}>Withdraw</Button>
          </Card>
        )}
        <Card title="Transfer">
          <Input label="Amount ($)" type="number" value={amount} onChange={(e) => setAmount(e.target.value)} />
          <select className="w-full border rounded-md px-3 py-2 mt-2" value={receiver} onChange={(e) => setReceiver(e.target.value)}>
            <option value="">Select recipient</option>
            {users.map((u) => <option key={u.id || u._id} value={u.id || u._id}>{u.name}</option>)}
          </select>
          <Button className="mt-4 w-full" variant="outline" onClick={transfer}>Transfer</Button>
        </Card>
      </div>

      <Card title="Transaction History">
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="text-left text-gray-500 border-b">
                <th className="py-2">Type</th>
                <th>Amount</th>
                <th>Status</th>
                <th>Date</th>
              </tr>
            </thead>
            <tbody>
              {transactions.map((t) => (
                <tr key={t._id} className="border-b">
                  <td className="py-3 capitalize">{t.type}</td>
                  <td>${t.amount}</td>
                  <td><span className={`px-2 py-1 rounded-full text-xs ${
                    t.status === 'Completed' ? 'bg-success-50 text-success-700' :
                    t.status === 'Failed' ? 'bg-error-50 text-error-700' : 'bg-warning-50 text-warning-700'
                  }`}>{t.status}</span></td>
                  <td>{new Date(t.createdAt).toLocaleDateString()}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Card>
    </div>
  );
}
