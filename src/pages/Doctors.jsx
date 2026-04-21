import { useState } from 'react';
import DoctorCard from '../components/DoctorCard';
import { doctors } from '../data/doctors';

const Doctors = () => {
  const [filter, setFilter] = useState('All');

  // Extract unique specialties using map + filter
  const specialties = ['All', ...doctors.map(d => d.specialty)];

  // Filter doctors based on selected specialty
  const filtered = filter === 'All'
    ? doctors
    : doctors.filter(d => d.specialty === filter);

  return (
    <div>
      {/* Header */}
      <div className="mb-8">
        <p className="text-blue-600 text-xs font-bold uppercase tracking-widest mb-2">Our Team</p>
        <h1 className="text-4xl font-black text-gray-900 tracking-tight mb-2">Find a Doctor</h1>
        <p className="text-gray-500 text-sm">
          {doctors.length} specialists available — filter by specialty below.
        </p>
      </div>

      {/* Filter Buttons */}
      <div className="flex flex-wrap gap-2 mb-8">
        {specialties.map((spec, index) => (
          <button
            key={index}
            onClick={() => setFilter(spec)}
            className={`px-4 py-2 rounded-full text-xs font-bold uppercase tracking-wide transition-all
              ${filter === spec
                ? 'bg-blue-600 text-white'
                : 'bg-white border border-gray-200 text-gray-500 hover:border-blue-300'}`}
          >
            {spec}
          </button>
        ))}
      </div>

      {/* Doctor Cards — rendered with .map() */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filtered.map(doctor => (
          <DoctorCard key={doctor.id} {...doctor} />
        ))}
      </div>

      {/* Empty state */}
      {filtered.length === 0 && (
        <div className="text-center py-16 text-gray-400">
          No doctors found for this specialty.
        </div>
      )}
    </div>
  );
};

export default Doctors;