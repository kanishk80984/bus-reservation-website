import { useMemo, useState, useEffect } from 'react';
import { BarChart, Bar, CartesianGrid, Line, LineChart, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts';
import { Bus, IndianRupee, Plus, Ticket, Users } from 'lucide-react';
import { demoBuses } from '../data/mockData';
import { useAuth } from '../context/AuthContext';
import { api } from '../services/api';

export default function Admin() {
  const { notify } = useAuth();
  const [buses, setBuses] = useState(() => {
    const stored = localStorage.getItem('roadwise_buses');
    return stored ? JSON.parse(stored) : demoBuses;
  });
  const bookings = useMemo(() => JSON.parse(localStorage.getItem('roadwise_bookings') || '[]'), []);
  const revenue = bookings.reduce((sum, booking) => sum + Number(booking.amount || 0), 0);
  const chart = [{ name: 'Jan', value: 18000 }, { name: 'Feb', value: 24000 }, { name: 'Mar', value: Math.max(revenue, 32000) }, { name: 'Apr', value: 28000 }];
  const [newBus, setNewBus] = useState({ busName: '', source: '', destination: '', fare: 799 });

  useEffect(() => {
    api('/buses')
      .then((data) => {
        setBuses(data);
        localStorage.setItem('roadwise_buses', JSON.stringify(data));
      })
      .catch(() => {
        const stored = localStorage.getItem('roadwise_buses');
        if (!stored) {
          localStorage.setItem('roadwise_buses', JSON.stringify(demoBuses));
        }
      });
  }, []);

  const addBus = async () => {
    if (!newBus.busName || !newBus.source || !newBus.destination) {
      notify('Please fill all fields.');
      return;
    }

    const token = localStorage.getItem('roadwise_token');
    const isDemo = !token || token.startsWith('demo');

    const busPayload = {
      busName: newBus.busName,
      busNumber: `RW-${Date.now().toString().slice(-4)}`,
      source: newBus.source,
      destination: newBus.destination,
      travelDate: new Date().toISOString().split('T')[0],
      departureTime: '09:00',
      arrivalTime: '15:00',
      durationMinutes: 360,
      fare: Number(newBus.fare),
      totalSeats: 36,
      ac: true,
      busType: 'Sleeper',
      rating: 4.5,
      amenities: ['Charging Point', 'Water Bottle']
    };

    if (!isDemo) {
      try {
        const savedBus = await api('/admin/buses', {
          method: 'POST',
          body: JSON.stringify(busPayload)
        });
        const updated = [savedBus, ...buses];
        setBuses(updated);
        localStorage.setItem('roadwise_buses', JSON.stringify(updated));
        notify('Bus added successfully.');
        setNewBus({ busName: '', source: '', destination: '', fare: 799 });
        return;
      } catch (err) {
        console.error(err);
      }
    }

    const localBus = {
      ...busPayload,
      id: `local-${Date.now()}`,
      bookedSeats: []
    };
    const updated = [localBus, ...buses];
    setBuses(updated);
    localStorage.setItem('roadwise_buses', JSON.stringify(updated));
    notify('Bus added to local admin list.');
    setNewBus({ busName: '', source: '', destination: '', fare: 799 });
  };

  const deleteBus = async (id) => {
    const token = localStorage.getItem('roadwise_token');
    const isDemo = !token || token.startsWith('demo') || String(id).startsWith('local') || String(id).startsWith('demo');

    if (!isDemo) {
      try {
        await api(`/admin/buses/${id}`, { method: 'DELETE' });
        const updated = buses.filter((b) => b.id !== id);
        setBuses(updated);
        localStorage.setItem('roadwise_buses', JSON.stringify(updated));
        notify('Bus deleted successfully.');
        return;
      } catch (err) {
        console.error(err);
      }
    }

    const updated = buses.filter((b) => b.id !== id);
    setBuses(updated);
    localStorage.setItem('roadwise_buses', JSON.stringify(updated));
    notify('Bus removed from local admin list.');
  };

  return (
    <section className="page grid gap-6">
      <div><p className="text-sm font-bold text-coral">Admin Panel</p><h1 className="text-3xl font-extrabold">Operations Dashboard</h1></div>
      <div className="grid gap-4 md:grid-cols-4">
        <Stat icon={<Users />} label="Total Users" value="128" />
        <Stat icon={<Bus />} label="Total Buses" value={buses.length} />
        <Stat icon={<Ticket />} label="Bookings" value={bookings.length} />
        <Stat icon={<IndianRupee />} label="Revenue" value={`Rs. ${revenue || 42750}`} />
      </div>
      <div className="grid gap-6 lg:grid-cols-2">
        <div className="panel p-6"><h2 className="mb-4 text-xl font-extrabold">Revenue Analytics</h2><ResponsiveContainer width="100%" height={260}><LineChart data={chart}><CartesianGrid strokeDasharray="3 3" /><XAxis dataKey="name" /><YAxis /><Tooltip /><Line type="monotone" dataKey="value" stroke="#ff6b4a" strokeWidth={3} /></LineChart></ResponsiveContainer></div>
        <div className="panel p-6"><h2 className="mb-4 text-xl font-extrabold">Popular Routes</h2><ResponsiveContainer width="100%" height={260}><BarChart data={[{ name: 'BLR-MAA', value: 44 }, { name: 'MUM-PNQ', value: 37 }, { name: 'DEL-JAI', value: 28 }]}><CartesianGrid strokeDasharray="3 3" /><XAxis dataKey="name" /><YAxis /><Tooltip /><Bar dataKey="value" fill="#14b8a6" radius={[6, 6, 0, 0]} /></BarChart></ResponsiveContainer></div>
      </div>
      <div className="grid gap-6 lg:grid-cols-[360px_1fr]">
        <div className="panel p-6">
          <h2 className="text-xl font-extrabold">Add Bus</h2>
          <div className="mt-4 grid gap-3">
            <input placeholder="Bus name" value={newBus.busName} onChange={(e) => setNewBus({ ...newBus, busName: e.target.value })} />
            <input placeholder="Source" value={newBus.source} onChange={(e) => setNewBus({ ...newBus, source: e.target.value })} />
            <input placeholder="Destination" value={newBus.destination} onChange={(e) => setNewBus({ ...newBus, destination: e.target.value })} />
            <input type="number" placeholder="Fare" value={newBus.fare} onChange={(e) => setNewBus({ ...newBus, fare: e.target.value })} />
            <button className="btn-primary" onClick={addBus}><Plus size={17} />Add Bus</button>
          </div>
        </div>
        <div className="panel p-6">
          <h2 className="text-xl font-extrabold">Bus Management</h2>
          <div className="mt-4 grid gap-3">{buses.map((bus) => <div className="flex flex-col gap-3 rounded-lg border border-slate-200 p-4 dark:border-slate-800 sm:flex-row sm:items-center sm:justify-between" key={bus.id}><div><p className="font-extrabold">{bus.busName}</p><p className="text-sm text-slate-500">{bus.source} to {bus.destination} • Rs. {bus.fare}</p></div><div className="flex gap-2"><button className="btn-secondary" onClick={() => notify('Edit flow ready for API integration.')}>Edit</button><button className="btn-secondary" onClick={() => deleteBus(bus.id)}>Delete</button></div></div>)}</div>
        </div>
      </div>
      <div className="panel p-6">
        <h2 className="text-xl font-extrabold">Booking Management and Reports</h2>
        <div className="mt-4 grid gap-3">{bookings.map((booking) => <p className="rounded-lg bg-slate-50 p-3 text-sm dark:bg-slate-800" key={booking.bookingId}>{booking.bookingId} • {booking.bus.source} to {booking.bus.destination} • {booking.status}</p>)}{bookings.length === 0 && <p className="text-sm text-slate-500">Bookings will appear here after checkout.</p>}</div>
      </div>
    </section>
  );
}

function Stat({ icon, label, value }) {
  return <div className="panel p-5"><div className="mb-4 text-coral">{icon}</div><p className="text-sm text-slate-500">{label}</p><p className="text-2xl font-extrabold">{value}</p></div>;
}
