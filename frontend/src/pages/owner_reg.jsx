
import './owner_styles.css';

function OwnerRegistration() {
  const handleSubmit = (event) => {
    event.preventDefault();

    alert('Owner registration form submitted!');
  };

  return (
    <div className="owner-page">

      <div className="owner-form-container">

        <div className="owner-heading">
          <h1>Owner Registration</h1>
          <p>
            Create your account and start listing
            your properties on Nearby To-Let.
          </p>
        </div>

        <form onSubmit={handleSubmit}>

          <div className="form-group">
            <label>Full Name</label>
            <input
              type="text"
              placeholder="Enter your full name"
              required
            />
          </div>

          <div className="form-group">
            <label>Mobile Number</label>
            <input
              type="tel"
              placeholder="Enter your mobile number"
              pattern="[0-9]{10}"
              required
            />
          </div>

          <div className="form-group">
            <label>Email Address</label>
            <input
              type="email"
              placeholder="Enter your email"
              required
            />
          </div>

          <div className="form-group">
            <label>Password</label>
            <input
              type="password"
              placeholder="Create a password"
              minLength="8"
              required
            />
          </div>

          <div className="form-group">
            <label>Confirm Password</label>
            <input
              type="password"
              placeholder="Confirm your password"
              minLength="8"
              required
            />
          </div>

          <button type="submit" className="register-btn">
            Create Account
          </button>

        </form>

        <p className="login-text">
          Already have an account? <a href="/login">Login</a>
        </p>

      </div>

    </div>
  );
}

export default OwnerRegistration;
