import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { doctors } from '../data/doctors';

const Dashboard = () => {
  const [patient, setPatient] = useState(null);
  const [appointments, setAppointments] = useState([]);

  // useEffect — read from localStorage on mount
  useEffect(() => {
    const stored = localStorage.getItem('meditrack_user');
    if (stored) setPatient(JSON.parse(stored));

    const storedAppts = localStorage.getItem('meditrack_appointments');
    if (storedAppts) setAppointments(JSON.parse(storedAppts));
  }, []);

  // Stats
  const availableDoctors = doctors.filter(d => d.available).length;
  const totalDoctors = doctors.length;

  return (
    <div>

      {/* Welcome Header */}
      <div className="mb-10">
        <p className="style={{color: '#00ff6a'}} text-xs font-bold uppercase tracking-widest mb-2">
          // Patient Portal
        </p>
        <h1 className="text-4xl font-black style={{color: '#e2f5e8'}} tracking-tight mb-2">
          {patient ? `Welcome back, ${patient.name}.` : 'Welcome to MediTrack.'}
        </h1>
        <p className="style={{color: '#4a7a5a'}} text-sm max-w-xl">
          Your personal health management dashboard. Track appointments, find doctors, and manage your medical profile.
        </p>
      </div>

      {/* Stats Row */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-10">
        {[
          { label: 'Total Doctors', value: totalDoctors },
          { label: 'Available Now', value: availableDoctors },
          { label: 'Your Appointments', value: appointments.length },
          { label: 'Specialties', value: 6 },
        ].map((stat, i) => (
          <div key={i} className="style={{backgroundColor: '#060f09'}} border style={{border: '1px solid #0d2b14'}} rounded-xl p-5">
            <div className="text-3xl font-black style={{color: '#e2f5e8'}}">{stat.value}</div>
            <div className="text-xs style={{color: '#3a6a4a'}} uppercase tracking-widest mt-1">{stat.label}</div>
          </div>
        ))}
      </div>

      {/* Patient Card */}
      <div className="style={{backgroundColor: '#060f09'}} border style={{border: '1px solid #0d2b14'}} rounded-xl p-6 mb-10">
        <p className="text-xs font-bold uppercase tracking-widest style={{color: '#3a6a4a'}} mb-4">
          // Registered Patient
        </p>
        {patient ? (
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {[
              { label: 'Full Name', value: patient.name },
              { label: 'Patient ID', value: `#${patient.id}` },
              { label: 'Age', value: `${patient.age} yrs` },
              { label: 'Blood Group', value: patient.bloodGroup },
              { label: 'Email', value: patient.email },
              { label: 'Weight', value: `${patient.weightKg}kg / ${patient.weightLbs}lbs` },
              { label: 'Phone', value: patient.phone },
              { label: 'Registered', value: patient.dateJoined },
            ].map((field, i) => (
              <div key={i}>
                <div style={{color: '#3a6a4a'}}className="text-xs  uppercase tracking-wide">{field.label}</div>
                <div style={{color: '#e2f5e8'}} className="font-semibold mt-1 text-sm">{field.value}</div>
              </div>
            ))}
          </div>
        ) : (
          <div style={{color: '#3a6a4a'}} className="text-sm">
            No patient registered.{' '}
            <Link to="/register" style={{color: '#00ff6a'}} className="underline">Register now →</Link>
          </div>
        )}
      </div>

      {/* Appointments */}
      <div style={{backgroundColor: '#060f09', border: '1px solid #0d2b14'}}  className="border rounded-xl p-6 mb-10">
        <p style={{color: '#3a6a4a'}} className="text-xs font-bold uppercase tracking-widest mb-4">
          // Your Appointments
        </p>
        {appointments.length > 0 ? (
          <div className="space-y-3">
            {appointments.map((appt, i) => (
              <div key={i} className="flex items-center justify-between border border-gray-100 rounded-lg px-4 py-3">
                <div>
                  <div style={{color: '#e2f5e8'}} className="font-bold text-sm">{appt.doctor}</div>
                  <div style={{color: '#3a6a4a'}} className="text-xs">{appt.reason}</div>
                </div>
                <div className="text-right">
                  <div style={{color: '#00ff6a'}} className="font-bold text-sm">{appt.date}</div>
                  <div style={{color: '#3a6a4a'}} className="text-xs">{appt.time}</div>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div style={{color: '#3a6a4a'}} className="text-sm">
            No appointments yet.{' '}
            <Link to="/book" style={{color: '#00ff6a'}} className="underline">Book one →</Link>
          </div>
        )}
      </div>

      {/* CTA Row */}
      <div className="flex gap-4 flex-wrap">
        <Link to="/doctors" style={{backgroundColor: '#00c853'}}
          className=" hover:bg-blue-700 text-white text-xs font-bold uppercase tracking-widest px-8 py-4 rounded-xl transition-all">
          Browse Doctors
        </Link>
        <Link to="/book" style={{backgroundColor: '#060f09',border: '1px solid #0d2b14'}} 
          className="border  hover:border-blue-300 text-gray-600 text-xs font-bold uppercase tracking-widest px-8 py-4 rounded-xl transition-all">
          Book Appointment
        </Link>
      </div>

    </div>
  );
};

export default Dashboard;