import { Link } from "react-router-dom";

export const Navbar = () => {
    return ( 
        <div className="navbar">
            <div>
                <h2 className="waec-text"><Link to="/" >Waec</Link></h2>
            </div>
            <div>
                <Link to="/login" >Login</Link>
                <Link to="/register" >Register</Link>
            </div>
        </div>
     );
}