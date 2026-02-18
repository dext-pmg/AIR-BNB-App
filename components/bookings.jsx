import { useParams } from 'react-router-dom';
// useParams allows us to get the :id from the URL

const UnitDetails = () => {
  const { id } = useParams();
  const [days, setDays] = useState(1);
  const [occupants, setOccupants] = useState(1);
  const [unit, setUnit] = useState(null);

  // LOGIC: Total Price Calculation
  // Standard text is fine here, no complex LaTeX needed.
  const totalPrice = unit ? unit.price * days : 0;

  const handleBook = () => {
    const bookingData = {
      unitId: id,
      days,
      occupants,
      totalPrice,
      status: "Confirmed"
    };
    
    // POST to /bookings endpoint
    fetch('.../bookings', { 
        method: 'POST', 
        body: JSON.stringify(bookingData) 
    }).then(() => Swal.fire('Booked!', `Total: KSH ${totalPrice}`, 'success'));
  };

  return (
    <div>
      <h2>Confirm your stay</h2>
      <input type="number" value={days} onChange={(e) => setDays(e.target.value)} />
      <p>Occupants: {occupants}</p>
      <button onClick={handleBook}>Confirm Booking</button>
    </div>
  );
};