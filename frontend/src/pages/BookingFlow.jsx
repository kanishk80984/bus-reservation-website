import { useEffect, useMemo, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { CreditCard, Download, MapPinned, Smartphone, University } from 'lucide-react';
import jsPDF from 'jspdf';
import { demoBuses } from '../data/mockData';
import { api } from '../services/api';
import { useAuth } from '../context/AuthContext';

export default function BookingFlow() {
  const { id } = useParams();
  const { user, notify } = useAuth();
  const navigate = useNavigate();
  const [bus, setBus] = useState(() => {
    const stored = localStorage.getItem('roadwise_buses');
    const localList = stored ? JSON.parse(stored) : demoBuses;
    return localList.find((item) => String(item.id) === String(id)) || localList[0];
  });
  const [selected, setSelected] = useState([]);
  const [passenger, setPassenger] = useState({ name: user?.name || '', age: 21, gender: 'Male', mobileNumber: user?.phone || '', emailAddress: user?.email || '' });
  const [paymentMethod, setPaymentMethod] = useState('UPI');
  const [ticket, setTicket] = useState(null);
  const amount = useMemo(() => selected.length * bus.fare, [selected, bus]);

  useEffect(() => {
    if (!id.startsWith('demo') && !id.startsWith('local')) {
      api(`/buses/${id}`)
        .then(setBus)
        .catch(() => {
          const stored = localStorage.getItem('roadwise_buses');
          const localList = stored ? JSON.parse(stored) : demoBuses;
          const found = localList.find((item) => String(item.id) === String(id));
          if (found) setBus(found);
        });
    } else {
      const stored = localStorage.getItem('roadwise_buses');
      const localList = stored ? JSON.parse(stored) : demoBuses;
      const found = localList.find((item) => String(item.id) === String(id));
      if (found) setBus(found);
    }
  }, [id]);

  const toggleSeat = (seat) => {
    if (bus.bookedSeats?.includes(seat)) return;
    setSelected((current) => current.includes(seat) ? current.filter((item) => item !== seat) : [...current, seat]);
  };

  const pay = async () => {
    if (!selected.length) return notify('Select at least one seat.');
    const payload = { busId: bus.id, seatNumbers: selected, passengers: selected.map(() => passenger), paymentMethod };
    try {
      const isDemo = id.startsWith('demo') || id.startsWith('local');
      const res = isDemo ? null : await api('/bookings', { method: 'POST', body: JSON.stringify(payload) });
      const bookingId = res?.bookingId || `BR-${Math.random().toString(36).slice(2, 10).toUpperCase()}`;
      
      if (isDemo) {
        const storedBuses = localStorage.getItem('roadwise_buses');
        const localList = storedBuses ? JSON.parse(storedBuses) : demoBuses;
        const updatedBuses = localList.map(b => {
          if (String(b.id) === String(bus.id)) {
            return {
              ...b,
              bookedSeats: [...(b.bookedSeats || []), ...selected]
            };
          }
          return b;
        });
        localStorage.setItem('roadwise_buses', JSON.stringify(updatedBuses));
        setBus(prev => ({ ...prev, bookedSeats: [...(prev.bookedSeats || []), ...selected] }));
      }

      const nextTicket = { bookingId, bus, selected, passenger, amount, paymentMethod, status: 'CONFIRMED', date: new Date().toLocaleString() };
      setTicket(nextTicket);
      const stored = JSON.parse(localStorage.getItem('roadwise_bookings') || '[]');
      localStorage.setItem('roadwise_bookings', JSON.stringify([nextTicket, ...stored]));
      notify('Payment successful. Ticket generated.');
    } catch (error) {
      notify(error.message);
    }
  };

  const downloadPdf = () => {
    const doc = new jsPDF();
    doc.setFontSize(20);
    doc.text('RoadWise E-Ticket', 20, 24);
    doc.setFontSize(12);
    doc.text(`Booking ID: ${ticket.bookingId}`, 20, 42);
    doc.text(`Passenger: ${ticket.passenger.name}`, 20, 52);
    doc.text(`Bus: ${ticket.bus.busName} (${ticket.bus.busNumber})`, 20, 62);
    doc.text(`Route: ${ticket.bus.source} to ${ticket.bus.destination}`, 20, 72);
    doc.text(`Seats: ${ticket.selected.join(', ')}`, 20, 82);
    doc.text(`Amount: Rs. ${ticket.amount}`, 20, 92);
    doc.text(`Payment: ${ticket.paymentMethod}`, 20, 102);
    doc.save(`${ticket.bookingId}.pdf`);
  };

  if (ticket) {
    return (
      <section className="page grid place-items-center">
        <div className="panel w-full max-w-2xl p-6 text-center">
          <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-mint/10 text-mint"><CreditCard size={30} /></div>
          <h1 className="mt-4 text-3xl font-extrabold">Payment Successful</h1>
          <p className="mt-2 text-slate-500">Booking ID {ticket.bookingId}</p>
          <div className="mt-6 grid gap-3 rounded-lg bg-slate-50 p-5 text-left text-sm dark:bg-slate-800">
            <p><b>Bus:</b> {ticket.bus.busName}</p><p><b>Route:</b> {ticket.bus.source} to {ticket.bus.destination}</p><p><b>Seats:</b> {ticket.selected.join(', ')}</p><p><b>Amount:</b> Rs. {ticket.amount}</p>
          </div>
          <div className="mt-6 flex flex-wrap justify-center gap-3"><button className="btn-primary" onClick={downloadPdf}><Download size={17} />Download PDF</button><button className="btn-secondary" onClick={() => navigate('/dashboard')}>Go to Dashboard</button></div>
        </div>
      </section>
    );
  }

  return (
    <section className="page grid gap-6 lg:grid-cols-[1fr_380px]">
      <div className="panel p-6">
        <p className="text-sm font-bold text-coral">Seat Selection</p>
        <h1 className="text-3xl font-extrabold">{bus.busName}</h1>
        <div className="mt-5 flex flex-wrap gap-3 text-sm"><span className="badge bg-mint/10 text-mint">Available</span><span className="badge bg-red-100 text-red-700">Booked</span><span className="badge bg-blue-100 text-blue-700">Selected</span></div>
        <div className="mt-6 grid max-w-md grid-cols-4 gap-3">
          {Array.from({ length: bus.totalSeats }, (_, i) => i + 1).map((seat) => {
            const booked = bus.bookedSeats?.includes(seat);
            const active = selected.includes(seat);
            return <button key={seat} onClick={() => toggleSeat(seat)} className={`aspect-square rounded-lg text-sm font-extrabold transition ${booked ? 'bg-red-500 text-white' : active ? 'bg-blue-600 text-white' : 'bg-mint text-white hover:scale-105'}`}>{seat}</button>;
          })}
        </div>
      </div>
      <aside className="panel h-fit p-6">
        <h2 className="text-xl font-extrabold">Passenger Details</h2>
        <div className="mt-4 grid gap-3">
          <input placeholder="Name" value={passenger.name} onChange={(e) => setPassenger({ ...passenger, name: e.target.value })} />
          <input type="number" placeholder="Age" value={passenger.age} onChange={(e) => setPassenger({ ...passenger, age: e.target.value })} />
          <select value={passenger.gender} onChange={(e) => setPassenger({ ...passenger, gender: e.target.value })}><option>Male</option><option>Female</option><option>Other</option></select>
          <input placeholder="Mobile number" value={passenger.mobileNumber} onChange={(e) => setPassenger({ ...passenger, mobileNumber: e.target.value })} />
          <input placeholder="Email address" value={passenger.emailAddress} onChange={(e) => setPassenger({ ...passenger, emailAddress: e.target.value })} />
        </div>
        <h2 className="mt-6 text-xl font-extrabold">Payment</h2>
        <div className="mt-3 grid grid-cols-3 gap-2">
          {[['UPI', Smartphone], ['Card', CreditCard], ['Net Banking', University]].map(([name, Icon]) => <button key={name} onClick={() => setPaymentMethod(name)} className={`rounded-lg border p-3 text-xs font-bold ${paymentMethod === name ? 'border-coral bg-coral/10 text-coral' : 'border-slate-200 dark:border-slate-700'}`}><Icon className="mx-auto mb-1" size={18} />{name}</button>)}
        </div>
        <div className="mt-6 rounded-lg bg-slate-50 p-4 dark:bg-slate-800"><p className="flex items-center gap-2 text-sm font-bold"><MapPinned size={16} />Route tracking enabled</p><p className="mt-2 text-3xl font-extrabold">Rs. {amount}</p><p className="text-sm text-slate-500">{selected.length} seat(s) selected</p></div>
        <button className="btn-primary mt-5 w-full" onClick={pay}>Pay and Book</button>
      </aside>
    </section>
  );
}
