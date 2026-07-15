import React from 'react'
import './Header.css';
import Logo from '../../Assets/logo.jpg'
import Btn1 from '../Button/Btn1';
import { Link } from 'react-router-dom';
export default function Header() {
    return (

        <header className='navbar'>
            <div className="logo">
                <img src={Logo} alt="logo img" />
                <div className="mobileicon">
                    <i class="bi bi-list"></i>
                </div>
            </div>
            <div className="menus">
                <ul>
                    <li><Link to={"/"}>Home</Link></li>
                    <li><Link to={"/about"}>About</Link></li>
                    <li><Link to={"/course"}>Course</Link></li>
                    <li><Link to={"/contact"}>Contact</Link></li>
                </ul>
            </div>
            <Btn1 btnName={"Get start"} />
        </header>
    )
}
