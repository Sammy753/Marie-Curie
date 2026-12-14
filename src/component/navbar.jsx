import { NavLink, Link } from "react-router-dom";
import { useState } from "react";   // <-- ADD THIS
import "./navbar.css";




function Navbar() {

  const [moreClick, setMoreClick] = useState(false);


  function Event(){
    if(moreClick === false){
      setMoreClick(true)
    }else{
      setMoreClick(false)
    }

  }

  return (
    <>
      <div className='navbar'>
        <Link to={"/"}>
          <img src="/media/logo.png" className='Logo' alt="logo" />
          {/* <p>M-CURIE</p> */}
        </Link>
        <div className="navLinks">
          <NavLink to={"/"} className={'D_768px'}>Home</NavLink>
          <NavLink to={"/biography"} className={'D_768px'}>Biography</NavLink>
          <NavLink to={"/research"} className={'D_1024px'}>Research</NavLink>
          <NavLink to={"/award"} className={'D_1024px'}>Award & honors</NavLink>
        </div>
        <button className='moreNav' onClick={Event}><span className="D_480px">More</span>...</button>
        <div className={moreClick? "MoreButton" : "hidden"} onClick={Event}>
          <div className="moreButtonLinks">
            <NavLink to={"/"} className={'D_768px'}>Home</NavLink>
            <NavLink to={"/biography"} className={'D_768px'}>Biography</NavLink>
            <NavLink to={"/research"} className={'D_1024px'}>Research</NavLink>
            <NavLink to={"/award"} className={'D_1024px'}>Award & honors</NavLink>
            <NavLink to={"/education"} onClick={Event}>Education & Career</NavLink>
            <NavLink to={"/selectwork"} onClick={Event}>Selected Works/Books</NavLink>
            <NavLink to={"/gallery"} onClick={Event}>Gallery</NavLink>
            <NavLink to={"/references"} onClick={Event}>References</NavLink>
          </div>
        </div>
      </div>
    </>
  )
}

export default Navbar;