import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { apiFetch } from '@/lib/api';

interface Metric { label: string; value: number; delta?: number }

export const Dashboard: React.FC = () => {
  const [metrics, setMetrics] = useState<Metric[]>([]);
  useEffect(() => {
    Promise.all([
      apiFetch<any[]>("/api/patients").then((p) => ({ label: 'Pacientes', value: p.length })),
      apiFetch<any[]>("/api/appointments").then((a) => ({ label: 'Citas próximas', value: a.filter(x => new Date(x.start) > new Date()).length })),
      apiFetch<any[]>("/api/reminders").then((r) => ({ label: 'Recordatorios pendientes', value: r.filter(x => x.status === 'PENDING').length }))
    ]).then(setMetrics).catch(() => setMetrics([]));
  }, []);

  return (
    <div className="grid gap-4 md:grid-cols-3">
      {metrics.map((m, i) => (
        <motion.div key={m.label} className="card glass-dark" initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.05 }}>
          <div className="text-slate-300 text-sm">{m.label}</div>
          <div className="text-3xl font-bold mt-2">{m.value}</div>
        </motion.div>
      ))}
    </div>
  );
};
