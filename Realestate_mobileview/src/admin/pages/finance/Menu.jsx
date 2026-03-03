import React, { useEffect } from 'react';
import {  Link } from "react-router-dom";
import Header from '../../include/Header';
import Footer from '../../include/Footer';


function Menu() {
    
    return (
        <div className='mobbg'>

            <Header/>
            

          
            <section className='mt-5 p-1'>

                <div className="custom-container">
                         <div className="title">
                        <h2>Finance Menu</h2>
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
                        <Link to="/admin/realestatemang/finance/income/viewincome" >

                            <a >
                                <div className="categories-box">
                                <i className="bi bi-currency-rupee fs-32 text-dark"></i>
                                </div>
                                <h5 className="categories-name mt-2 text-center title-color">
                                வருமான <br/>மேலாண்மை <br /> <span className="small-text">(Income <br/> Management)</span>
                                </h5>
                            </a>
                            </Link>
                        </div>
                
                        <div className="col-4">
                        <Link to="/admin/realestatemang/finance/expenses/viewexpenses" >
                            <a>
                                <div className="categories-box">
                                    <i className="bi bi-cash-stack fs-32 text-success"></i>
                                </div>
                                <h5 className="categories-name mt-2 text-center title-color">
                                செலவுகள்<br/> மேலாண்மை<br /> <span className="small-text">(Expenses <br/> Management)</span>
                                </h5>
                            </a>
                            </Link>
                        </div>

                        <div className="col-4">
                        <Link to="/admin/realestatemang/finance/statement/statement" >
                                <a>
                                    <div className="categories-box">
                                        <div className="position-relative d-inline-block">
                                        <i className="bi bi-file-earmark-text fs-32 text-primary"></i>
                                        </div>
                                    </div>
                                    <h5 className="categories-name mt-2 text-center title-color">
                                    அறிக்கை <br /> <span className="small-text">(Statement)</span>
                                    </h5>
                                </a>
                            </Link>
                        </div>

                        <div className="col-4">
                           <Link to="/admin/realestatemang/finance/salary/salaries" >

                            <a>
                                <div className="categories-box">
                                    <i className="bi bi-currency-exchange fs-32 text-warning"></i>
                                </div>
                                <h5 className="categories-name mt-2 text-center title-color">
                                சம்பள<br/> மேலாண்மை <br /> <span className="small-text">(Salary <br/> Management)</span>
                                </h5>
                            </a>
                            </Link>
                        </div>

                        <div className="col-4">
                          <Link to="/admin/realestatemang/finance/category/category" >

                            <a>
                                <div className="categories-box">
                                    <i className="bi bi-bank fs-32 text-info"></i>
                                </div>
                                <h5 className="categories-name mt-2 text-center title-color">
                                வகை <br /> <span className="small-text">(Category)</span>
                                </h5>
                            </a>
                            </Link>
                        </div>

                        

                  
                        
                    </div>
                </div>
            </section>




            <div className="panel-space"></div>

           <Footer/>





        </div>
    );
}

export default Menu;
