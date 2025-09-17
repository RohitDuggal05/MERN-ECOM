import 'bootstrap/dist/css/bootstrap.min.css';
import './contact.css';

const ContactUs = () => {
  return (
    <>
    <div className="contact-section d-flex align-items-center justify-content-center text-white">
      <div className="container text-center">
        <h1 className="display-4 fw-bold mb-4">Get in Touch</h1>
        <p className="lead mb-5">
          We'd love to hear from you! Whether it's a product query or a beauty consultation,  
          Gaba Beauty Palace is here to help you shine.
        </p>
        <form className="row g-3 justify-content-center">
          <div className="col-md-6">
            <input type="text" className="form-control" placeholder="Your Name" required />
          </div>
          <div className="col-md-6">
            <input type="email" className="form-control" placeholder="Your Email" required />
          </div>
          <div className="col-12">
            <textarea className="form-control" rows="4" placeholder="Your Message" required></textarea>
          </div>
          <div className="col-12">
            <button type="submit" className="btn btn-light btn-lg">Send Message</button>
          </div>
        </form>
      </div>
    </div>
    </>
  );
};

export default ContactUs;