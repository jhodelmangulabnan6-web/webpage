export default function Navbar() {
  return (
    <nav className="navbar">
      <div className="navbar-logo">
        <span className="navbar-logo-text">[ANIMIX HUB]</span>
      </div>
      <div className="navbar-links">
        <a href="#" className="navbar-link active">Home Page</a>
        <a href="#" className="navbar-link">New Releases</a>
        <a href="#" className="navbar-link">My List</a>
        <a href="#" className="navbar-link">About us</a>
      </div>
      <div className="navbar-actions">
        <div className="search-box">
          <span className="search-text">Search</span>
        </div>
        <button className="signup-btn">Sign up</button>
      </div>
    </nav>
  );
}
