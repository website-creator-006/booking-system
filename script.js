const form = document.getElementById('bookingForm');

form.addEventListener('submit', async function(event) {
  event.preventDefault();

  const from = form.from.value.trim();
  const to = form.to.value.trim();
  const date = form.date.value;
  const travelClass = form.class.value;
  const passengers = parseInt(form.passengers.value);

  // (Keep your validation logic here as before)

  if (from === '' || to === '') {
    alert('Please enter both departure and destination cities.');
    return;
  }

  if (from.toLowerCase() === to.toLowerCase()) {
    alert('Departure and destination cannot be the same.');
    return;
  }

  if (!date) {
    alert('Please select a departure date.');
    return;
  }

  const today = new Date();
  today.setHours(0, 0, 0, 0);
  const departureDate = new Date(date);

  if (departureDate < today) {
    alert('Departure date cannot be in the past.');
    return;
  }

  if (isNaN(passengers) || passengers < 1) {
    alert('Number of passengers must be at least 1.');
    return;
  }

  try {
    const response = await fetch('http://localhost:5000/api/bookings', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({ from, to, date, travelClass, passengers })
    });

    if (response.ok) {
      alert('Booking saved successfully!');
      form.reset();
    } else {
      const data = await response.json();
      alert('Error: ' + data.message);
    }
  } catch (error) {
    alert('Error connecting to server.');
  }
});
