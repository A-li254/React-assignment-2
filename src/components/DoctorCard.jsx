const DoctorCard = ({ name, specialty, experience, fee, available, description }) => {
  return (
    <div className="bg-white border border-gray-200 rounded-xl p-6 hover:shadow-lg transition-all duration-300">

      {/* Avatar + Name */}
      <div className="flex items-center gap-4 mb-4">
        <div className="w-14 h-14 rounded-full bg-blue-100 flex items-center justify-center text-blue-600 text-xl font-black">
          {name.charAt(3).toUpperCase()}
        </div>
        <div>
          <h3 className="text-gray-900 font-bold text-lg">{name}</h3>
          <p className="text-blue-600 text-sm font-medium">{specialty}</p>
        </div>
      </div>

      {/* Description */}
      <p className="text-gray-500 text-sm leading-relaxed mb-4">{description}</p>

      {/* Stats */}
      <div className="flex gap-3 mb-4">
        <div className="bg-gray-50 rounded-lg px-3 py-2 text-center flex-1">
          <div className="text-gray-900 font-black text-lg">{experience}</div>
          <div className="text-gray-400 text-xs uppercase tracking-wide">Yrs Exp</div>
        </div>
        <div className="bg-gray-50 rounded-lg px-3 py-2 text-center flex-1">
          <div className="text-gray-900 font-black text-lg">Rs.{fee}</div>
          <div className="text-gray-400 text-xs uppercase tracking-wide">Fee</div>
        </div>
        <div className="bg-gray-50 rounded-lg px-3 py-2 text-center flex-1">
          <div className={`font-black text-lg ${available ? 'text-green-500' : 'text-red-400'}`}>
            {available ? 'Open' : 'Full'}
          </div>
          <div className="text-gray-400 text-xs uppercase tracking-wide">Status</div>
        </div>
      </div>

      {/* Button */}
      <button
        className={`w-full py-2.5 rounded-lg text-sm font-bold uppercase tracking-wide transition-all
          ${available
            ? 'bg-blue-600 hover:bg-blue-700 text-white'
            : 'bg-gray-100 text-gray-400 cursor-not-allowed'}`}
        disabled={!available}
      >
        {available ? 'Book Appointment' : 'Not Available'}
      </button>

    </div>
  );
};

export default DoctorCard;