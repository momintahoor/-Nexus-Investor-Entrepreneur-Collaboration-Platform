import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import Card from '../components/ui/Card';
import Button from '../components/ui/Button';
import api from '../api/client';
import { useAuth } from '../context/AuthContext';
import { demoEntrepreneurs } from '../data/demoData';

export default function InvestorDashboard() {
  const { user, demoMode } = useAuth();
  const [entrepreneurs, setEntrepreneurs] = useState([]);
  const [requests, setRequests] = useState([]);
  const [transactions, setTransactions] = useState([]);

  useEffect(() => {
    if (demoMode) {
      setEntrepreneurs(demoEntrepreneurs);
      setRequests([]);
      setTransactions([]);
      return;
    }
    Promise.all([
      api.get('/users/role/entrepreneur'),
      api.get('/collaborations'),
      api.get('/payments/history'),
    ]).then(([entRes, reqRes, payRes]) => {
      setEntrepreneurs(entRes.data.users.slice(0, 3));
      setRequests(reqRes.data.requests.filter((r) => String(r.sender.id || r.sender._id) === String(user.id)));
      setTransactions(payRes.data.transactions.slice(0, 5));
    }).catch(() => {
      setEntrepreneurs(demoEntrepreneurs);
    });
  }, [user.id, demoMode]);

  const stats = [
    { label: 'Active Investments', value: requests.filter((r) => r.status === 'accepted').length },
    { label: 'Pending Requests', value: requests.filter((r) => r.status === 'pending').length },
    { label: 'Total Startups', value: entrepreneurs.length },
    { label: 'Total Investment', value: '$4.3M' },
  ];

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold">Welcome, {user.name}</h1>
        <p className="text-gray-600">Track and manage your investment pipeline</p>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {stats.map((s) => (
          <Card key={s.label}>
            <p className="text-sm text-gray-500">{s.label}</p>
            <h3 className="text-2xl font-bold text-primary-600">{s.value}</h3>
          </Card>
        ))}
      </div>

      <Card title="Featured Startups" action={<Link to="/entrepreneurs" className="text-sm text-primary-600">View All Startups</Link>}>
        <div className="grid md:grid-cols-3 gap-4">
          {entrepreneurs.map((ent) => (
            <div key={ent.id || ent._id} className="border rounded-lg p-4">
              <h3 className="font-semibold">{ent.company || ent.name}</h3>
              <p className="text-sm text-gray-500">{ent.fundingStage} • {ent.fundingNeed}</p>
              <p className="text-sm text-gray-600 mt-2 line-clamp-2">{ent.bio}</p>
              <Link to={`/profile/entrepreneur/${ent.id || ent._id}`}>
                <Button className="mt-3 w-full">View Details</Button>
              </Link>
            </div>
          ))}
        </div>
      </Card>

      <Card title="Recent Transactions">
        {transactions.length === 0 ? (
          <p className="text-gray-500 text-sm">No transactions yet</p>
        ) : (
          <div className="divide-y">
            {transactions.map((t) => (
              <div key={t._id} className="py-3 flex justify-between text-sm">
                <span className="capitalize">{t.type}</span>
                <span className="font-medium">${t.amount}</span>
                <span className={`${t.status === 'Completed' ? 'text-success-700' : 'text-warning-700'}`}>{t.status}</span>
              </div>
            ))}
          </div>
        )}
      </Card>
    </div>
  );
}
