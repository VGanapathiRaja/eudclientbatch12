import React, { Component } from 'react'
import Header from './Component/Header/Header'
import Footer from './Component/Footer/Footer'
import Home from './Component/Menupages/Homepage/Home'
import About from './Component/Menupages/Aboutpage/About'
import Course from './Component/Menupages/Coursepage/Course'
import Contact from './Component/Menupages/Contactpage/Contact'
import { Routes, Route } from 'react-router-dom'
export default class App extends Component {
    render() {
        return (
            <>
                <Header />
                <Routes>
                    <Route path="/" element={<Home />} />
                    <Route path="/about" element={<About />} />
                    <Route path="/course" element={<Course />} />
                    <Route path="/contact" element={<Contact />} />
                </Routes>
                <Footer />
            </>
        )
    }
}
