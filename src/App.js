import './App.css';
import Navbar from './components/Navbar';
import Textform from './components/Textform';
import About from './components/about';
import Allert from './components/Allert';
import React, { useState } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';

function App() {
  const [mode, setMode] = useState('light');
  const [alert, setAlert] = useState(null);

  const showAlert = (message, type) => {
    setAlert({ msg: message, type: type });
    setTimeout(() => setAlert(null), 1500);
  };

  const toggleMode = () => {
    if (mode === 'light') {
      setMode('dark');
      document.body.style.background = '#042743';
      showAlert("Dark mode has been enabled", "success");
      document.title = 'Textuiles - Dark Mode';
    } else {
      setMode('light');
      document.body.style.background = 'white';
      showAlert("Light mode has been enabled", "success");
      document.title = 'Textuiles - Light Mode';
    }
  };

  return (
    <Router>
      <Navbar title="Textuiles" aboutText="About Us" mode={mode} toggleMode={toggleMode} />
      <Allert alert={alert} />
      <div className="container my-3">
        <Routes>
          <Route
            path="/"
            element={<Textform showAlert={showAlert} Heading="Enter the text to analyse" mode={mode} />}
          />
          <Route path="/about" element={<About />} />
        </Routes>
      </div>
    </Router>
  );
}

export default App;
