import { useEffect, useState } from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import Services from './components/Services';
import About from './components/About';
import Gallery from './components/Gallery';
import Booking from './components/Booking';
import CTA from './components/CTA';
import Footer from './components/Footer';

export default function App() {
  const [service, setService] = useState('');
  useEffect(() => {
    const io = new IntersectionObserver((es) => es.forEach((e) => {
      if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); }
    }), { threshold: 0.12 });
    document.querySelectorAll('.reveal').forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);
  const pick = (id) => { setService(id); document.getElementById('agendamento')?.scrollIntoView({ behavior: 'smooth' }); };
  return (<><Header /><main><Hero /><Services onPick={pick} /><About /><Gallery /><Booking service={service} /><CTA /></main><Footer /></>);
}
