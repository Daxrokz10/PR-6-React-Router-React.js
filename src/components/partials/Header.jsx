import React from 'react'
import { Link } from 'react-router-dom'

function Header() {
  return (
    <>
      {/* ***** Preloader Start ***** */}
      < div id="js-preloader" className="js-preloader" >
        <div className="preloader-inner">
          <span className="dot" />
          <div className="dots">
            <span />
            <span />
            <span />
          </div>
        </div>
      </div >
      {/* ***** Preloader End ***** */}
      < header className="header-area header-sticky" >
        <div className="container">
          <div className="row">
            <div className="col-12">
              <nav className="main-nav">
                {/* ***** Logo Start ***** */}
                <Link to="/" className="logo">
                  <img src="assets/images/logo.png" alt />
                </Link>
                {/* ***** Logo End ***** */}
                {/* ***** Search End ***** */}
                <div className="search-input">
                  <form id="search" action="#">
                    <input type="text" placeholder="Type Something" id="searchText" name="searchKeyword" onkeypress="handle" />
                    <i className="fa fa-search" />
                  </form>
                </div>
                {/* ***** Search End ***** */}
                {/* ***** Menu Start ***** */}
                <ul className="nav">
                  <li><Link to="/" className="active">Home</Link></li>
                  <li><Link to="/browse">Browse</Link></li>
                  <li><Link to="/details">Details</Link></li>
                  <li><Link to="/streams">Streams</Link></li>
                  <li><Link to="/profile">Profile <img src="assets/images/profile-header.jpg" alt /></Link></li>
                </ul>
                <Link className="menu-trigger">
                  <span>Menu</span>
                </Link>
                {/* ***** Menu End ***** */}
              </nav>
            </div>
          </div>
        </div>
      </header >
    </>
  )
}

export default Header
