import { useEffect, useMemo, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { ArrowUpDown, Clock, Filter, Star } from 'lucide-react';
import { demoBuses } from '../data/mockData';
import { api } from '../services/api';

export default function Search() {
  const [params] = useSearchParams();
  const [buses, setBuses] = useState(demoBuses);
  const [filters, setFilters] = useState({ ac: 'all', type: 'all', maxPrice: 2000, departure: 'all', sort: 'rating' });
  const source = params.get('source') || '';
  const destination = params.get('destination') || '';
  const date = params.get('date') || '';

  useEffect(() => {
    api(`/buses?source=${source}&destination=${destination}&date=${date}`)
      .then((data) => {
        setBuses(data.length ? data : demoBuses);
      })
      .catch(() => {
        const stored = localStorage.getItem('roadwise_buses');
        const localList = stored ? JSON.parse(stored) : demoBuses;
        
        // Filter locally if source/destination filters are set
        let filtered = localList;
        if (source) {
          filtered = filtered.filter(b => b.source.toLowerCase().includes(source.toLowerCase()));
        }
        if (destination) {
          filtered = filtered.filter(b => b.destination.toLowerCase().includes(destination.toLowerCase()));
        }
        setBuses(filtered);
      });
  }, [source, destination, date]);

  const results = useMemo(() => {
    const hour = (time) => Number(String(time).split(':')[0]);
    return buses
      .filter((bus) => filters.ac === 'all' || String(bus.ac) === filters.ac)
      .filter((bus) => filters.type === 'all' || bus.busType === filters.type)
      .filter((bus) => bus.fare <= Number(filters.maxPrice))
      .filter((bus) => filters.departure === 'all' || (filters.departure === 'morning' ? hour(bus.departureTime) < 12 : hour(bus.departureTime) >= 12))
      .sort((a, b) => filters.sort === 'price' ? a.fare - b.fare : filters.sort === 'duration' ? a.durationMinutes - b.durationMinutes : b.rating - a.rating);
  }, [buses, filters]);

  return (
    <section className="page">
      <div className="mb-6">
        <p className="text-sm font-bold text-coral">Search Results</p>
        <h1 className="text-3xl font-extrabold">{source || 'All cities'} to {destination || 'all destinations'}</h1>
      </div>
      <div className="grid gap-6 lg:grid-cols-[280px_1fr]">
        <aside className="panel h-fit p-5">
          <h2 className="mb-4 flex items-center gap-2 font-extrabold"><Filter size={18} /> Filters</h2>
          <div className="grid gap-4">
            <select value={filters.ac} onChange={(e) => setFilters({ ...filters, ac: e.target.value })}><option value="all">AC and Non-AC</option><option value="true">AC only</option><option value="false">Non-AC only</option></select>
            <select value={filters.type} onChange={(e) => setFilters({ ...filters, type: e.target.value })}><option value="all">Sleeper and Seater</option><option>Sleeper</option><option>Seater</option></select>
            <label className="text-sm font-semibold">Max Price: Rs. {filters.maxPrice}<input type="range" min="300" max="2500" value={filters.maxPrice} onChange={(e) => setFilters({ ...filters, maxPrice: e.target.value })} /></label>
            <select value={filters.departure} onChange={(e) => setFilters({ ...filters, departure: e.target.value })}><option value="all">Any departure</option><option value="morning">Morning</option><option value="evening">Evening/Night</option></select>
            <select value={filters.sort} onChange={(e) => setFilters({ ...filters, sort: e.target.value })}><option value="rating">Sort by rating</option><option value="price">Sort by price</option><option value="duration">Sort by duration</option></select>
          </div>
        </aside>
        <div className="grid gap-4">
          {results.map((bus) => (
            <article className="panel p-5" key={bus.id}>
              <div className="flex flex-col gap-5 lg:flex-row lg:items-center lg:justify-between">
                <div>
                  <div className="flex flex-wrap items-center gap-2"><h2 className="text-xl font-extrabold">{bus.busName}</h2><span className="badge bg-mint/10 text-mint">{bus.ac ? 'AC' : 'Non-AC'} {bus.busType}</span><span className="badge bg-coral/10 text-coral"><Star size={13} className="mr-1" />{bus.rating}</span></div>
                  <p className="mt-1 text-sm text-slate-500">{bus.busNumber} • {bus.amenities?.slice(0, 4).join(' • ')}</p>
                  <div className="mt-4 grid gap-3 sm:grid-cols-3">
                    <div><p className="text-xs text-slate-500">Departure</p><p className="font-bold">{bus.departureTime}</p></div>
                    <div><p className="text-xs text-slate-500">Duration</p><p className="flex items-center gap-1 font-bold"><Clock size={15} />{Math.floor(bus.durationMinutes / 60)}h {bus.durationMinutes % 60}m</p></div>
                    <div><p className="text-xs text-slate-500">Seats</p><p className="font-bold">{bus.totalSeats - (bus.bookedSeats?.length || 0)} available</p></div>
                  </div>
                </div>
                <div className="text-left lg:text-right">
                  <p className="text-sm text-slate-500">Starting from</p><p className="text-3xl font-extrabold">Rs. {bus.fare}</p>
                  <Link className="btn-primary mt-3" to={`/buses/${bus.id}`}><ArrowUpDown size={17} />View Seats</Link>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
