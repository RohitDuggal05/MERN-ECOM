import 'bootstrap/dist/css/bootstrap.min.css';
import './about.css';
import NavbarComponent from './navbar';

const AboutUs = () => {
  return (
    <>
    <div className="about-section d-flex align-items-center justify-content-center text-center text-white">
      <div className="container">
        <h1 className="display-4 fw-bold mb-3">About Gaba Beauty Palace</h1>
        <p className="lead mb-4">
          At Gaba Beauty Palace, we believe beauty is an experience — not just a product.  
          Our mission is to empower every individual to feel confident, radiant, and luxurious.  
          From premium cosmetics to personalized care, we bring elegance to your everyday glow.
        </p>
        <button className="btn btn-light btn-lg">Discover More</button>
      </div>
    </div>
    </>
  );
};

export default AboutUs;