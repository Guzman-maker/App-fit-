import React from 'react';
import { Button } from '@/components/ui/Button';
import { apiFetch } from '@/lib/api';

export default function BillingPage() {
  const checkout = async (priceId: string) => {
    const { url } = await apiFetch<{ url: string }>("/api/billing/checkout-session", { method: 'POST', body: JSON.stringify({ priceId }) });
    window.location.href = url;
  };
  return (
    <div className="p-6 space-y-6">
      <h1 className="text-3xl font-bold">Suscripciones</h1>
      <div className="grid md:grid-cols-3 gap-4">
        <div className="card glass-dark"><h3 className="font-semibold">Básico</h3><Button className="mt-3" onClick={() => checkout(import.meta.env.VITE_PRICE_BASIC || '')}>Elegir</Button></div>
        <div className="card glass-dark"><h3 className="font-semibold">Pro</h3><Button className="mt-3" onClick={() => checkout(import.meta.env.VITE_PRICE_PRO || '')}>Elegir</Button></div>
        <div className="card glass-dark"><h3 className="font-semibold">Business</h3><Button className="mt-3" onClick={() => checkout(import.meta.env.VITE_PRICE_BUSINESS || '')}>Elegir</Button></div>
      </div>
    </div>
  );
}
