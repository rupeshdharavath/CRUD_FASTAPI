import { BrowserRouter as Router } from 'react-router-dom';
import { Routes, Route } from 'react-router-dom';

import Home from './pages/Home.jsx';
import Contact from './pages/Contact.jsx';

import './index.css';

export default function App() {

  return (
    <>
      <Router>

        <Routes>

          <Route path='/' element={<Home />} />

          <Route path='/contact' element={<Contact />} />

        </Routes>

      </Router>
    </>
  )
}