import 'bootstrap/dist/css/bootstrap.min.css';
import './home.css';

function Home() {
  return (
    <div className="welcome-page d-flex align-items-center justify-content-center text-center text-white">
      <div>
        <h1 className="display-3 fw-bold">Gaba Beauty Palace</h1>
        <p className="lead">Where elegance meets radiance 💫</p>
        <button className="btn btn-light btn-lg mt-4">Explore Beauty</button>
        <h3>Just Click the button and buy the products</h3>
      </div>
    </div>
  );
}

export default Home;