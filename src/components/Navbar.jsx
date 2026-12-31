import {useState} from 'react';


import './Navbar.css'
import { HashRouter, Routes, Route, NavLink, Link} from 'react-router';
import Home from '../pages/Home'
import Projects from '../pages/Projects';
import Experience from '../pages/Experience';
import Interests from '../pages/Interests';
import "../assets/home.png"

//NavLink Style


const Navbar = () =>{
    return (
<HashRouter>
    <nav className = "navbar">
        <div className = "navbar-left">
            <NavLink to = "/" > 
            Evelyn Wang 
            </NavLink> 
        </div>

        <div className = "navbar-right">
        
            <ul className = "nav-links">
                <li>
                    <NavLink to= "/Projects">
                    Projects
                    </NavLink>
                </li>

                <li>
                    <NavLink to = "/Experience">
                    Experience
                    </NavLink>
                </li>

                <li>
                    <NavLink to = "/Interests" >
                    Interests
                    </NavLink>
                </li>

                <li>
                    <a
                        href={`${import.meta.env.BASE_URL}cv.pdf`}
                        target="_blank"
                        rel="noreferrer"
                    >
                        CV
                    </a>
                </li>

            </ul>
        </div>
    </nav>

    <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/Projects" element = {<Projects/>}/>
        <Route path="/Experience" element = {<Experience/>}/>
        <Route path="/Interests" element = {<Interests/>}/>
    </Routes>
</HashRouter>      
    )
}

export default Navbar;