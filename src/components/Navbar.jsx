import React from "react";
import {
    Link
} from "react-router-dom";
import "./app.css"

export function Navbar() {
    return (
        <>


            <header>
                <nav>
                    <div class="left">Ashish portfolio</div>
                    <div class="right">
                        <ul>
                            <Link to='/' ><li><a href="/">Home</a></li></Link>
                            <Link to='/Skills' > <li><a href="/">Skills</a></li></Link>

                            <Link to='/About' ><li><a href="/">About</a></li></Link>
                            <Link to='/ContactMe' > <li><a href="/">Contact Me</a></li></Link>


                        </ul>
                    </div>
                </nav>
            </header>



        </>
    )
}