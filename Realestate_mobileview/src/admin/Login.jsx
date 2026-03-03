import React  from 'react';
import { Link} from "react-router-dom";
import axios from 'axios';

// import CONFIG from '../../../config';

function Login() {



   return (
      <div>
  
    
    <section className="section-lg-t-space section-b-space mt-5">
        <div className="custom-container">


        <img className="img-fluid moblogo" src={`${import.meta.env.BASE_URL}assets/img/logo.png`}  alt="logo" />


            <div className="auth-title">
                <h2>LOGIN</h2>
            </div>

            <form className="auth-form" >
                <div className="form-group mt-0">
                    <label className="form-label mb-2" htmlFor="Inputemail">Username</label>
                    <div className="form-input">
                        <input type="text" className="form-control" 
                              id="username"
                              name="username"
                              
                              placeholder="Enter your username" />
                         <i className="bi bi-envelope"></i>   
                    </div>
                </div>

                <div className="form-group mt-3">
                    <label className="form-label mb-2" htmlFor="Inputpassword">Password</label>
                    <div className="form-input">
                        <input type="password" className="form-control" id="password"
                            placeholder="Enter your password"
                               name="password"
                              
                               />
                        <i className="bi bi-lock"></i>
                    </div>
                    <div className="show-hide toggler">
                        <i className="iconsax eye-icon icon-eye" data-icon="eye"></i>
                        <i className="iconsax eye-icon icon-eye-splash" data-icon="eye-slash"></i>
                    </div>
                </div>
                <a className="forgot" href="forgot-password.html">Forgot password?</a>

                <Link to="/admin/realestatemang/mainmenu"><button type="submit"   className="buttn theme-btn w100 auth-btn">Login</button></Link>

                

                
            </form>

             
           
        </div>
    </section>
     
                 



      </div>




   );
}

export default Login;
