import React from 'react'

const Details = () => {
    return (
        <>
            <div>
                {/* ***** Preloader Start ***** */}
                <div id="js-preloader" className="js-preloader">
                    <div className="preloader-inner">
                        <span className="dot" />
                        <div className="dots">
                            <span />
                            <span />
                            <span />
                        </div>
                    </div>
                </div>
                {/* ***** Preloader End ***** */}
                {/* ***** Header Area Start ***** */}
                <header className="header-area header-sticky">
                    <div className="container">
                        <div className="row">
                            <div className="col-12">
                                <nav className="main-nav">
                                    {/* ***** Logo Start ***** */}
                                    <a href="index.html" className="logo">
                                        <img src="assets/images/logo.png" alt />
                                    </a>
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
                                        <li><a href="index.html">Home</a></li>
                                        <li><a href="browse.html">Browse</a></li>
                                        <li><a href="details.html" className="active">Details</a></li>
                                        <li><a href="streams.html">Streams</a></li>
                                        <li><a href="profile.html">Profile <img src="assets/images/profile-header.jpg" alt /></a></li>
                                    </ul>
                                    <a className="menu-trigger">
                                        <span>Menu</span>
                                    </a>
                                    {/* ***** Menu End ***** */}
                                </nav>
                            </div>
                        </div>
                    </div>
                </header>
                {/* ***** Header Area End ***** */}
                <div className="container">
                    <div className="row">
                        <div className="col-lg-12">
                            <div className="page-content">
                                {/* ***** Featured Start ***** */}
                                <div className="row">
                                    <div className="col-lg-12">
                                        <div className="feature-banner header-text">
                                            <div className="row">
                                                <div className="col-lg-4">
                                                    <img src="assets/images/feature-left.jpg" alt style={{ borderRadius: 23 }} />
                                                </div>
                                                <div className="col-lg-8">
                                                    <div className="thumb">
                                                        <img src="assets/images/feature-right.jpg" alt style={{ borderRadius: 23 }} />
                                                        <a href="https://www.youtube.com/watch?v=r1b03uKWk_M" target="_blank"><i className="fa fa-play" /></a>
                                                    </div>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                                {/* ***** Featured End ***** */}
                                {/* ***** Details Start ***** */}
                                <div className="game-details">
                                    <div className="row">
                                        <div className="col-lg-12">
                                            <h2>Fortnite Details</h2>
                                        </div>
                                        <div className="col-lg-12">
                                            <div className="content">
                                                <div className="row">
                                                    <div className="col-lg-6">
                                                        <div className="left-info">
                                                            <div className="left">
                                                                <h4>Fortnite</h4>
                                                                <span>Sandbox</span>
                                                            </div>
                                                            <ul>
                                                                <li><i className="fa fa-star" /> 4.8</li>
                                                                <li><i className="fa fa-download" /> 2.3M</li>
                                                            </ul>
                                                        </div>
                                                    </div>
                                                    <div className="col-lg-6">
                                                        <div className="right-info">
                                                            <ul>
                                                                <li><i className="fa fa-star" /> 4.8</li>
                                                                <li><i className="fa fa-download" /> 2.3M</li>
                                                                <li><i className="fa fa-server" /> 36GB</li>
                                                                <li><i className="fa fa-gamepad" /> Action</li>
                                                            </ul>
                                                        </div>
                                                    </div>
                                                    <div className="col-lg-4">
                                                        <img src="assets/images/details-01.jpg" alt style={{ borderRadius: 23, marginBottom: 30 }} />
                                                    </div>
                                                    <div className="col-lg-4">
                                                        <img src="assets/images/details-02.jpg" alt style={{ borderRadius: 23, marginBottom: 30 }} />
                                                    </div>
                                                    <div className="col-lg-4">
                                                        <img src="assets/images/details-03.jpg" alt style={{ borderRadius: 23, marginBottom: 30 }} />
                                                    </div>
                                                    <div className="col-lg-12">
                                                        <p>Cyborg Gaming is free HTML CSS website template provided by TemplateMo. This is Bootstrap v5.2.0 layout. You can make a <a href="https://paypal.me/templatemo" target="_blank">small contribution via PayPal</a> to info [at] templatemo.com and thank you for supporting. If you want to get the PSD source files, please contact us. Lorem ipsum dolor sit consectetur es dispic dipiscingei elit, sed doers eiusmod lisum hored tempor.</p>
                                                    </div>
                                                    <div className="col-lg-12">
                                                        <div className="main-border-button">
                                                            <a href="#">Download Fortnite Now!</a>
                                                        </div>
                                                    </div>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                                {/* ***** Details End ***** */}
                                {/* ***** Other Start ***** */}
                                <div className="other-games">
                                    <div className="row">
                                        <div className="col-lg-12">
                                            <div className="heading-section">
                                                <h4><em>Other Related</em> Games</h4>
                                            </div>
                                        </div>
                                        <div className="col-lg-6">
                                            <div className="item">
                                                <img src="assets/images/game-01.jpg" alt className="templatemo-item" />
                                                <h4>Dota 2</h4><span>Sandbox</span>
                                                <ul>
                                                    <li><i className="fa fa-star" /> 4.8</li>
                                                    <li><i className="fa fa-download" /> 2.3M</li>
                                                </ul>
                                            </div>
                                        </div>
                                        <div className="col-lg-6">
                                            <div className="item">
                                                <img src="assets/images/game-02.jpg" alt className="templatemo-item" />
                                                <h4>Dota 2</h4><span>Sandbox</span>
                                                <ul>
                                                    <li><i className="fa fa-star" /> 4.8</li>
                                                    <li><i className="fa fa-download" /> 2.3M</li>
                                                </ul>
                                            </div>
                                        </div>
                                        <div className="col-lg-6">
                                            <div className="item">
                                                <img src="assets/images/game-03.jpg" alt className="templatemo-item" />
                                                <h4>Dota 2</h4><span>Sandbox</span>
                                                <ul>
                                                    <li><i className="fa fa-star" /> 4.8</li>
                                                    <li><i className="fa fa-download" /> 2.3M</li>
                                                </ul>
                                            </div>
                                        </div>
                                        <div className="col-lg-6">
                                            <div className="item">
                                                <img src="assets/images/game-02.jpg" alt className="templatemo-item" />
                                                <h4>Dota 2</h4><span>Sandbox</span>
                                                <ul>
                                                    <li><i className="fa fa-star" /> 4.8</li>
                                                    <li><i className="fa fa-download" /> 2.3M</li>
                                                </ul>
                                            </div>
                                        </div>
                                        <div className="col-lg-6">
                                            <div className="item">
                                                <img src="assets/images/game-03.jpg" alt className="templatemo-item" />
                                                <h4>Dota 2</h4><span>Sandbox</span>
                                                <ul>
                                                    <li><i className="fa fa-star" /> 4.8</li>
                                                    <li><i className="fa fa-download" /> 2.3M</li>
                                                </ul>
                                            </div>
                                        </div>
                                        <div className="col-lg-6">
                                            <div className="item">
                                                <img src="assets/images/game-01.jpg" alt className="templatemo-item" />
                                                <h4>Dota 2</h4><span>Sandbox</span>
                                                <ul>
                                                    <li><i className="fa fa-star" /> 4.8</li>
                                                    <li><i className="fa fa-download" /> 2.3M</li>
                                                </ul>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                                {/* ***** Other End ***** */}
                            </div>
                        </div>
                    </div>
                </div>
            </div>

        </>
    )
}

export default Details
