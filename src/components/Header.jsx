import { Link } from "react-router-dom";

export default function Header() {
return (
    <header className="header">
    <nav className="nav">
        <Link to="/">Home</Link>
        <Link to="/Create">Create</Link>
        <Link to="/MyPlants">My Plants</Link>
        <Link to="/About">About</Link>
        
    </nav>
    </header>
)
}