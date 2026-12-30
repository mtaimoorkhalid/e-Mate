import { useState } from 'react'
import Header from '../components/Header'
import Footer from '../components/Footer'
import UserHeader from '../components/UserHeader'

function getUser() {
    return localStorage.getItem('token')
}

const HeaderFooterRoute = (props) => {
    const [user] = useState(getUser())

    return (
        <>
            {user ? <>
                <UserHeader></UserHeader>
                {props.children}
                <Footer></Footer>
            </> : <>
                <Header></Header>
                {props.children}
                <Footer></Footer>

            </>}


        </>
    )
}

export default HeaderFooterRoute