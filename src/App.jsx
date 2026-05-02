import Greeting from './Greeting';
import NavBar from './NavBar';
import Footer from './Footer';
import Button from './Button';
import Card from './Card';
import Banner from './Banner';
import Testimonial from './Testimonial';

function App() {
  // Simplified and robust Unsplash URLs
  const images = {
    banner: "https://images.unsplash.com/photo-1523170335258-f5ed11844a49?auto=format&fit=crop&w=1200&q=80",
    repair: "https://images.unsplash.com/photo-1622434641406-a158123450f9?auto=format&fit=crop&w=600&q=80",
    accessories: "https://images.unsplash.com/photo-1548171915-e7afaca00d07?auto=format&fit=crop&w=600&q=80",
    customer: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=200&q=80"
  };

  return (
    <div style={{ 
      fontFamily: "'Inter', system-ui, sans-serif", 
      backgroundColor: '#0a0a0a', 
      color: '#e0e0e0',
      minHeight: '100vh'
    }}>
      <NavBar />
      
      <div style={{ paddingTop: '80px', maxWidth: '1200px', margin: '0 auto', padding: '40px 20px' }}>
        
        {/* Banner Section - Watch Service Focus */}
        <Banner 
          title="Expert Watch Repairs"
          subtitle="Movement servicing, crystal restoration, and battery replacements. Precision guaranteed."
          backgroundImage={images.banner}
          ctaText="Book a Service"
        />

        {/* Greeting Section */}
        <div style={{ textAlign: 'center', margin: '4rem 0' }}>
          <h2 style={{ fontSize: '2.5rem', marginBottom: '1rem', color: '#d4af37' }}>Welcome to ChronoCraft</h2>
          <p style={{ color: '#aaa', fontSize: '1.2rem' }}>Your trusted partner for luxury timepieces.</p>
        </div>

        {/* Service Cards */}
        <section style={{ margin: '4rem 0' }}>
          <h2 style={{ marginBottom: '3rem', textAlign: 'center', fontSize: '2rem', color: '#fff' }}>Our Core Services</h2>
          <div style={{ display: 'flex', gap: '2.5rem', justifyContent: 'center', flexWrap: 'wrap' }}>
            <Card 
              image={images.repair} 
              title="Movement Servicing" 
              description="Complete overhaul and lubrication of your watch's movement to ensure perfect timekeeping."
            />
            <Card 
              image={images.accessories} 
              title="Premium Straps" 
              description="Elevate your timepiece with our collection of genuine leather, steel, and NATO straps."
            />
          </div>
        </section>

        {/* Call to Action Section */}
        <section style={{ 
          margin: '6rem 0', 
          textAlign: 'center', 
          backgroundColor: '#111', 
          padding: '4rem 2rem', 
          borderRadius: '32px',
          border: '1px solid #d4af37',
          boxShadow: '0 10px 30px rgba(212, 175, 55, 0.1)'
        }}>
          <h2 style={{ fontSize: '2rem', marginBottom: '1.5rem', color: '#fff' }}>Ready to service your timepiece?</h2>
          <div style={{ display: 'flex', gap: '1.5rem', justifyContent: 'center' }}>
            <Button variant="primary" size="large">Schedule Now</Button>
            <Button variant="outline" size="large">View Pricing</Button>
          </div>
        </section>

        {/* Testimonial Section */}
        <section style={{ margin: '4rem 0' }}>
          <h2 style={{ marginBottom: '3rem', textAlign: 'center', fontSize: '2rem', color: '#fff' }}>What Our Clients Say</h2>
          <Testimonial 
            quote="Serviced my vintage automatic watch and it runs perfectly. The attention to detail and care is truly exceptional!"
            name="James Sterling"
            role="Horology Enthusiast"
            photo={images.customer}
          />
        </section>

      </div>

      <Footer />
    </div>
  )
}

export default App
