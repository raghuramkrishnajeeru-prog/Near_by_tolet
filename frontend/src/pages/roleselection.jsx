import './role_selection.css';

function RoleSelection() {
  return (
    <div className="role-page">
      <h1>Welcome to Nearby To-Let</h1>
      <p>Choose how you want to use our platform.</p>

      <div className="role-container">

        <div className="role-card">
          <h2>I'm a House Owner</h2>
          <p>List your property and connect with tenants.</p>
          <button className="role-btn">
            Continue as Owner
          </button>
        </div>

        <div className="role-card">
          <h2>I'm a Tenant</h2>
          <p>Find nearby houses and contact owners.</p>
          <button className="role-btn">
            Continue as Tenant
          </button>
        </div>

      </div>
    </div>
  );
}

export default RoleSelection;