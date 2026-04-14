import './App.css';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Intro from './components/Intro';
import SpotlightSeries from './components/SpotlightSeries';
import TopSeries from './components/TopSeries';
import UserRatings from './components/UserRatings';
import Footer from './components/Footer';

export default function App() {
  return (
    <div className="animix-root">
      <Navbar />
      <Hero />
      <Intro />
      <SpotlightSeries />
      <TopSeries />
      <UserRatings />
      <Footer />
    </div>
  );
}
