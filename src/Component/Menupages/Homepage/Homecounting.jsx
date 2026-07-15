import React from 'react'

export default function Homecounting() {
    const countValues = [
        {
            counts: 1,
            countValue: 1232,
            countName: "Students"
        },
        {
            counts: 2,
            countValue: 64,
            countName: "Courses"
        },
        {
            counts: 3,
            countValue: 42,
            countName: "Events"
        },
        {
            counts: 4,
            countValue: 24,
            countName: "Trainers"
        },

    ]
    return (
        <section className='homecounting'>
            <div className="countingauto">
                {
                    countValues.map((countssss) =>
                        <div className="countingbox" key={countssss.counts}>
                            <h2>{countssss.countValue}</h2>
                            <p>{countssss.countName}</p>
                        </div>
                    )
                }
                {/* <div className="countingbox">
                    <h2>1232</h2>
                    <p>Students</p>
                </div>
                <div className="countingbox">
                    <h2>1232</h2>
                    <p>Students</p>
                </div>
                <div className="countingbox">
                    <h2>1232</h2>
                    <p>Students</p>
                </div> */}
            </div>
        </section>
    )
}
