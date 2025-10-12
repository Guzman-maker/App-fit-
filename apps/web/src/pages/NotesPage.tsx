import React, { useState } from 'react';
import { NotesEditor } from '@/components/notes/NotesEditor';
import { apiFetch } from '@/lib/api';

export default function NotesPage() {
  const [patientId, setPatientId] = useState('');
  const onSave = async (content: string) => {
    if (!patientId) return alert('Seleccione un paciente');
    await apiFetch('/api/notes', { method: 'POST', body: JSON.stringify({ patientId, content }) });
    alert('Nota guardada');
  };
  return (
    <div className="p-6 space-y-6">
      <h1 className="text-3xl font-bold">Notas clínicas</h1>
      <input className="bg-white/5 rounded px-3 py-2" placeholder="ID del paciente" value={patientId} onChange={e => setPatientId(e.target.value)} />
      <NotesEditor onSave={onSave} />
    </div>
  );
}
