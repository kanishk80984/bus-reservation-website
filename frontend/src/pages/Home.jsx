import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { ArrowRight, CalendarDays, MapPin, Search, ShieldCheck, Sparkles, Star, Users } from 'lucide-react';
import { offers, routes } from '../data/mockData';

export default function Home() {
  const navigate = useNavigate();
  const tomorrow = new Date(Date.now() + 86400000).toISOString().slice(0, 10);
  const [form, setForm] = useState({ source: 'Bengaluru', destination: 'Chennai', date: tomorrow, passengers: 1 });
  const submit = (event) => {
    event.preventDefault();
    localStorage.setItem('roadwise_search_history', JSON.stringify([form, ...JSON.parse(localStorage.getItem('roadwise_search_history') || '[]')].slice(0, 5)));
    navigate(`/search?source=${form.source}&destination=${form.destination}&date=${form.date}&passengers=${form.passengers}`);
  };

  return (
    <>
      <section className="relative overflow-hidden bg-slate-950 text-white">
        <img className="absolute inset-0 h-full w-full object-cover opacity-45" src="https://images.unsplash.com/photo-1544620347-c4fd4a3d5957?auto=format&fit=crop&w=1800&q=80" alt="Premium bus on highway" />
        <div className="relative mx-auto grid min-h-[620px] max-w-7xl content-center gap-8 px-4 py-14 sm:px-6 lg:grid-cols-[1.1fr_.9fr] lg:px-8">
          <div>
            <span className="badge bg-white/15 text-white"><Sparkles size={14} className="mr-1" /> Smart intercity booking</span>
            <h1 className="mt-5 max-w-2xl text-4xl font-extrabold leading-tight sm:text-6xl">RoadWise</h1>
            <p className="mt-4 max-w-2xl text-lg text-slate-200">Book trusted buses across India with live seat maps, instant tickets, secure mock payments, and a dashboard built for every trip.</p>
            <div className="mt-8 flex flex-wrap gap-3 text-sm font-semibold text-slate-100">
              <span className="flex items-center gap-2"><ShieldCheck size={18} /> Verified operators</span>
              <span className="flex items-center gap-2"><Star size={18} /> Rated journeys</span>
              <span className="flex items-center gap-2"><CalendarDays size={18} /> Instant e-ticket</span>
            </div>
          </div>
          <form onSubmit={submit} className="panel grid gap-4 p-5 text-slate-900 shadow-soft dark:text-white">
            <div className="grid gap-4 sm:grid-cols-2">
              <label><span className="mb-1 block text-xs font-bold uppercase text-slate-500">From</span><input value={form.source} onChange={(e) => setForm({ ...form, source: e.target.value })} /></label>
              <label><span className="mb-1 block text-xs font-bold uppercase text-slate-500">To</span><input value={form.destination} onChange={(e) => setForm({ ...form, destination: e.target.value })} /></label>
              <label><span className="mb-1 block text-xs font-bold uppercase text-slate-500">Date</span><input type="date" value={form.date} onChange={(e) => setForm({ ...form, date: e.target.value })} /></label>
              <label><span className="mb-1 block text-xs font-bold uppercase text-slate-500">Passengers</span><input type="number" min="1" value={form.passengers} onChange={(e) => setForm({ ...form, passengers: e.target.value })} /></label>
            </div>
            <button className="btn-primary h-12"><Search size={18} /> Search Buses</button>
          </form>
        </div>
      </section>
      <section className="page grid gap-8">
        <div className="grid gap-4 md:grid-cols-3">{offers.map((offer) => <div className="panel p-5" key={offer}><p className="text-sm font-bold text-coral">Featured Offer</p><h3 className="mt-2 text-xl font-extrabold">{offer}</h3><p className="mt-2 text-sm text-slate-500">Applied automatically during mock payment checkout.</p></div>)}</div>
        <div>
          <div className="mb-4 flex items-center justify-between"><h2 className="text-2xl font-extrabold">Popular Routes</h2><Link className="text-sm font-bold text-coral" to="/search">Explore all</Link></div>
          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">{routes.map((route) => <Link to="/search" className="panel flex items-center justify-between p-4" key={route}><span className="flex items-center gap-2 font-semibold"><MapPin size={17} className="text-mint" />{route}</span><ArrowRight size={17} /></Link>)}</div>
        </div>
        <div className="grid gap-4 md:grid-cols-3">
          {['The interface feels close to commercial booking apps.', 'Seat selection and e-ticket download worked smoothly.', 'Admin analytics made the project presentation stronger.'].map((text, i) => (
            <div className="panel p-5" key={text}><div className="flex gap-1 text-coral">{Array.from({ length: 5 }).map((_, x) => <Star key={x} size={16} fill="currentColor" />)}</div><p className="mt-4 text-sm text-slate-600 dark:text-slate-300">{text}</p><p className="mt-4 font-bold">Traveller {i + 1}</p></div>
          ))}
        </div>
      </section>
    </>
  );
}
