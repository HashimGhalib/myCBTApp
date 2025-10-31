import { Link } from "react-router-dom";

export const NotFound = () => {
    return (
        <div className="not-found">
            <h2>404, Not Found</h2>
            <p>This page cannot be found</p>
            <Link to="/" >Go back  to Home Page</Link>
        </div>
    )
}