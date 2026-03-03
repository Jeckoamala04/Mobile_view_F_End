import React, { useEffect } from 'react';
import { useNavigate, Link } from "react-router-dom";
import Header from '../../include/Header';
import Footer from '../../include/Footer';


function Menus() {
    const navigate = useNavigate();

    useEffect(() => {
        const user = localStorage.getItem("user");
        if (!user) {
            //navigate("/admin/realestatemang/login");
        }
    }, [navigate]);

    return (
        <div className='mobbg'>

            <Header/>
            

          
            <section className='mt-5 p-1'>

                <div className="custom-container">
                         <div className="title">
                        <h2>Setting Menu</h2>
                        { /* <a href="category-grid.html">View all</a> */}
                    </div>
                    <div className="row g-3">
                       
                        <div className="col-4">
                        <Link to="/admin/realestatemang/setting/employeemang/listemployee" >

                            <a >
                                <div className="categories-box">
                                <i className="bi bi-people fs-32 text-primary"></i>  </div>
                                <h5 className="categories-name mt-2 text-center title-color">
                                பணியாளர்<br/> பட்டியல்<br /> <span className="small-text">List Employee</span>
                                </h5>
                            </a>
                            </Link>
                        </div>

                      

                         

                        <div className="col-4">
                        <Link to="/admin/realestatemang/setting/myprofile" >

                            <a >
                                <div className="categories-box">
                                <i className="bi bi-person-circle fs-32 text-success"></i>
                                </div>
                                <h5 className="categories-name mt-2 text-center title-color">
                                எனது <br/>சுயவிவரம் <br /> <span className="small-text">(My Profile)</span>
                                </h5>
                            </a>
                            </Link>
                        </div>
{/*                 
                         <div className="col-4">
                        <Link to="/admin/realestatemang/setting/reset" >
                            <a>
                                <div className="categories-box">
                                    <i className="bi bi-cash-stack fs-32 text-success"></i>
                                </div>
                                <h5 className="categories-name mt-2 text-center title-color">
                                கடவுச்சொல்லை மீட்டமை<br /> <span className="small-text">Reset <br/> Password</span>
                                </h5>
                            </a>
                            </Link>
                        </div> */}

                      


                       

                        

                  
                        
                    </div>
                </div>
            </section>




            <div className="panel-space"></div>

           <Footer/>





        </div>
    );
}

export default Menus;
