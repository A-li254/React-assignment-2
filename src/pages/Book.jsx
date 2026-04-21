import { useState } from 'react';
import { doctors } from '../data/doctors';

const Book = () => {
  const [form, setForm] = useState({
    doctor: '',
    date: '',
    time: '',
    reason: '',
    phone: '',
  });
  const [alert, setAlert] = useState(null);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = () => {
    setAlert(null);

    // VALIDATION — if statements + comparison operators
    if (form.doctor === '') {
      setAlert({ type: 'error', message: 'Please select a doctor.' });
      return;
    }
    if (form.date === '') {
      setAlert({ type: 'error', message: 'Please select a date.' });
      return;
    }
    if (form.time === '') {
      setAlert({ type: 'error', message: 'Please select a time.' });
      return;
    }
    if (form.reason.length < 10) {
      setAlert({ type: 'error', message: 'Please describe your reason (min 10 characters).' });
      return;
    }
    if (form.phone.length !== 11) {
      setAlert({ type: 'error', message: 'Phone number must be 11 digits.' });
      return;
    }

    // DATE FORMATTING
    const now = new Date();
    const months = ["January","February","March","April","May","June",
                    "July","August","September","October","November","December"];
    const bookedOn = `${months[now.getMonth()]} ${now.getDate()}, ${now.getFullYear()}`;

    // RANDOM appointment ID
    const apptId = Math.floor(Math.random() * 90000) + 10000;

    // BUILD appointment object
    const appointment = {
      id: apptId,
      doctor: form.doctor,
      date: form.date,
      time: form.time,
      reason: form.reason,
      phone: form.phone,
      bookedOn,
    };

    // Save to localStorage — get existing array, push new one
    const existing = localStorage.getItem('meditrack_appointments');
    const appointments = existing ? JSON.parse(existing) : [];
    appointments.push(appointment);
    localStorage.setItem('meditrack_appointments', JSON.stringify(appointments));

    setAlert({ type: 'success', message: `Appointment booked! Your ID is #${apptId}` });
    setForm({ doctor: '', date: '', time: '', reason: '', phone: '' });
  };

  // Only show available doctors in dropdown
  const availableDoctors = doctors.filter(d => d.available);

  return (
    <div className="max-w-xl mx-auto">

      {/* Header */}
      <div className="mb-8">
        <p className="text-blue-600 text-xs font-bold uppercase tracking-widest mb-2">Scheduling</p>
        <h1 className="text-4xl font-black text-gray-900 tracking-tight mb-2">Book Appointment</h1>
        <p className="text-gray-500 text-sm">Fill in the details below to schedule your visit.</p>
      </div>

      <div className="bg-white border border-gray-200 rounded-xl p-8">

        {/* Alert */}
        {alert && (
          <div className={`rounded-lg px-4 py-3 mb-6 text-sm font-medium
            ${alert.type === 'error'
              ? 'bg-red-50 border border-red-200 text-red-600'
              : 'bg-green-50 border border-green-200 text-green-600'}`}>
            {alert.message}
          </div>
        )}

        {/* Doctor Select */}
        <div className="mb-5">
          <label className="block text-xs font-bold uppercase tracking-widest text-gray-400 mb-2">
            Select Doctor
          </label>
          <select
            name="doctor"
            value={form.doctor}
            onChange={handleChange}
            className="w-full border border-gray-200 rounded-lg px-4 py-3 text-sm text-gray-900 outline-none focus:border-blue-400"
          >
            <option value="">-- Choose a doctor --</option>
            {availableDoctors.map(d => (
              <option key={d.id} value={d.name}>
                {d.name} — {d.specialty} (Rs.{d.fee})
              </option>
            ))}
          </select>
        </div>

        {/* Date */}
        <div className="mb-5">
          <label className="block text-xs font-bold uppercase tracking-widest text-gray-400 mb-2">
            Preferred Date
          </label>
          <input
            type="date"
            name="date"
            value={form.date}
            onChange={handleChange}
            className="w-full border border-gray-200 rounded-lg px-4 py-3 text-sm text-gray-900 outline-none focus:border-blue-400"
          />
        </div>

        {/* Time */}
        <div className="mb-5">
          <label className="block text-xs font-bold uppercase tracking-widest text-gray-400 mb-2">
            Preferred Time
          </label>
          <select
            name="time"
            value={form.time}
            onChange={handleChange}
            className="w-full border border-gray-200 rounded-lg px-4 py-3 text-sm text-gray-900 outline-none focus:border-blue-400"
          >
            <option value="">-- Choose a time --</option>
            {['09:00 AM','10:00 AM','11:00 AM','12:00 PM','02:00 PM','03:00 PM','04:00 PM'].map((t, i) => (
              <option key={i} value={t}>{t}</option>
            ))}
          </select>
        </div>

        {/* Reason */}
        <div className="mb-5">
          <label className="block text-xs font-bold uppercase tracking-widest text-gray-400 mb-2">
            Reason for Visit
          </label>
          <textarea
            name="reason"
            value={form.reason}
            onChange={handleChange}
            rows={3}
            placeholder="Describe your symptoms or reason (min 10 characters)"
            className="w-full border border-gray-200 rounded-lg px-4 py-3 text-sm text-gray-900 outline-none focus:border-blue-400 resize-none"
          />
        </div>

        {/* Phone */}
        <div className="mb-6">
          <label className="block text-xs font-bold uppercase tracking-widest text-gray-400 mb-2">
            Phone Number
          </label>
          <input
            type="text"
            name="phone"
            value={form.phone}
            onChange={handleChange}
            placeholder="03001234567"
            className="w-full border border-gray-200 rounded-lg px-4 py-3 text-sm text-gray-900 outline-none focus:border-blue-400"
          />
        </div>

        <button
          onClick={handleSubmit}
          className="w-full bg-blue-600 hover:bg-blue-700 text-white font-bold uppercase tracking-widest text-sm py-4 rounded-xl transition-all"
        >
          Confirm Appointment
        </button>

      </div>
    </div>
  );
};

export default Book;