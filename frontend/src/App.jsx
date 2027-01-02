
import './App.css';

import { Routes, Route, useNavigate } from 'react-router-dom';

import RoleSelection from './pages/roleselection';
import OwnerRegistration from './pages/ownerregistration';
import TenantRegistration from './pages/tenantregistration';

function App() {
  const navigate = useNavigate();

  return (
    <Routes>

      {/* Homepage */}
      <Route
        path="/"
        element={
          <div className="app">

            {/* Navigation Bar */}
            <nav className="navbar">
              <div className="logo">
                Nearby<span>To-Let</span>
              </div>

              <div className="nav-links">
                <a href="#home">Home</a>
                <a href="#about">About</a>
                <a href="#contact">Contact</a>
              </div>

              <div className="nav-buttons">
                <button className="login-btn">Login</button>
                <button className="signup-btn">Sign Up</button>
              </div>
            </nav>

            {/* Hero Section */}
            <main id="home" className="hero">
              <div className="hero-content">
                <p className="tagline">YOUR NEXT HOME IS CLOSER</p>

                <h1>
                  Find Your Perfect
                  <span> Home Nearby.</span>
                </h1>

                <p className="description">
                  Discover nearby rental houses that match your budget,
                  lifestyle and preferences. Connect directly with owners.
                </p>

                <div className="hero-buttons">
                  <button
                    className="primary-btn"
                    onClick={() => navigate('/roles')}
                  >
                    Find a House
                  </button>

                  <button
                    className="secondary-btn"
                    onClick={() => navigate('/roles')}
                  >
                    List Your Property
                  </button>
                </div>

                <div className="features">
                  <div>
                    <h3>Location Based</h3>
                    <p>Find houses nearby</p>
                  </div>

                  <div>
                    <h3>Direct Contact</h3>
                    <p>Talk to owners</p>
                  </div>

                  <div>
                    <h3>Verified Users</h3>
                    <p>Phone verification</p>
                  </div>
                </div>
              </div>

              <div className="hero-image">
                <img
                  src="https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=1000"
                  alt="Beautiful rental house"
                />
              </div>
            </main>

            {/* About Section */}
            <section id="about" className="about">
              <h2>Finding a home should be simple.</h2>
              <p>
                Nearby To-Let helps house seekers discover rental
                properties and helps owners connect with suitable tenants.
              </p>
            </section>

            {/* Footer */}
            <footer id="contact">
              <h2>Nearby To-Let</h2>
              <p>Find your next home, closer to you.</p>
              <p>© 2027 Nearby To-Let. All rights reserved.</p>
            </footer>

          </div>
        }
      />

      {/* Role Selection Page */}
      <Route path="/roles" element={<RoleSelection />} />

      {/* Owner Registration Page */}
      <Route
        path="/owner-registration"
        element={<OwnerRegistration />}
      />

      {/* Tenant Registration Page */}
      <Route
        path="/tenant-registration"
        element={<TenantRegistration />}
      />

    </Routes>
  );
}

export default App;


