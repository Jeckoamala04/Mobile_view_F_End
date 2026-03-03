import React from 'react';
import { Link } from "react-router-dom";

import Header from '../../include/Header';
import Footer from '../../include/Footer';

function Listproperties() {
    return (
        <>
        <Header/>
        <div className='mobbg  '>
           
<div className=" mt-5">

           <div className="search-tag mt-5  ">
                <div className="swiper-container swiper-container-initialized swiper-container-horizontal">
                    <span className="swiper-notification" aria-live="assertive" aria-atomic="true"></span>
                </div>
                <h6>மொத்த நில விவரங்கள் : 3</h6>
                <span>Property Management</span>
           </div>

           <section>
            <div className="custom-container mt-3">
                
                {/* Static Example Property Card */}
                <Link to={`/admin/realestatemang/properties/propertiesdetail`} className="menu-link">      
                    <div className="doctor-widget mb-3">
                        <div className="doc-info-left">
                            <div className="doctor-img">
                                <a href="doctor-profile.html">
                                    <img src={`${import.meta.env.BASE_URL}assets/img/sample.jpg`} className="img-fluid" alt="User Image" />
                                </a>
                            </div>
                            <div className="doc-info-cont">
                                <h4 className="doc-name"><a>🏞️ Sample Property</a></h4>
                                <p className="doc-speciality">
                                    📍 பரப்பளவு (Area) : 2400 சதுர அடி <br/>
                                    🏠 முகவரி (Address) : Chennai, Tamil Nadu <br/>
                                    📌 அஞ்சல் குறியீடு (Pincode) : 600001 <br/>
                                    💰 விலை (Price) : ₹25,00,000
                                </p>
                            </div>
                        </div>
                        <div className="doc-info-right">
                            <div className="clini-infos">
                                <table>
                                    <tr> 
                                        <td><span className="btn btn-warning btn-sm fs_10 count_available">10</span></td> 
                                        <td className='fs_13'> : கிடைக்கக்கூடிய மனை (Available Plots) </td> 
                                    </tr>

                                    <tr> 
                                        <td><span className="btn btn-warning btn-sm fs_10 count_hold">5</span></td> 
                                        <td className='fs_13'> : நிலுவையில் உள்ள மனை (Hold Plots) </td> 
                                    </tr>

                                    <tr> 
                                        <td><span className="btn btn-warning btn-sm fs_10 count_booked">8</span></td> 
                                        <td className='fs_13'> : முன்பதிவு மனை (Booked Plots) </td> 
                                    </tr>

                                    <tr> 
                                        <td><span className="btn btn-warning btn-sm fs_10 count_total">23</span></td> 
                                        <td className='fs_13'> : மொத்த மனை (Total Plots) </td> 
                                    </tr>
                                </table>
                            </div>
                        </div>
                    </div>
                </Link>

                {/* Duplicate the above block if you want more static property cards */}
                
            </div>
            <div className="custom-container mt-3">
                
                {/* Static Example Property Card */}
                <Link to={`/admin/realestatemang/properties/propertiesdetail`} className="menu-link">      
                    <div className="doctor-widget mb-3">
                        <div className="doc-info-left">
                            <div className="doctor-img">
                                <a href="doctor-profile.html">
                                    <img src={`${import.meta.env.BASE_URL}assets/img/sample.jpg`} className="img-fluid" alt="User Image" />
                                </a>
                            </div>
                            <div className="doc-info-cont">
                                <h4 className="doc-name"><a>🏞️ Sample Property</a></h4>
                                <p className="doc-speciality">
                                    📍 பரப்பளவு (Area) : 2400 சதுர அடி <br/>
                                    🏠 முகவரி (Address) : Chennai, Tamil Nadu <br/>
                                    📌 அஞ்சல் குறியீடு (Pincode) : 600001 <br/>
                                    💰 விலை (Price) : ₹25,00,000
                                </p>
                            </div>
                        </div>
                        <div className="doc-info-right">
                            <div className="clini-infos">
                                <table>
                                    <tr> 
                                        <td><span className="btn btn-warning btn-sm fs_10 count_available">10</span></td> 
                                        <td className='fs_13'> : கிடைக்கக்கூடிய மனை (Available Plots) </td> 
                                    </tr>

                                    <tr> 
                                        <td><span className="btn btn-warning btn-sm fs_10 count_hold">5</span></td> 
                                        <td className='fs_13'> : நிலுவையில் உள்ள மனை (Hold Plots) </td> 
                                    </tr>

                                    <tr> 
                                        <td><span className="btn btn-warning btn-sm fs_10 count_booked">8</span></td> 
                                        <td className='fs_13'> : முன்பதிவு மனை (Booked Plots) </td> 
                                    </tr>

                                    <tr> 
                                        <td><span className="btn btn-warning btn-sm fs_10 count_total">23</span></td> 
                                        <td className='fs_13'> : மொத்த மனை (Total Plots) </td> 
                                    </tr>
                                </table>
                            </div>
                        </div>
                    </div>
                </Link>

                {/* Duplicate the above block if you want more static property cards */}
                
            </div>
            <div className="custom-container mt-3">
                
                {/* Static Example Property Card */}
                <Link to={`/admin/realestatemang/properties/propertiesdetail`} className="menu-link">      
                    <div className="doctor-widget mb-3">
                        <div className="doc-info-left">
                            <div className="doctor-img">
                                <a href="doctor-profile.html">
                                    <img src={`${import.meta.env.BASE_URL}assets/img/sample.jpg`} className="img-fluid" alt="User Image" />
                                </a>
                            </div>
                            <div className="doc-info-cont">
                                <h4 className="doc-name"><a>🏞️ Sample Property</a></h4>
                                <p className="doc-speciality">
                                    📍 பரப்பளவு (Area) : 2400 சதுர அடி <br/>
                                    🏠 முகவரி (Address) : Chennai, Tamil Nadu <br/>
                                    📌 அஞ்சல் குறியீடு (Pincode) : 600001 <br/>
                                    💰 விலை (Price) : ₹25,00,000
                                </p>
                            </div>
                        </div>
                        <div className="doc-info-right">
                            <div className="clini-infos">
                                <table>
                                    <tr> 
                                        <td><span className="btn btn-warning btn-sm fs_10 count_available">10</span></td> 
                                        <td className='fs_13'> : கிடைக்கக்கூடிய மனை (Available Plots) </td> 
                                    </tr>

                                    <tr> 
                                        <td><span className="btn btn-warning btn-sm fs_10 count_hold">5</span></td> 
                                        <td className='fs_13'> : நிலுவையில் உள்ள மனை (Hold Plots) </td> 
                                    </tr>

                                    <tr> 
                                        <td><span className="btn btn-warning btn-sm fs_10 count_booked">8</span></td> 
                                        <td className='fs_13'> : முன்பதிவு மனை (Booked Plots) </td> 
                                    </tr>

                                    <tr> 
                                        <td><span className="btn btn-warning btn-sm fs_10 count_total">23</span></td> 
                                        <td className='fs_13'> : மொத்த மனை (Total Plots) </td> 
                                    </tr>
                                </table>
                            </div>
                        </div>
                    </div>
                </Link>

                {/* Duplicate the above block if you want more static property cards */}
                
            </div>

            {/* Static Pagination */}
            <div className="d-flex justify-content-center mt-3">
                <button className="btn btn-sm btn-danger mx-1">1</button>
                <button className="btn btn-sm btn-secondary mx-1">2</button>
                <button className="btn btn-sm btn-secondary mx-1">3</button>
            </div>
           </section>

          </div>
           <Footer />
        </div>
        </>
    );
}

export default Listproperties;
