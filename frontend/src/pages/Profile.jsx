import { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import Card from '../components/ui/Card';
import Button from '../components/ui/Button';
import Input from '../components/ui/Input';
import api from '../api/client';
import { useAuth } from '../context/AuthContext';

export default function Profile() {
  const { role, id } = useParams();
  const { user, refreshProfile } = useAuth();
  const [profile, setProfile] = useState(null);
  const [editing, setEditing] = useState(!id);
  const [form, setForm] = useState({});

  useEffect(() => {
    if (!id) {
      setProfile(user);
      setForm(user || {});
    } else {
      api.get(`/users/${id}`).then(({ data }) => setProfile(data.user));
    }
  }, [id, user]);

  const save = async () => {
    await api.put('/users/profile', form);
    await refreshProfile();
    setEditing(false);
  };

  if (!profile) return <div>Loading...</div>;

  const isOwn = !id || String(profile.id) === String(user.id);

  return (
    <div className="max-w-3xl mx-auto space-y-6">
      <Card title={isOwn ? 'Profile Settings' : profile.name}>
        {editing && isOwn ? (
          <div className="space-y-4">
            <Input label="Name" value={form.name || ''} onChange={(e) => setForm({ ...form, name: e.target.value })} />
            <Input label="Bio" value={form.bio || ''} onChange={(e) => setForm({ ...form, bio: e.target.value })} />
            <Input label="Company" value={form.company || ''} onChange={(e) => setForm({ ...form, company: e.target.value })} />
            <Input label="Title" value={form.title || ''} onChange={(e) => setForm({ ...form, title: e.target.value })} />
            {user.role === 'entrepreneur' ? (
              <>
                <Input label="Funding Stage" value={form.fundingStage || ''} onChange={(e) => setForm({ ...form, fundingStage: e.target.value })} />
                <Input label="Funding Need" value={form.fundingNeed || ''} onChange={(e) => setForm({ ...form, fundingNeed: e.target.value })} />
              </>
            ) : (
              <Input label="Investment Range" value={form.investmentRange || ''} onChange={(e) => setForm({ ...form, investmentRange: e.target.value })} />
            )}
            <Button onClick={save}>Save Changes</Button>
          </div>
        ) : (
          <div className="space-y-3">
            <p className="text-gray-600">{profile.bio}</p>
            <p><strong>Email:</strong> {profile.email}</p>
            {profile.company && <p><strong>Company:</strong> {profile.company}</p>}
            {profile.title && <p><strong>Title:</strong> {profile.title}</p>}
            {profile.fundingStage && <p><strong>Stage:</strong> {profile.fundingStage}</p>}
            {profile.fundingNeed && <p><strong>Funding Need:</strong> {profile.fundingNeed}</p>}
            {profile.investmentRange && <p><strong>Investment Range:</strong> {profile.investmentRange}</p>}
            {isOwn && <Button onClick={() => setEditing(true)}>Edit Profile</Button>}
          </div>
        )}
      </Card>
    </div>
  );
}
