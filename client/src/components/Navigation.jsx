import React from 'react'
import '../App.css'
import '../css/Navigation.css'

const Navigation = () => {
    return (
        <nav>
            <ul>
                <li><h1>Champion Corner</h1></li>
            </ul>

            <ul>
                <li><a href='/' role='button' className='nav-button'>Customize</a></li>
                <li><a href='/customcars' role='button' className='nav-button'>View Cars</a></li>
            </ul>
            
        </nav>
    )
}

export default Navigation