import '../App.css';
const Navbar =()=>{
    return(
        <div className='navbar'>
            <div className='logo-container'>
            <h2 className='logo'>Q</h2>
            <h3 className='navbar-brand'>Q Line</h3>
            </div>
            <div className="login-details-container">
                <div className='right-text-container'>
                <text>Karen</text>
                <text style={{color:'gray'}}>receptionist</text>
                </div>
              <button className="role-logo" style={{fontWeight:"300"}}>
                
                  KS
                </button>
            </div>
            
        </div>
    )
}
export default Navbar;