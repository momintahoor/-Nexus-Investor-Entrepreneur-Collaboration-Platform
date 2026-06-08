import { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import Card from '../components/ui/Card';
import Button from '../components/ui/Button';
import api from '../api/client';
import { useAuth } from '../context/AuthContext';

export default function Messages() {
  const { userId } = useParams();
  const { user } = useAuth();
  const [conversations, setConversations] = useState([]);
  const [messages, setMessages] = useState([]);
  const [content, setContent] = useState('');
  const [activeUser, setActiveUser] = useState(null);

  useEffect(() => {
    api.get('/messages/conversations').then(({ data }) => setConversations(data.conversations));
  }, []);

  useEffect(() => {
    if (userId) {
      api.get(`/messages/${userId}`).then(({ data }) => setMessages(data.messages));
      const found = conversations.find((c) => String(c.id || c._id) === userId);
      setActiveUser(found);
    }
  }, [userId, conversations]);

  const send = async (e) => {
    e.preventDefault();
    const receiver = userId || activeUser?.id || activeUser?._id;
    if (!receiver) return;
    await api.post('/messages', { receiver, content });
    setContent('');
    const { data } = await api.get(`/messages/${receiver}`);
    setMessages(data.messages);
  };

  return (
    <div className="grid lg:grid-cols-3 gap-6 h-[calc(100vh-8rem)]">
      <Card title="Your Connections" className="lg:col-span-1 overflow-y-auto">
        {conversations.length === 0 ? (
          <p className="text-sm text-gray-500">Start connecting with entrepreneurs and investors to begin conversations</p>
        ) : (
          conversations.map((c) => (
            <a key={c.id || c._id} href={`/messages/${c.id || c._id}`}
              className={`block p-3 rounded-md hover:bg-gray-50 ${userId === String(c.id || c._id) ? 'bg-primary-50' : ''}`}>
              <p className="font-medium">{c.name}</p>
              <p className="text-xs text-gray-500 capitalize">{c.role}</p>
            </a>
          ))
        )}
      </Card>

      <Card className="lg:col-span-2 flex flex-col">
        {!userId ? (
          <div className="flex-1 flex items-center justify-center text-gray-500">Choose a contact from the list to start chatting</div>
        ) : (
          <>
            <div className="flex-1 overflow-y-auto space-y-3 mb-4">
              {messages.map((m) => (
                <div key={m._id} className={`flex ${String(m.sender._id) === String(user.id) ? 'justify-end' : 'justify-start'}`}>
                  <div className={`max-w-xs px-4 py-2 rounded-lg text-sm ${
                    String(m.sender._id) === String(user.id) ? 'bg-primary-600 text-white rounded-br-none' : 'bg-gray-100 rounded-bl-none'
                  }`}>{m.content}</div>
                </div>
              ))}
            </div>
            <form onSubmit={send} className="flex gap-2">
              <input className="flex-1 border rounded-md px-3 py-2 text-sm" value={content}
                onChange={(e) => setContent(e.target.value)} placeholder="Send a message to start the conversation" />
              <Button type="submit">Send</Button>
            </form>
          </>
        )}
      </Card>
    </div>
  );
}
