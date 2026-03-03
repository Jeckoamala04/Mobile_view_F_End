import React, { useEffect } from 'react';
import { useNavigate } from "react-router-dom";
import { Link } from 'react-router-dom';

import Header from '../include/Header';
import Footer from '../include/Footer';

function Mainmenu() {
    const navigate = useNavigate();

    useEffect(() => {
        const user = localStorage.getItem("user");
        if (!user) {
            //navigate("/admin/realestatemang/login");
        }
    }, [navigate]);

    return (
        <div className='mobbg'>

            <Header />

            <section className="section-lg-t-space mt-3">
                <div className="custom-container">
                    <div id="bannerCarousel" className="carousel slide rounded-banner-slider" data-bs-ride="carousel">


                        <div className="carousel-indicators">
                            <button type="button" data-bs-target="#bannerCarousel" data-bs-slide-to="0" className="active"></button>
                            <button type="button" data-bs-target="#bannerCarousel" data-bs-slide-to="1"></button>
                            <button type="button" data-bs-target="#bannerCarousel" data-bs-slide-to="2"></button>
                        </div>


                        <div className="carousel-inner">
                            <div className="carousel-item active">
                                <img src={`${import.meta.env.BASE_URL}assets/img/mang-banner.jpg`} className="d-block w-100 banner-image mob-banner-image" alt="Slide 1" />
                            </div>
                            <div className="carousel-item">
                                <img src={`${import.meta.env.BASE_URL}assets/img/mang-banner.jpg`} className="d-block w-100 banner-image mob-banner-image" alt="Slide 2" />
                            </div>
                            <div className="carousel-item">
                                <img src={`${import.meta.env.BASE_URL}assets/img/mang-banner.jpg`} className="d-block w-100 banner-image mob-banner-image" alt="Slide 3" />
                            </div>
                        </div>

                        <button className="carousel-control-prev" type="button" data-bs-target="#bannerCarousel" data-bs-slide="prev">
                            <span className="carousel-control-prev-icon"></span>
                        </button>
                        <button className="carousel-control-next" type="button" data-bs-target="#bannerCarousel" data-bs-slide="next">
                            <span className="carousel-control-next-icon"></span>
                        </button>
                    </div>
                </div>
            </section>



            <section>
                <div className="custom-container">
                    <div className="title">
                        <h2>Main Menu</h2>
                        { /* <a href="category-grid.html">View all</a> */}
                    </div>
                    <div className="row g-3">
                        <div className="col-4">
                            <Link to="/admin/realestatemang/dashboard" >

                                <a>
                                    <div className="categories-box">
                                        <i className="bi bi-speedometer2 fs-32 text-primary"></i>
                                    </div>
                                    <h5 className="categories-name mt-2 text-center title-color">
                                        டாஷ்போர்டு <br /> <span className="small-text">(Dashboard)</span>
                                    </h5>
                                </a>

                            </Link>
                        </div>

                        <div className="col-4">
                            <Link to="/admin/realestatemang/finance/menu" >
                                <a>
                                    <div className="categories-box">
                                        <i className="bi bi-cash-stack fs-32 text-success"></i>
                                    </div>
                                    <h5 className="categories-name mt-2 text-center title-color">
                                        நிதி <br /> <span className="small-text">(Finance)</span>
                                    </h5>
                                </a>
                            </Link>
                        </div>

                        <div className="col-4">
                            <Link to="/admin/realestatemang/properties/listproperties" >
                                <a>
                                    <div className="categories-box">
                                        <div className="position-relative d-inline-block">
                                            <i className="bi bi-bounding-box fs-32 text-primary"></i>
                                            <i className="bi bi-geo-alt fs-32 text-danger position-absolute top-50 start-182 translate-middle"></i>
                                        </div>
                                    </div>
                                    <h5 className="categories-name mt-2 text-center title-color">
                                        சொத்துகள் <br /> <span className="small-text">(Properties)</span>
                                    </h5>
                                </a>
                            </Link>
                        </div>

                        <div className="col-4">
                            <Link to="/admin/realestatemang/plot/listplot" >

                                <a>
                                    <div className="categories-box">
                                        <i className="bi bi-map fs-32 text-warning"></i>
                                    </div>
                                    <h5 className="categories-name mt-2 text-center title-color">
                                        நிலப்பிரிவுகள் <br /> <span className="small-text">(Plots)</span>
                                    </h5>
                                </a>
                            </Link>
                        </div>

                        <div className="col-4">
                            <Link to="/admin/realestatemang/customer/listcustomer" >

                                <a >
                                    <div className="categories-box">
                                        <i className="bi bi-people fs-32 text-info"></i>
                                    </div>
                                    <h5 className="categories-name mt-2 text-center title-color">
                                        வாடிக்கையாளர்கள் <br /> <span className="small-text">(Customers)</span>
                                    </h5>
                                </a>
                            </Link>
                        </div>

                        <div className="col-4">
                            <Link to="/admin/realestatemang/visiters/listvisit" >

                                <a>
                                    <div className="categories-box">
                                        <i className="bi bi-person-lines-fill fs-32 text-secondary"></i>
                                    </div>
                                    <h5 className="categories-name mt-2 text-center title-color">
                                        பார்வையாளர்கள் <br /> <span className="small-text">(Visitors)</span>
                                    </h5>
                                </a>
                            </Link>
                        </div>

                        <div className="col-4">
                            <Link to="/admin/realestatemang/brokers/listbroker" >

                                <a >
                                    <div className="categories-box">
                                        <i className="bi bi-person-badge fs-32 text-danger"></i>
                                    </div>
                                    <h5 className="categories-name mt-2 text-center title-color">
                                        தலையங்கர்கள் <br /> <span className="small-text">(Brokers)</span>
                                    </h5>
                                </a>
                            </Link>
                        </div>

                        <div className="col-4">
                        <Link to="/admin/realestatemang/setting/menus" >

                            <a>
                                <div className="categories-box">
                                    <i className="bi bi-gear fs-32 text-primary"></i>
                                </div>
                                <h5 className="categories-name mt-2 text-center title-color">
                                    பயனர் <br/>மேலாண்மை <br /> <span className="small-text">(User Manag)</span>
                                </h5>
                            </a>
                            </Link>
                        </div>
                    </div>
                </div>
            </section>




            <div className="panel-space"></div>

            <Footer />





        </div>
    );
}

export default Mainmenu;
