import Card from '../components/ui/Card';

export default function Notifications() {
  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-bold">Notifications</h1>
      <p className="text-gray-600">Stay updated with your network activity</p>
      <Card>
        <p className="text-sm text-gray-500">No new notifications</p>
      </Card>
    </div>
  );
}
