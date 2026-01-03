
import React from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { Navbar } from "./components/Navbar";
import { Main } from "./components/Main";
import { Footer } from "./components/Footer";
import {AuthPage} from "./components/AuthPage"
import { About } from "./components/About";
import {Services} from "./components/Services";

function App() {
  return (
    
    <div className="App">
     
<>
    <BrowserRouter> 
      <Routes>
        <Route path="/ContactMe" element={<><Navbar />< AuthPage/><Footer/> </>}/>
        <Route path='/' element={<><Navbar /> <Main/> <About/><Services/><Footer/>  </>} />
        <Route path="/About" element={<> <Navbar />  <About/><Footer/>  </>}/>
        <Route path="/Skills" element={<> <Navbar />  <Services/><Footer/>  </>}/>
      </Routes>
      </BrowserRouter>
   </>
    </div>
  )
}

export default App;
