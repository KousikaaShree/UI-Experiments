import React from 'react';
import { Routes, Route } from 'react-router-dom';
import Header from './components/Header';
import Footer from './components/Footer';
import Home from './pages/Home';
import Profile from './pages/Profile';
import Counter from './pages/Counter';
import Login from './pages/Login';
import Calculator from './pages/Calculator';
import AddItem from './pages/AddItem';
import Products from './pages/Products';
import Contact from './pages/Contact';
import Weather from './pages/Weather';
import Crud from './pages/Crud';

function App() {
  return (
    <div className="app" style={styles.app}>
      {/* Header */}
      <Header />

      {/* Main Content */}
      <main className="main" style={styles.main}>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/profile" element={<Profile />} />
          <Route path="/login" element={<Login />} />
          <Route path="/calculator" element={<Calculator />} />
          <Route path="/counter" element={<Counter />} />
          <Route path="/add-item" element={<AddItem />} />
          <Route path="/products" element={<Products />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/weather" element={<Weather />} />
          <Route path="/crud" element={<Crud />} />
          {/* ✅ Add future experiments here */}
        </Routes>
      </main>

      {/* Footer */}
      <Footer />
    </div>
  );
}

const styles = {
  app: {
    display: 'flex',
    flexDirection: 'column',
    minHeight: '100vh',
  },
  main: {
    flex: 1,
    padding: '20px',
    backgroundColor: '#f8f9fa',
  },
};

export default App;
