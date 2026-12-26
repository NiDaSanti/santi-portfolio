import Header from '../components/Header';
import Hero from '../components/Hero';
import Projects from '../components/Projects';
import About from '../components/About';
import Experience from '../components/Experience';
import Contact from '../components/Contact';
import Footer from '../components/Footer';
import ScrollToTop from '../components/ScrollToTop';

const Dashboard = () => (
  <>
    <Header />
    <main>
      <Hero />
      <Projects />
      <About />
      <Experience />
      <Contact />
    </main>
    <Footer />
    <ScrollToTop />
  </>
);

export default Dashboard;
