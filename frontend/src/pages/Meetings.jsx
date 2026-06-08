import { useEffect, useState } from 'react';
import { format } from 'date-fns';
import Card from '../components/ui/Card';
import Button from '../components/ui/Button';
import Input from '../components/ui/Input';
import api from '../api/client';
import { useAuth } from '../context/AuthContext';

export default function Meetings() {
  const { user } = useAuth();
  const [meetings, setMeetings] = useState([]);
  const [users, setUsers] = useState([]);
  const [form, setForm] = useState({ title: '', description: '', participant: '', startTime: '', endTime: '' });
  const [showForm, setShowForm] = useState(false);

  const load = () => api.get('/meetings').then(({ data }) => setMeetings(data.meetings));

  useEffect(() => {
    load();
    const role = user.role === 'entrepreneur' ? 'investor' : 'entrepreneur';
    api.get(`/users/role/${role}`).then(({ data }) => setUsers(data.users));
  }, [user.role]);

  const createMeeting = async (e) => {
    e.preventDefault();
    await api.post('/meetings', form);
    setShowForm(false);
    setForm({ title: '', description: '', participant: '', startTime: '', endTime: '' });
    load();
  };

  const updateStatus = async (id, action) => {
    await api.put(`/meetings/${id}/${action}`);
    load();
  };

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-2xl font-bold">Meetings</h1>
          <p className="text-gray-600">Schedule and manage your meetings</p>
        </div>
        <Button onClick={() => setShowForm(!showForm)}>Schedule Meeting</Button>
      </div>

      {showForm && (
        <Card title="New Meeting">
          <form onSubmit={createMeeting} className="grid md:grid-cols-2 gap-4">
            <Input label="Title" required value={form.title} onChange={(e) => setForm({ ...form, title: e.target.value })} />
            <div>
              <label className="block text-sm font-medium mb-1">Participant</label>
              <select className="w-full border rounded-md px-3 py-2" required value={form.participant}
                onChange={(e) => setForm({ ...form, participant: e.target.value })}>
                <option value="">Select participant</option>
                {users.map((u) => <option key={u.id || u._id} value={u.id || u._id}>{u.name}</option>)}
              </select>
            </div>
            <Input label="Start" type="datetime-local" required value={form.startTime}
              onChange={(e) => setForm({ ...form, startTime: new Date(e.target.value).toISOString() })} />
            <Input label="End" type="datetime-local" required value={form.endTime}
              onChange={(e) => setForm({ ...form, endTime: new Date(e.target.value).toISOString() })} />
            <Input label="Description" className="md:col-span-2" value={form.description}
              onChange={(e) => setForm({ ...form, description: e.target.value })} />
            <Button type="submit">Create</Button>
          </form>
        </Card>
      )}

      <Card title="Upcoming Meetings">
        <div className="space-y-4">
          {meetings.map((m) => (
            <div key={m._id} className="flex flex-col md:flex-row md:items-center justify-between gap-4 p-4 border rounded-lg">
              <div>
                <h3 className="font-semibold">{m.title}</h3>
                <p className="text-sm text-gray-600">{format(new Date(m.startTime), 'PPp')} - {format(new Date(m.endTime), 'p')}</p>
                <p className="text-sm text-gray-500">With: {m.organizer._id === user.id ? m.participant.name : m.organizer.name}</p>
              </div>
              <div className="flex items-center gap-2">
                <span className={`text-xs px-2 py-1 rounded-full ${
                  m.status === 'Accepted' ? 'bg-success-50 text-success-700' :
                  m.status === 'Rejected' ? 'bg-error-50 text-error-700' : 'bg-warning-50 text-warning-700'
                }`}>{m.status}</span>
                {m.status === 'Pending' && String(m.participant._id) === String(user.id) && (
                  <>
                    <Button variant="outline" size="sm" onClick={() => updateStatus(m._id, 'reject')}>Reject</Button>
                    <Button size="sm" onClick={() => updateStatus(m._id, 'accept')}>Accept</Button>
                  </>
                )}
                {m.status === 'Accepted' && m.roomId && (
                  <a href={`/video?room=${m.roomId}`}><Button size="sm" variant="secondary">Join Call</Button></a>
                )}
              </div>
            </div>
          ))}
        </div>
      </Card>
    </div>
  );
}
