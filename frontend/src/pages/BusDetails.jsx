import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { Armchair, Clock, MapPin, Star } from 'lucide-react';
import { demoBuses } from '../data/mockData';
import { api } from '../services/api';

export default function BusDetails() {
  const { id } = useParams();
  const [bus, setBus] = useState(() => {
    const stored = localStorage.getItem('roadwise_buses');
    const localList = stored ? JSON.parse(stored) : demoBuses;
    return localList.find((item) => String(item.id) === String(id)) || localList[0];
  });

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

  return (
    <section className="page grid gap-6 lg:grid-cols-[1fr_360px]">
      <div className="panel p-6">
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div><p className="text-sm font-bold text-coral">Bus Details</p><h1 className="text-3xl font-extrabold">{bus.busName}</h1><p className="mt-2 text-slate-500">{bus.busNumber}</p></div>
          <span className="badge bg-coral/10 text-coral"><Star size={14} className="mr-1" />{bus.rating} rated</span>
        </div>
        <div className="mt-6 grid gap-4 sm:grid-cols-4">
          <Info title="Route" value={`${bus.source} to ${bus.destination}`} icon={<MapPin />} />
          <Info title="Departure" value={bus.departureTime} icon={<Clock />} />
          <Info title="Arrival" value={bus.arrivalTime} icon={<Clock />} />
          <Info title="Fare" value={`Rs. ${bus.fare}`} icon={<Armchair />} />
        </div>
        <h2 className="mt-8 text-xl font-extrabold">Amenities</h2>
        <div className="mt-3 flex flex-wrap gap-2">{bus.amenities?.map((item) => <span className="badge bg-slate-100 text-slate-700 dark:bg-slate-800 dark:text-slate-200" key={item}>{item}</span>)}</div>
        <h2 className="mt-8 text-xl font-extrabold">Reviews</h2>
        <div className="mt-3 grid gap-3">{bus.reviews?.map((review) => <p className="rounded-lg bg-slate-50 p-4 text-sm text-slate-600 dark:bg-slate-800 dark:text-slate-300" key={review}>{review}</p>)}</div>
      </div>
      <aside className="panel h-fit p-6">
        <p className="text-sm text-slate-500">Available seats</p>
        <p className="text-4xl font-extrabold">{bus.totalSeats - (bus.bookedSeats?.length || 0)}</p>
        <p className="mt-4 text-sm text-slate-500">Select your seats on an interactive layout with live booking status colors.</p>
        <Link to={`/book/${bus.id}`} className="btn-primary mt-6 w-full">Continue to Seat Selection</Link>
      </aside>
    </section>
  );
}

function Info({ title, value, icon }) {
  return <div className="rounded-lg bg-slate-50 p-4 dark:bg-slate-800"><div className="mb-2 text-coral">{icon}</div><p className="text-xs font-bold uppercase text-slate-500">{title}</p><p className="mt-1 font-extrabold">{value}</p></div>;
}
