import React from "react";
import { Link } from "react-router-dom";

import Header from '../../include/Header';
import Footer from '../../include/Footer';
import Tab_plotinfo from "./Tab_plotinfo";

function Propertydetail() {
    return (
        <div>
                <Header />

                
        <div className='mobbg'>
       

           <div className="search-tag">
                <div className="swiper-container swiper-container-initialized swiper-container-horizontal">
                    <span className="swiper-notification" aria-live="assertive" aria-atomic="true"></span>
                </div>
                <h6>🏞️ சொத்து பெயர் (Property Name)</h6>
                <span>Sample Property</span>
           </div>

           <section>
                <div className="custom-container">
                    <div className="col-md-12">
                        <div className="property-info">
                            <table className="table table-bordered property-detail-table">
                                <tr>
                                    <td>📍 பரப்பளவு (Area)</td>
                                    <td>2400 சதுரஅடி</td>
                                </tr>
                                <tr>
                                    <td>🏠 முகவரி (Address)</td>
                                    <td>Chennai, Tamil Nadu</td>
                                </tr>
                                <tr>
                                    <td>📌 அஞ்சல் குறியீடு (Pincode)</td>
                                    <td>600001</td>
                                </tr>
                                <tr>
                                    <td>💰 விலை (Price)</td>
                                    <td>₹25,00,000</td>
                                </tr>
                                <tr>
                                    <td>(Status)</td>
                                    <td>
                                        <span className="badge bg-success fontwhite">Active</span>
                                    </td>
                                </tr>
                            </table>
                        </div>
                    </div>
                </div>
           </section>

           <section>
                <div className="custom-container">                            
                    <Tab_plotinfo />
                </div>
           </section>

           <div className="panel-space"></div>
           <p>&nbsp;</p>
           <p>&nbsp;</p>
           <p>&nbsp;</p>
          
        </div>
         <Footer />
        </div>
    );
}

export default Propertydetail;
