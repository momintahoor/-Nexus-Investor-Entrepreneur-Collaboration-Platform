import { useEffect, useState } from 'react';
import Card from '../components/ui/Card';
import Button from '../components/ui/Button';
import Input from '../components/ui/Input';
import api from '../api/client';

export default function Documents() {
  const [documents, setDocuments] = useState([]);
  const [title, setTitle] = useState('');
  const [file, setFile] = useState(null);
  const [signature, setSignature] = useState('');

  const load = () => api.get('/documents').then(({ data }) => setDocuments(data.documents));

  useEffect(() => { load(); }, []);

  const upload = async (e) => {
    e.preventDefault();
    const formData = new FormData();
    formData.append('file', file);
    formData.append('title', title || file.name);
    await api.post('/documents/upload', formData, { headers: { 'Content-Type': 'multipart/form-data' } });
    setTitle('');
    setFile(null);
    load();
  };

  const signDocument = async (id) => {
    await api.put(`/documents/${id}`, { signatureUrl: signature || `signature://${Date.now()}` });
    setSignature('');
    load();
  };

  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-bold">Documents</h1>

      <Card title="Upload Document">
        <form onSubmit={upload} className="flex flex-col md:flex-row gap-4 items-end">
          <Input label="Title" value={title} onChange={(e) => setTitle(e.target.value)} className="flex-1" />
          <div className="flex-1">
            <label className="block text-sm font-medium mb-1">File</label>
            <input type="file" required onChange={(e) => setFile(e.target.files[0])}
              className="block w-full text-sm" accept=".pdf,.doc,.docx,.xlsx" />
          </div>
          <Button type="submit">Upload Document</Button>
        </form>
      </Card>

      <Card title="All Documents">
        <div className="divide-y">
          {documents.map((doc) => (
            <div key={doc._id} className="py-4 flex flex-col md:flex-row md:items-center justify-between gap-4">
              <div>
                <h3 className="font-medium">{doc.title}</h3>
                <p className="text-sm text-gray-500">v{doc.version} • {doc.status} • {new Date(doc.createdAt).toLocaleDateString()}</p>
              </div>
              <div className="flex gap-2 items-center">
                <a href={doc.fileUrl} target="_blank" rel="noreferrer">
                  <Button variant="outline" size="sm">View</Button>
                </a>
                {doc.status !== 'Signed' && (
                  <Button size="sm" onClick={() => signDocument(doc._id)}>E-Sign</Button>
                )}
              </div>
            </div>
          ))}
        </div>
      </Card>
    </div>
  );
}
