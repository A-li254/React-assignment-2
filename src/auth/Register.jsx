import { useState } from 'react';
import { processRegistration } from './authUtils';

const Register = () => {
  const [form, setForm] = useState({
    name: '',
    email: '',
    phone: '',
    age: '',
    bloodGroup: '',
    weight: '',
    password: '',
  });
  const [alert, setAlert] = useState(null);
  const [patient, setPatient] = useState(null);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = () => {
    setAlert(null);
    setPatient(null);

    const result = processRegistration(form);

    if (!result.success) {
      setAlert({ type: 'error', message: result.errors[0] });
      return;
    }

    setPatient(result.data);
    setAlert({ type: 'success', message: `Welcome, ${result.data.name}! Your Patient ID is #${result.data.id}` });
    setForm({ name: '', email: '', phone: '', age: '', bloodGroup: '', weight: '', password: '' });
  };

  const bloodGroups = ["A+", "A-", "B+", "B-", "AB+", "AB-", "O+", "O-"];

  return (
    <div className="max-w-xl mx-auto">

      {/* Header */}
      <div className="mb-8">
        <p className="text-blue-600 text-xs font-bold uppercase tracking-widest mb-2">Patient Portal</p>
        <h1 className="text-4xl font-black text-gray-900 tracking-tight mb-2">Register Profile</h1>
        <p className="text-gray-500 text-sm">Create your patient account. All data validated and stored locally.</p>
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

        {/* Name */}
        <div className="mb-5">
          <label className="block text-xs font-bold uppercase tracking-widest text-gray-400 mb-2">Full Name</label>
          <input
            name="name"
            value={form.name}
            onChange={handleChange}
            placeholder="e.g. ahmed khan"
            className="w-full border border-gray-200 rounded-lg px-4 py-3 text-sm outline-none focus:border-blue-400"
          />
        </div>

        {/* Email */}
        <div className="mb-5">
          <label className="block text-xs font-bold uppercase tracking-widest text-gray-400 mb-2">Email</label>
          <input
            name="email"
            value={form.email}
            onChange={handleChange}
            placeholder="patient@email.com"
            className="w-full border border-gray-200 rounded-lg px-4 py-3 text-sm outline-none focus:border-blue-400"
          />
        </div>

        {/* Phone + Age row */}
        <div className="grid grid-cols-2 gap-4 mb-5">
          <div>
            <label className="block text-xs font-bold uppercase tracking-widest text-gray-400 mb-2">Phone</label>
            <input
              name="phone"
              value={form.phone}
              onChange={handleChange}
              placeholder="03001234567"
              className="w-full border border-gray-200 rounded-lg px-4 py-3 text-sm outline-none focus:border-blue-400"
            />
          </div>
          <div>
            <label className="block text-xs font-bold uppercase tracking-widest text-gray-400 mb-2">Age</label>
            <input
              name="age"
              value={form.age}
              onChange={handleChange}
              placeholder="e.g. 25"
              type="number"
              className="w-full border border-gray-200 rounded-lg px-4 py-3 text-sm outline-none focus:border-blue-400"
            />
          </div>
        </div>

        {/* Blood Group + Weight row */}
        <div className="grid grid-cols-2 gap-4 mb-5">
          <div>
            <label className="block text-xs font-bold uppercase tracking-widest text-gray-400 mb-2">Blood Group</label>
            <select
              name="bloodGroup"
              value={form.bloodGroup}
              onChange={handleChange}
              className="w-full border border-gray-200 rounded-lg px-4 py-3 text-sm outline-none focus:border-blue-400"
            >
              <option value="">-- Select --</option>
              {bloodGroups.map((bg, i) => (
                <option key={i} value={bg}>{bg}</option>
              ))}
            </select>
          </div>
          <div>
            <label className="block text-xs font-bold uppercase tracking-widest text-gray-400 mb-2">Weight (kg)</label>
            <input
              name="weight"
              value={form.weight}
              onChange={handleChange}
              placeholder="e.g. 70"
              type="number"
              className="w-full border border-gray-200 rounded-lg px-4 py-3 text-sm outline-none focus:border-blue-400"
            />
          </div>
        </div>

        {/* Password */}
        <div className="mb-6">
          <label className="block text-xs font-bold uppercase tracking-widest text-gray-400 mb-2">Password</label>
          <input
            name="password"
            value={form.password}
            onChange={handleChange}
            type="password"
            placeholder="min 8 characters"
            className="w-full border border-gray-200 rounded-lg px-4 py-3 text-sm outline-none focus:border-blue-400"
          />
        </div>

        <button
          onClick={handleSubmit}
          className="w-full bg-blue-600 hover:bg-blue-700 text-white font-bold uppercase tracking-widest text-sm py-4 rounded-xl transition-all"
        >
          Create Patient Profile
        </button>

        {/* Processed Output */}
        {patient && (
          <div className="mt-6 border border-gray-100 rounded-xl p-5 bg-gray-50">
            <p className="text-xs font-bold uppercase tracking-widest text-gray-400 mb-4">
              // Processed Output
            </p>
            <div className="space-y-2">
              {[
                { k: 'patient_id', v: `#${patient.id}` },
                { k: 'name', v: patient.name },
                { k: 'username', v: patient.username },
                { k: 'email', v: patient.email },
                { k: 'age', v: `${patient.age} years` },
                { k: 'blood_group', v: patient.bloodGroup },
                { k: 'weight', v: `${patient.weightKg}kg / ${patient.weightLbs}lbs` },
                { k: 'bmi', v: patient.bmi },
                { k: 'registered', v: patient.dateJoined },
              ].map((row, i) => (
                <div key={i} className="flex justify-between text-sm py-1 border-b border-gray-100 last:border-0">
                  <span className="text-gray-400 font-mono text-xs">{row.k}</span>
                  <span className="text-blue-600 font-semibold text-xs">{row.v}</span>
                </div>
              ))}
            </div>
          </div>
        )}

      </div>
    </div>
  );
};

export default Register;