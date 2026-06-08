import Card from '../components/ui/Card';

export default function Deals() {
  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-bold">Active Deals</h1>
      <Card>
        <p className="text-gray-600">Track and manage your investment pipeline. Deals are created when collaboration requests are accepted.</p>
        <div className="mt-6 grid md:grid-cols-3 gap-4">
          {['Pending', 'In Progress', 'Closed This Month'].map((stage) => (
            <div key={stage} className="border rounded-lg p-4 text-center">
              <p className="text-sm text-gray-500">{stage}</p>
              <p className="text-2xl font-bold text-primary-600 mt-1">0</p>
            </div>
          ))}
        </div>
      </Card>
    </div>
  );
}
