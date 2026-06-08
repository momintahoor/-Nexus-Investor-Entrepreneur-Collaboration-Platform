import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import Card from '../components/ui/Card';
import Button from '../components/ui/Button';
import api from '../api/client';
import { useAuth } from '../context/AuthContext';

export default function BrowseUsers({ role }) {
  const { user } = useAuth();
  const [users, setUsers] = useState([]);
  const [message, setMessage] = useState('');
  const [selected, setSelected] = useState(null);

  useEffect(() => {
    api.get(`/users/role/${role}`).then(({ data }) => setUsers(data.users));
  }, [role]);

  const sendRequest = async (receiverId) => {
    await api.post('/collaborations', { receiver: receiverId, message: message || 'I would like to connect with you.' });
    setSelected(null);
    setMessage('');
    alert('Collaboration request sent!');
  };

  const title = role === 'investor' ? 'Find Investors' : 'Find Startups';
  const subtitle = role === 'investor'
    ? 'Connect with investors who match your startup\'s needs'
    : 'Discover promising startups looking for investment';

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold">{title}</h1>
        <p className="text-gray-600">{subtitle}</p>
      </div>

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
        {users.map((u) => (
          <Card key={u.id || u._id}>
            <h3 className="font-semibold">{u.company || u.name}</h3>
            <p className="text-sm text-gray-500 capitalize">{u.role}</p>
            <p className="text-sm text-gray-600 mt-2 line-clamp-3">{u.bio}</p>
            <p className="text-sm font-medium text-primary-600 mt-2">{u.investmentRange || u.fundingNeed}</p>
            <div className="flex gap-2 mt-4">
              <Link to={`/profile/${role}/${u.id || u._id}`} className="flex-1">
                <Button variant="outline" className="w-full">View Profile</Button>
              </Link>
              <Button className="flex-1" onClick={() => setSelected(u.id || u._id)}>Request Collaboration</Button>
            </div>
          </Card>
        ))}
      </div>

      {selected && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50">
          <Card className="max-w-md w-full">
            <h3 className="font-semibold mb-4">Send Collaboration Request</h3>
            <textarea className="w-full border rounded-md p-3 text-sm" rows={4} value={message}
              onChange={(e) => setMessage(e.target.value)}
              placeholder="Request access to detailed documents and financials..." />
            <div className="flex gap-2 mt-4">
              <Button variant="outline" onClick={() => setSelected(null)}>Cancel</Button>
              <Button onClick={() => sendRequest(selected)}>Send Message</Button>
            </div>
          </Card>
        </div>
      )}
    </div>
  );
}
