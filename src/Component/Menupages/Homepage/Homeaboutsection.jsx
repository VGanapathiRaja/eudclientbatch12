import React from 'react'
import Btn1 from '../../Button/Btn1'
import Aboutimg from '../../../Assets/about.jpg'
export default function Homeaboutsection() {
    return (
        <section className='homeabout'>
            <div className="aboutcontent">
                <h1>Instructional Tool Recommendations</h1>
                <p>Lorem ipsum dolor, sit amet consectetur adipisicing elit. Consequuntur voluptatem cum sed, nisi quisquam amet quae, dicta iusto provident dolorem ipsa. Dolore itaque debitis libero magni nobis, delectus ex perspiciatis.</p>
                <ul>
                    <li><span></span>Choosing Your Path: No-Code vs. Code</li>
                    <li><span></span>A Note on Tools & Technology</li>
                    <li><span></span>Your Toolbox: No-Code to Full-Code</li>
                    <li><span></span>Picking the Right Tools for the Job</li>
                </ul>
                <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Tempore unde adipisci incidunt. Sapiente, officia iure pariatur iusto necessitatibus quas non facere, nam cumque corrupti eligendi qui.</p>
                <Btn1 btnName={"Read More..."} />
            </div>

            <div className="aboutimg">
                <img src={Aboutimg} alt="about img" />
            </div>
        </section>
    )
}
