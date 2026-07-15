import React from 'react'
import './Home.css';
import Btn1 from '../../Button/Btn1';
export default function Herosection() {
    return (
        <section className='hero'>
            <div className="herocontent">
                <h1>Learning Today, hii team
                    Leading Tomorrow</h1>
                <p>
                    We are team of talented designers making websites with Bootstrap</p>

                <Btn1 btnName={"Get start More..."} />
            </div>
        </section>
    )
}
