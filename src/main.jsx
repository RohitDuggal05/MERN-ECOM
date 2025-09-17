import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import 'bootstrap/dist/css/bootstrap.min.css';
import { BrowserRouter } from 'react-router';
import Productpage from './components/productspage.jsx';
import Home from './components/home.jsx';
import AboutUs from './components/about.jsx';
import ContactUs from './components/contact.jsx';
import Final from './routes/router.jsx';
import { Provider } from 'react-redux';
import Store from './redux/index.js';

createRoot(document.getElementById('root')).render(
  <>
    <Provider store={Store}>
      <BrowserRouter>
        <Final />
      </BrowserRouter>
    </Provider>
  </>
)
