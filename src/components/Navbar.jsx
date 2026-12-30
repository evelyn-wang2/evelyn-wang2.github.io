import {useState} from 'react';


import './Navbar.css'
import { HashRouter, Routes, Route, NavLink, Link} from 'react-router';
import Home from '../pages/Home'
import Projects from '../pages/Projects';
import Experience from '../pages/Experience';
import CV from '../pages/CV'
import Interests from '../pages/Interests';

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
                    <NavLink to = "/CV">
                    CV
                    </NavLink>
                </li>

                <li>
                    <NavLink to = "/Interests" >
                    Interests
                    </NavLink>
                </li>
            </ul>
        </div>
    </nav>

    <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/Projects" element = {<Projects/>}/>
        <Route path="/Experience" element = {<Experience/>}/>
        <Route path = "/CV" element = {<CV/>}/>
        <Route path="/Interests" element = {<Interests/>}/>
    </Routes>
</HashRouter>      
    )
}

export default Navbar;