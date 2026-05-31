import { useMemo } from 'react';
import { Download, UserRound, XCircle } from 'lucide-react';
import jsPDF from 'jspdf';
import { useAuth } from '../context/AuthContext';

export default function Dashboard() {
  const { user, updateUser, notify } = useAuth();
  const bookings = useMemo(() => JSON.parse(localStorage.getItem('roadwise_bookings') || '[]'), []);
  const history = useMemo(() => JSON.parse(localStorage.getItem('roadwise_search_history') || '[]'), []);

  const download = (booking) => {
    const doc = new jsPDF();
    doc.text('RoadWise E-Ticket', 20, 20);
    doc.text(`Booking ID: ${booking.bookingId}`, 20, 35);
    doc.text(`Route: ${booking.bus.source} to ${booking.bus.destination}`, 20, 45);
    doc.text(`Seats: ${booking.selected.join(', ')}`, 20, 55);
    doc.save(`${booking.bookingId}.pdf`);
  };

  return (
    <section className="page grid gap-6 lg:grid-cols-[340px_1fr]">
      <aside className="panel h-fit p-6">
        <UserRound className="text-coral" size={32} />
        <h1 className="mt-3 text-2xl font-extrabold">Profile</h1>
        <div className="mt-4 grid gap-3">
          <input value={user?.name || ''} onChange={(e) => updateUser({ name: e.target.value })} />
          <input value={user?.phone || ''} onChange={(e) => updateUser({ phone: e.target.value })} placeholder="Phone" />
          <input value={user?.email || ''} readOnly />
        </div>
      </aside>
      <div className="grid gap-6">
        <div className="panel p-6">
          <h2 className="text-2xl font-extrabold">Upcoming Trips</h2>
          <div className="mt-4 grid gap-3">
            {bookings.length === 0 && <p className="text-sm text-slate-500">No bookings yet. Search a route and book your first trip.</p>}
            {bookings.map((booking) => (
              <article className="rounded-lg border border-slate-200 p-4 dark:border-slate-800" key={booking.bookingId}>
                <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                  <div><p className="font-extrabold">{booking.bus.source} to {booking.bus.destination}</p><p className="text-sm text-slate-500">{booking.bookingId} • Seats {booking.selected.join(', ')}</p></div>
                  <div className="flex gap-2"><button className="btn-secondary !px-3" onClick={() => download(booking)}><Download size={17} /></button><button className="btn-secondary !px-3" onClick={() => notify('Booking cancellation request recorded.')}><XCircle size={17} /></button></div>
                </div>
              </article>
            ))}
          </div>
        </div>
        <div className="panel p-6">
          <h2 className="text-2xl font-extrabold">Search History</h2>
          <div className="mt-4 grid gap-2">{history.map((item, index) => <p className="rounded-lg bg-slate-50 p-3 text-sm dark:bg-slate-800" key={index}>{item.source} to {item.destination} on {item.date} for {item.passengers} passenger(s)</p>)}</div>
        </div>
      </div>
    </section>
  );
}
