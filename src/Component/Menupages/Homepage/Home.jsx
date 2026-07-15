import React from 'react'
import Herosection from './Herosection'
import Homeaboutsection from './Homeaboutsection'
import Homecourse from './Homecourse'
import Homementors from './Homementors'
import Homeproducts from './Homeproducts'
import Homecontact from './Homecontact'
import Homecounting from './Homecounting'

export default function Home() {
    return (
        <div>
            <Herosection />
            <Homeaboutsection />
            <Homecounting />
            <Homecontact />
            <Homecourse />
            <Homementors />
            <Homeproducts />

        </div>
    )
}
