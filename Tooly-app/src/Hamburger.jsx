/*import { useState } from "react";
function Hamburger() {
    //create a state to know if the menu is open or closed
    const [isOpen, setOpen] = useState(false);

    //small function to toggle the state
    const toggleMenu = () => {
        setOpen(!isOpen)
    };

    return (
        <>
            <button className={`hamburger ${isOpen ? 'open' : ''}`}
            onClick={toggleMenu}
            aria-label="Toggle navigation">
            <span className="bar"></span>
            <span className="bar"></span>    
            <span className="bar"></span>    
            </button>
            <ul className={`navlinks ${isOpen ? 'active' : ''}`}>
                <li><a href="#">Home</a></li>
                <li><a href="#">About</a></li>
                <li><a href="#">Contact</a></li>
                </ul>
        </>
    )
}
export default Hamburger;*/