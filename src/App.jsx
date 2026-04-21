import { BrowserRouter, Routes, Route, Link, useLocation } from 'react-router-dom';
import Dashboard from './pages/Dashboard';
import Doctors from './pages/Doctors';
import Book from './pages/Book';
import Register from './auth/Register';

const NavLink = ({ to, label }) => {
  const location = useLocation();
  const isActive = location.pathname === to;
  return (
    <Link
      to={to}
      style={{
        fontSize: '11px',
        fontWeight: 'bold',
        letterSpacing: '2px',
        textTransform: 'uppercase',
        padding: '8px 16px',
        borderRadius: '8px',
        transition: 'all 0.2s',
        backgroundColor: isActive ? '#00ff6a' : 'transparent',
        color: isActive ? '#030a06' : '#4a8a5a',
      }}
    >
      {label}
    </Link>
  );
};

function App() {
  return (
    <BrowserRouter>
      <div className="min-h-screen" style={{backgroundColor: '#030a06'}}>

  <nav style={{backgroundColor: '#060f09', borderBottom: '1px solid #0d2b14'}}>
    <div className="max-w-6xl mx-auto px-6 py-4 flex items-center justify-between">
      <Link to="/" className="text-xl font-black tracking-tight" style={{color: '#e2f5e8'}}>
        Medi<span style={{color: '#00ff6a'}}>Track</span>
      </Link>
      <div className="flex items-center gap-1">
        <NavLink to="/" label="Dashboard" />
        <NavLink to="/doctors" label="Doctors" />
        <NavLink to="/book" label="Book" />
        <NavLink to="/register" label="Register" />
      </div>
    </div>
  </nav>

        {/* PAGES */}
        <main className="max-w-6xl mx-auto px-6 py-10">
          <Routes>
            <Route path="/" element={<Dashboard />} />
            <Route path="/doctors" element={<Doctors />} />
            <Route path="/book" element={<Book />} />
            <Route path="/register" element={<Register />} />
          </Routes>
        </main>

      </div>
    </BrowserRouter>
  );
}

export default App;