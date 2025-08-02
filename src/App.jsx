
import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom';
import Home from './Home';
import Services from './Services';
import ContactForm from './ContactForm';
import './App.css';


function App() {
  const services = [
    { name: 'Movie Recommendations', desc: 'Get personalized movie suggestions.' },
    { name: 'Showtimes', desc: 'Find showtimes for your favorite movies.' },
    { name: 'Reviews', desc: 'Read and write movie reviews.' },
    { name: 'Booking', desc: 'Book tickets for upcoming movies.' },
  ];

  return (
    <Router>
         <nav className="w-full flex items-center justify-between px-6 py-3 bg-black border-b border-purple-900 fixed top-0 left-0 z-50">
           <div className="text-white text-2xl font-extrabold tracking-tight">BANDRUFLIX</div>
           <div className="flex space-x-32">
             <Link to="/" className="text-white font-semibold transition">Home</Link>
             <Link to="/services" className="text-white font-semibold transition">Services</Link>
             <Link to="/contact" className="text-white font-semibold transition">Contact</Link>
           </div>
         </nav>
      <div className="max-w-2xl mx-auto py-6 px-2 pt-24 bg-black min-h-screen">
        <Routes>
          <Route path="/" element={<Home title="Welcome to BANDRUFLIX" description="Discover movies, book tickets, and more!" />} />
          <Route path="/services" element={<Services services={services} />} />
          <Route path="/contact" element={<ContactForm />} />
        </Routes>
      </div>
    </Router>
  );
}

export default App
