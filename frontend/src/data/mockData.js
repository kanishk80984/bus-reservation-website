export const demoBuses = [
  {
    id: 'demo-1',
    busName: 'SkyLine Express',
    busNumber: 'KA-01-AA-2390',
    source: 'Bengaluru',
    destination: 'Chennai',
    travelDate: new Date(Date.now() + 86400000).toISOString().slice(0, 10),
    departureTime: '21:30',
    arrivalTime: '07:00',
    durationMinutes: 570,
    fare: 899,
    totalSeats: 36,
    ac: true,
    busType: 'Sleeper',
    rating: 4.8,
    amenities: ['WiFi', 'Charging Point', 'Water Bottle', 'Live Tracking', 'Blanket'],
    bookedSeats: [3, 4, 17],
    reviews: ['Clean interiors and punctual staff.', 'Smooth booking experience.']
  },
  {
    id: 'demo-2',
    busName: 'MetroLink Premium',
    busNumber: 'MH-12-QR-4421',
    source: 'Mumbai',
    destination: 'Pune',
    travelDate: new Date(Date.now() + 86400000).toISOString().slice(0, 10),
    departureTime: '18:15',
    arrivalTime: '21:45',
    durationMinutes: 210,
    fare: 499,
    totalSeats: 40,
    ac: true,
    busType: 'Seater',
    rating: 4.6,
    amenities: ['WiFi', 'Charging Point', 'Live Tracking'],
    bookedSeats: [8, 9],
    reviews: ['Great for business trips.', 'Seats were comfortable.']
  },
  {
    id: 'demo-3',
    busName: 'GreenMiles Travels',
    busNumber: 'DL-05-GM-1902',
    source: 'Delhi',
    destination: 'Jaipur',
    travelDate: new Date(Date.now() + 86400000).toISOString().slice(0, 10),
    departureTime: '06:00',
    arrivalTime: '11:30',
    durationMinutes: 330,
    fare: 599,
    totalSeats: 42,
    ac: false,
    busType: 'Seater',
    rating: 4.3,
    amenities: ['Water Bottle', 'Live Tracking'],
    bookedSeats: [1, 2, 20],
    reviews: ['Value for money.', 'Friendly staff.']
  }
];

export const offers = ['15% off on UPI payments', 'Flat Rs. 100 cashback', 'Free cancellation on premium routes'];
export const routes = ['Bengaluru to Chennai', 'Mumbai to Pune', 'Delhi to Jaipur', 'Kochi to Bengaluru'];
