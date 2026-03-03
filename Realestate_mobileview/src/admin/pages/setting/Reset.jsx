import React from 'react'
import Header from '../../include/Header';
import Footer from '../../include/Footer';
import { Link } from 'react-router-dom';

function Reset() {
  return (
    <div>
        <Header/>

<div className="page-content change-password-col py-2">

		<div className="list no-hairlines custom-form">
			<div className="back-btn "><Link to="/admin/realestatemang/setting/myprofile" className="back link">
			  
                <img src="/assets/img/left-arrow-big-black.svg" alt="" /></Link>
            </div>
            <div className="register-icon py-5 ">
                <img src="/assets/img/favicon.png" alt="" className="ms-3" />
            </div>
			
			<ul className="change-list">
				<li className="item-content item-input">
					<div className="item-inner">
						<div className="item-input-wrap">
							<input type="password" placeholder="Password" />
							<div className="item-input-icon"><img src="/assets/img/lock-icon.svg" alt="" /></div>
						</div>
					</div>
				</li>
				<li className="item-content item-input pt-2">
					<div className="item-inner">
						<div className="item-input-wrap">
							<input type="password" placeholder="Confirm password" />
							<div className="item-input-icon"><img src="/assets/img/lock-icon.svg" alt="" /></div>
						</div>
					</div>
				</li>
				<li className="item-content item-input pt-2">
					<div className="item-inner">
						<div className="item-input-wrap submit-btn-col">
							<button type="button" className="  btnsubmited ">Change password</button>
						</div>
					</div>
                </li>
			</ul>
			<span className="login-back">Go back to login ? <Link to="/login/">Login Now!</Link></span>
		</div>
	</div>
    <Footer/>
    </div>
  )
}

export default Reset