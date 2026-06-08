import Card from '../components/ui/Card';

const faqs = [
  { q: 'How do I connect with investors?', a: 'Browse investors, view their profiles, and send a collaboration request.' },
  { q: 'How do meetings work?', a: 'Schedule a meeting from the Meetings page. Participants can accept or reject requests.' },
  { q: 'Is payment processing live?', a: 'Payments use Stripe sandbox mode for testing only.' },
  { q: 'How do video calls work?', a: 'Accepted meetings include a room link. Join from the Video Call page or meeting card.' },
];

export default function Help() {
  return (
    <div className="max-w-3xl space-y-6">
      <h1 className="text-2xl font-bold">Help & Support</h1>
      <p className="text-gray-600">Find answers to common questions or get in touch with our support team</p>

      <Card title="Frequently Asked Questions">
        <div className="space-y-4">
          {faqs.map((f) => (
            <div key={f.q}>
              <h3 className="font-medium">{f.q}</h3>
              <p className="text-sm text-gray-600 mt-1">{f.a}</p>
            </div>
          ))}
        </div>
      </Card>

      <Card title="Contact Support">
        <p className="text-sm text-gray-600">Need assistance? Email us at support@businessnexus.com</p>
      </Card>
    </div>
  );
}
