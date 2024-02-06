import './NavBar.css'
function NavBar(){
    return (
        <nav className="navbar bg-white-tertiary" >
        <div className="container-fluid">
          <i id="Icon" class="bi bi-facebook" style={{ marginRight: '10px' ,fontSize: '3-px ',  color:'blue'}}></i>
          <form className="d-flex me-auto" role="search">
            <input
              className="form-control me-2"
              type="search "
              placeholder="Search facebook"
              aria-label="Search"
              style={{ width: "300px", marginRight: "10px" }}
            />
            <button className="btn btn-outline-success" type="submit">
              Search
            </button>
            <i id="Icon" class="bi bi-house-door" style={{ marginLeft: "65px", padding: "10px", fontSize: '30px' }}></i>
            <i id="Icon" class="bi bi-person" style={{ marginLeft: "65px", padding: "10px", fontSize: '30px' }}></i>
            <i id="Icon" class="bi bi-shop-window" style={{ marginLeft: "65px", padding: "10px", fontSize: '30px' }}></i>
            <i id="Icon" class="bi bi-person-circle" style={{ marginLeft: "65px", padding: "10px", fontSize: '30px' }}></i>
            <i id="Icon" class="bi bi-controller" style={{ marginLeft: "65px", padding: "10px", fontSize: '30px' }}></i>
          </form>
        </div>
      </nav>
    );
}export default NavBar;