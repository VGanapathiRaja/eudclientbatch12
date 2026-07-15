import React from 'react'
import Btn1 from '../../Button/Btn1'
import { useState } from 'react'
export default function Homecontact() {
    const [gdata, setGdata] = useState({ cName: "", cEmail: "", cMobile: "", cMessages: "" });
    // const [err, setErr] = useState();
    const [err, setErr] = useState({});

    function formChange(userdata) {
        setGdata({ ...gdata, [userdata.target.name]: userdata.target.value })
        setErr({})
    }

    const formValidate = () => {
        let sampleErr = {};

        if (!gdata.cName) {
            sampleErr.cName = "Please fill Name  data"
        }
        else if (!gdata.cName.trim()) {
            sampleErr.cName = "Please fill correct Name  data"
        }

        if (!gdata.cEmail) {
            sampleErr.cEmail = "Please fill email  data"
        }
        else if (!gdata.cEmail.trim()) {
            sampleErr.cEmail = "Please fill correct Email  data"
        }

        let mobilepattern = /[789][0-9]{9}/
        if (!gdata.cMobile) {
            sampleErr.cMobile = "Please fill mobile  data"
        }
        else if (!mobilepattern.test(gdata.cMobile)) {
            sampleErr.cMobile = "Please fill correct mobile  data"
        }

        if (!gdata.cMessages) {
            sampleErr.cMessages = "Please fill Comments  data"
        }

        setErr(sampleErr);

        return Object.keys(sampleErr).length === 0;
    }

    const formSubmit = (userdata) => {
        userdata.preventDefault();

        // if (!gdata.cName || !gdata.cMobile || !gdata.cEmail || !gdata.cMessages) {
        //     // alert("Please enter your data");
        //     setErr("Please enter your data");
        // }
        // else {
        //     alert("Form submitted successfully...!!");
        //     console.log(gdata);
        //     setGdata({ cName: "", cEmail: "", cMobile: "", cMessages: "" });
        // }
        if (formValidate()) {
            alert("Form submitted successfully...!!");
            console.log(gdata);
            setGdata({ cName: "", cEmail: "", cMobile: "", cMessages: "" });
        }
    }
    return (
        <section className='homecontact'>
            <div className="contactleft">
                <div className="contactinfo">
                    <div className="infobox">
                        <i class="bi bi-geo-alt"></i>
                    </div>
                    <div className="infos">
                        <h3>Address</h3>
                        <p>A108 Adam Street, Chennai 600008</p>
                    </div>
                </div>
                <div className="contactinfo">
                    <div className="infobox">
                        <i class="bi bi-geo-alt"></i>
                    </div>
                    <div className="infos">
                        <h3>Gmail</h3>
                        <p>A108 Adam Street, Chennai 600008</p>
                    </div>
                </div>
                <div className="contactinfo">
                    <div className="infobox">
                        <i class="bi bi-geo-alt"></i>
                    </div>
                    <div className="infos">
                        <h3>Mobile</h3>
                        <p>A108 Adam Street, Chennai 600008</p>
                    </div>
                </div>
                <div className="contactinfo">
                    <div className="infobox">
                        <i class="bi bi-geo-alt"></i>
                    </div>
                    <div className="infos">
                        <h3>WebSite</h3>
                        <p>A108 Adam Street, Chennai 600008</p>
                    </div>
                </div>
            </div>

            <div className="contactright">
                <form onSubmit={formSubmit}>
                    <h2>Get in touch....!</h2>
                    <div className="feilds">
                        <input type="text" name='cName' placeholder='Enter your Name' onChange={formChange} value={gdata.cName} />
                        {err.cName && <p>{err.cName}</p>}
                    </div>
                    <div className="feilds">
                        <input type="email" name='cEmail' placeholder='Enter your Email' onChange={formChange} value={gdata.cEmail} />
                        {err.cEmail && <p>{err.cEmail}</p>}
                    </div>
                    <div className="feilds">
                        <input type="tel" name='cMobile' placeholder='Enter your Mobile' onChange={formChange} value={gdata.cMobile} />
                        {err.cMobile && <p>{err.cMobile}</p>}
                    </div>
                    <div className="feilds">
                        <textarea name="cMessages" placeholder='Enter Your Comments' onChange={formChange} value={gdata.cMessages}></textarea>
                        {err.cMessages && <p>{err.cMessages}</p>}
                    </div>
                    <div className="feilds">
                        <Btn1 btnName={"Send Message"} />
                    </div>
                </form>
            </div>

        </section>
    )
}
