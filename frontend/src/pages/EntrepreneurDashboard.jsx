import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import Card from '../components/ui/Card';
import Button from '../components/ui/Button';
import api from '../api/client';
import { useAuth } from '../context/AuthContext';
import { demoCollaborationRequests, demoInvestors } from '../data/demoData';

export default function EntrepreneurDashboard() {
  const { user, demoMode } = useAuth();
  const [requests, setRequests] = useState([]);
  const [investors, setInvestors] = useState([]);
  const [meetings, setMeetings] = useState([]);

  useEffect(() => {
    if (demoMode) {
      setRequests(demoCollaborationRequests);
      setInvestors(demoInvestors);
      setMeetings([{ _id: 'm1' }, { _id: 'm2' }]);
      return;
    }
    Promise.all([
      api.get('/collaborations'),
      api.get('/users/role/investor'),
      api.get('/meetings'),
    ]).then(([reqRes, invRes, meetRes]) => {
      setRequests(reqRes.data.requests.filter((r) => String(r.receiver.id || r.receiver._id) === String(user.id)));
      setInvestors(invRes.data.users.slice(0, 3));
      setMeetings(meetRes.data.meetings.filter((m) => ['Pending', 'Accepted'].includes(m.status)));
    }).catch(() => {
      setRequests(demoCollaborationRequests);
      setInvestors(demoInvestors);
      setMeetings([]);
    });
  }, [user.id, demoMode]);

  const respond = async (id, status) => {
    if (!demoMode) {
      await api.put(`/collaborations/${id}/respond`, { status });
    }
    setRequests((prev) => prev.map((r) => (r._id === id ? { ...r, status } : r)));
  };

  const stats = [
    { label: 'Pending Requests', value: requests.filter((r) => r.status === 'pending').length },
    { label: 'Total Connections', value: requests.filter((r) => r.status === 'accepted').length },
    { label: 'Upcoming Meetings', value: meetings.length },
    { label: 'Profile Views', value: 24 },
  ];

  return (
    <div className="space-y-6 animate-fade-in">
      <div>
        <h1 className="text-2xl font-bold">Welcome, {user.name}</h1>
        <p className="text-gray-600">Here&apos;s what&apos;s happening with your startup today</p>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {stats.map((s) => (
          <Card key={s.label} className="text-center">
            <p className="text-sm text-gray-500">{s.label}</p>
            <h3 className="text-3xl font-bold text-primary-600 mt-1">{s.value}</h3>
          </Card>
        ))}
      </div>

      <Card title="Collaboration Requests">
        {requests.length === 0 ? (
          <p className="text-gray-500 text-sm">When investors are interested in your startup, their requests will appear here</p>
        ) : (
          <div className="space-y-4">
            {requests.map((req) => (
              <div key={req._id} className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 p-4 border border-gray-200 rounded-lg">
                <div>
                  <h3 className="font-semibold">{req.sender.name}</h3>
                  <p className="text-sm text-gray-600 mt-1">{req.message}</p>
                </div>
                {req.status === 'pending' && (
                  <div className="flex gap-2">
                    <Button variant="outline" onClick={() => respond(req._id, 'declined')}>Decline</Button>
                    <Button onClick={() => respond(req._id, 'accepted')}>Accept</Button>
                  </div>
                )}
              </div>
            ))}
          </div>
        )}
      </Card>

      <Card title="Recommended Investors" action={<Link to="/investors" className="text-sm text-primary-600">View all</Link>}>
        <div className="grid md:grid-cols-3 gap-4">
          {investors.map((inv) => (
            <div key={inv.id || inv._id} className="border border-gray-200 rounded-lg p-4">
              <h3 className="font-semibold">{inv.name}</h3>
              <p className="text-sm text-gray-500">Investor • {inv.investmentHistory?.[0] || 'Active investor'}</p>
              <p className="text-sm text-gray-600 mt-2 line-clamp-2">{inv.bio}</p>
              <p className="text-sm font-medium text-primary-600 mt-2">{inv.investmentRange}</p>
              <Link to={`/profile/investor/${inv.id || inv._id}`}>
                <Button variant="outline" className="mt-3 w-full">View Profile</Button>
              </Link>
            </div>
          ))}
        </div>
      </Card>
    </div>
  );
}
