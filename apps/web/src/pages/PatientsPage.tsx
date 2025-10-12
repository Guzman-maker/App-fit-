import React, { useEffect, useState } from 'react';
import { apiFetch } from '@/lib/api';
import { Button } from '@/components/ui/Button';

export default function PatientsPage() {
  const [patients, setPatients] = useState<any[]>([]);
  const [firstName, setFirstName] = useState('');
  const [lastName, setLastName] = useState('');

  useEffect(() => { apiFetch<any[]>("/api/patients").then(setPatients); }, []);

  const add = async () => {
    const p = await apiFetch<any>("/api/patients", { method: 'POST', body: JSON.stringify({ firstName, lastName }) });
    setPatients([p, ...patients]);
    setFirstName(''); setLastName('');
  };

  return (
    <div className="p-6 space-y-6">
      <h1 className="text-3xl font-bold">Pacientes</h1>
      <div className="card glass-dark flex gap-2">
        <input className="bg-white/5 rounded px-3 py-2" placeholder="Nombre" value={firstName} onChange={e => setFirstName(e.target.value)} />
        <input className="bg-white/5 rounded px-3 py-2" placeholder="Apellido" value={lastName} onChange={e => setLastName(e.target.value)} />
        <Button onClick={add}>Agregar</Button>
      </div>
      <div className="grid gap-3">
        {patients.map((p) => (
          <div key={p.id} className="card glass-dark flex justify-between">
            <div>{p.firstName} {p.lastName}</div>
          </div>
        ))}
      </div>
    </div>
  );
}
