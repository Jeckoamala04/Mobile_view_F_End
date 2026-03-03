import React from 'react'
import Header from '../../include/Header';
import Footer from '../../include/Footer';
import { Link } from 'react-router-dom';
function Myprofile() {
    return (
		
        <div>
            <Header/>
			<div className="block mt-5 p-2">
			
			<div className="container mt-5 ">
				<div className="d-flex justify-content-center gap-4 mt-3">
					<Link to="/admin/realestatemang/setting/myprofile">
				<button className="btn btn-primary btn-toolbar">My Profile</button>
				</Link>
				<Link to="/admin/realestatemang/setting/reset">
				<button className="btn btn-primary btn-toolbar">Reset Password</button>
				</Link>
</div>



			 

			 	<div className="tabs-animated-wrap not-animated">
				    <div className="tabs" >

					    <div id="Basic-info" className="page-content tab tab-active">
					    	<div className="setting-widget">
								<div className="list no-hairlines-md">
									<div className="widget-title">
										<h5>My Profile</h5>
									</div>

									<div className="file-upload">
										<a href="/doctor-profile/" className="file-upload-img">
											<img src="/assets/img/favicon.png" className="img-fluid img-circle" width="85" alt="User Image" />
											<span className="cam-icon"><img src="assets/img/placeholder-small.svg" alt="" /></span>
										</a>
									</div>
									
									<form>
                                    <ul>
                                        <li className="item-content item-input">
                                            <div className="item-inner">
                                            <div className="item-title item-label">Username <span>*</span></div>
                                            <div className="item-input-wrap">
                                                <input type="text" />
                                                <span className="input-clear-button"></span>
                                            </div>
                                            </div>
                                        </li>

                                        <li className="item-content item-input">
                                            <div className="item-inner">
                                            <div className="item-title item-label">E-mail <span>*</span></div>
                                            <div className="item-input-wrap">
                                                <input type="email" />
                                                <span className="input-clear-button"></span>
                                            </div>
                                            </div>
                                        </li>

                                        <li className="item-content item-input">
                                            <div className="item-inner">
                                            <div className="item-title item-label">First Name <span>*</span></div>
                                            <div className="item-input-wrap">
                                                <input type="text" />
                                                <span className="input-clear-button"></span>
                                            </div>
                                            </div>
                                        </li>

                                        <li className="item-content item-input">
                                            <div className="item-inner">
                                            <div className="item-title item-label">Last Name <span>*</span></div>
                                            <div className="item-input-wrap">
                                                <input type="text" />
                                                <span className="input-clear-button"></span>
                                            </div>
                                            </div>
                                        </li>

                                        <li className="item-content item-input">
                                            <div className="item-inner">
                                            <div className="item-title item-label">Phone Number</div>
                                            <div className="item-input-wrap">
                                                <input type="tel" />
                                                <span className="input-clear-button"></span>
                                            </div>
                                            </div>
                                        </li>

                                        <li className="item-content item-input col-50 gender item-input-with-value">
                                            <div className="item-media">
                                            <i className="icon demo-list-icon"></i>
                                            </div>
                                            <div className="item-inner">
                                            <div className="item-title item-label">Gender</div>
                                            <div className="item-input-wrap input-dropdown-wrap">
                                                <select className="input-with-value">
                                                <option value="Male">Male</option>
                                                <option value="Female">Female</option>
                                                </select>
                                            </div>
                                            </div>
                                        </li>

                                        <li className="item-content item-input col-50 dob">
                                            <div className="item-inner">
                                            <div className="item-title item-label">From</div>
                                            <div className="item-input-wrap date-picker-col">
                                                <input type="Date" readonly id="first-calendar-modal" />
                                                <span className="calendar-icon">
                                                <img src="assets/img/icon-metro-calendar-big.svg" alt="" />
                                                </span>
                                            </div>
                                            </div>
                                        </li>

                                        <li className="bottom-button ">
										<Link to="/admin/realestatemang/mainmenu">
                                            <button className="btnsubmited fw-semibold fs-6">Next</button>
											</Link>
                                        </li>
                                        </ul>

								  	</form>
								</div>
						    </div>
						</div>

		</div>
	</div>

</div>
{/* <!-- Profile settings --> */}

</div>

            
            <Footer/>
            
           
      </div>
    )
}

export default Myprofile

{/* <div className="block">

<div className="container">
	<div className="toolbar tabbar tabbar-scrollable toolbar-bottom">
		<div className="toolbar-inner">
			  <a href="#Basic-info" className="tab-link tab-link-active">Basic Info</a>
			  <a href="#About-me" className="tab-link">About Me</a>
			  <a href="#Clinic-info" className="tab-link">Clinic Info</a>
			  <a href="#Contact-details" className="tab-link">Contact Details</a>
			  <a href="#pricing-services" className="tab-link">Pricing &amp; Services</a>
			  <a href="#education-experience" className="tab-link">Education &amp; Experience</a>
			  <a href="#awards-memberships" className="tab-link">Awards &amp; Memberships</a>
			  <a href="#registrations" className="tab-link">Registrations</a>
		</div>
	 </div>

	 <div className="tabs-animated-wrap">
		<div className="tabs" style="transform: translate3d(0%, 0px, 0px);">

			<div id="Basic-info" className="page-content tab tab-active">
				<div className="setting-widget">
					<div className="list no-hairlines-md">
						<div className="widget-title">
							<h5>Basic Information</h5>
						</div>
						<div className="file-upload">
							<a href="/doctor-profile/" className="file-upload-img">
								<img src="assets/img/doctors/doctor-thumb-02.jpg" className="img-fluid img-circle" width="85" alt="User Image">
								<span className="cam-icon"><img src="assets/img/placeholder-small.svg" alt=""></span>
							</a>
						</div>
						<form>
							  <ul>
								<li className="item-content item-input">
									  <div className="item-inner">
										<div className="item-title item-label">Username <span>*</span></div>
										<div className="item-input-wrap">
											  <input type="text">
											  <span className="input-clear-button"></span>
										</div>
									  </div>
								</li>
								<li className="item-content item-input">
									  <div className="item-inner">
										<div className="item-title item-label">E-mail <span>*</span></div>
										<div className="item-input-wrap">
											  <input type="email">
											  <span className="input-clear-button"></span>
										</div>
									  </div>
								</li>
								<li className="item-content item-input">
									  <div className="item-inner">
										<div className="item-title item-label">First Name <span>*</span></div>
										<div className="item-input-wrap">
											  <input type="text">
											  <span className="input-clear-button"></span>
										</div>
									  </div>
								</li>
								<li className="item-content item-input">
									  <div className="item-inner">
										<div className="item-title item-label">Last Name <span>*</span></div>
										<div className="item-input-wrap">
											  <input type="text">
											  <span className="input-clear-button"></span>
										</div>
									  </div>
								</li>
								<li className="item-content item-input">
									  <div className="item-inner">
										<div className="item-title item-label">Phone Number</div>
										<div className="item-input-wrap">
											  <input type="tel">
											  <span className="input-clear-button"></span>
										</div>
									  </div>
								</li>
								<li className="item-content item-input col-50 gender item-input-with-value">
									  <div className="item-media">
										<i className="icon demo-list-icon"></i>
									  </div>
									  <div className="item-inner">
										<div className="item-title item-label">Gender</div>
										<div className="item-input-wrap input-dropdown-wrap">
											  <select className="input-with-value">
												<option value="Male">Male</option>
												<option value="Female">Female</option>
											  </select>
										</div>
									  </div>
								</li>
								<li className="item-content item-input col-50 dob">
									  <div className="item-inner">
										<div className="item-title item-label">From</div>
										<div className="item-input-wrap date-picker-col">
											  <input type="text" readonly="" id="first-calendar-modal">
											<span className="calendar-icon"><img src="assets/img/icon-metro-calendar-big.svg" alt=""></span>
										</div>
									  </div>
								</li>
								<li className="bottom-button">
									<button className="btn">Next</button>
								</li>
							  </ul>
						  </form>
					</div>
				</div>
			</div>

			<div id="About-me" className="page-content tab">
				<div className="setting-widget">
					  <div className="widget-title">
						<h5>About Me</h5>
					</div>
					<form>
						<ul>
							<li className="item-content item-input">
								  <div className="item-inner">
									<div className="item-title item-label">Biography</div>
									<div className="item-input-wrap">
										  <textarea placeholder="Within 400 characters"></textarea>
									</div>
								  </div>
							</li>
							<li className="bottom-button">
								<button className="btn">Next</button>
							</li>
						</ul>
					</form>
				  </div>
			</div>

			<div id="Clinic-info" className="page-content tab">
				  <div className="setting-widget">
					  <div className="widget-title">
						<h5>Clinic Info</h5>
					</div>
					<form>
						<ul>
							<li className="item-content item-input">
								  <div className="item-inner">
									<div className="item-title item-label">Clinic Name </div>
									<div className="item-input-wrap">
										  <input type="text">
										  <span className="input-clear-button"></span>
									</div>
								  </div>
							</li>
							<li className="item-content item-input">
								  <div className="item-inner">
									<div className="item-title item-label">Clinic Address </div>
									<div className="item-input-wrap">
										  <input type="text">
										  <span className="input-clear-button"></span>
									</div>
								  </div>
							</li>
							<li className="item-content item-input">
								  <div className="item-inner">
									<div className="item-title item-label">Clinic Images</div>
									<div className="item-input-wrap">
										<div className="file-upload-multiple">
											  <input type="file" id="choose" placeholder="Click here to upload images" multiple="multiple">
											  <span className="placeholder-text">Click here to upload images</span>
										  </div>
										<div id="uploadPreview"></div>
									</div>
								  </div>
							</li>
							<li className="bottom-button">
								<button className="btn">Next</button>
							</li>
						</ul>
					</form>
				  </div>
			</div>

			<div id="Contact-details" className="page-content tab">
				  <div className="setting-widget">
					  <div className="widget-title">
						<h5>Contact Details</h5>
					</div>
					<form>
						<ul>
							<li className="item-content item-input">
								  <div className="item-inner">
									<div className="item-title item-label">Address Line 1</div>
									<div className="item-input-wrap">
										  <input type="text">
										  <span className="input-clear-button"></span>
									</div>
								  </div>
							</li>
							<li className="item-content item-input">
								  <div className="item-inner">
									<div className="item-title item-label">Address Line 2</div>
									<div className="item-input-wrap">
										  <input type="text">
										  <span className="input-clear-button"></span>
									</div>
								  </div>
							</li>
							<li className="item-content item-input">
								  <div className="item-inner">
									<div className="item-title item-label">City</div>
									<div className="item-input-wrap">
										  <input type="text">
										  <span className="input-clear-button"></span>
									</div>
								  </div>
							</li>
							<li className="item-content item-input">
								  <div className="item-inner">
									<div className="item-title item-label">State / Province</div>
									<div className="item-input-wrap">
										  <input type="text">
										  <span className="input-clear-button"></span>
									</div>
								  </div>
							</li>
							<li className="item-content item-input">
								  <div className="item-inner">
									<div className="item-title item-label">Country</div>
									<div className="item-input-wrap">
										  <input type="text">
										  <span className="input-clear-button"></span>
									</div>
								  </div>
							</li>
							<li className="item-content item-input">
								  <div className="item-inner">
									<div className="item-title item-label">Postal Code</div>
									<div className="item-input-wrap">
										  <input type="text">
										  <span className="input-clear-button"></span>
									</div>
								  </div>
							</li>
							<li className="bottom-button">
								<button className="btn">Next</button>
							</li>
						</ul>
					</form>
				  </div>
			</div>

			<div id="pricing-services" className="page-content tab">
				<div className="setting-widget">
					  <div className="widget-title">
						<h5>Pricing</h5>
					</div>
					<div className="pricing-col">
						<div className="list">
							  <ul>
								<li>
									  <label className="item-radio item-radio-icon-end item-content">
										<input type="radio" name="radio" value="Free">
										<i className="icon icon-radio"></i>
										<div className="item-inner">
											  <div className="item-title">Free</div>
										</div>
									  </label>
								</li>
								<li>
									  <label className="item-radio item-radio-icon-end item-content">
										<input type="radio" name="radio" value="custom-price">
										<i className="icon icon-radio"></i>
										<div className="item-inner">
											  <div className="item-title">Custom Price (per hour)</div>
										</div>
									  </label>
								</li>
								<li className="item-content item-input">
									  <div className="item-inner">
										<div className="item-input-wrap">
											  <input type="text">
											  <span className="input-clear-button"></span>
										</div>
									  </div>
								</li>
							  </ul>
						</div>
					</div>
					<div className="services-specialization">
						<ul>
							<li className="item-content item-input">
								  <div className="item-inner">
									<div className="item-title item-label">Services</div>
									<div className="item-input-wrap">
										  <form className="row" id="data">
											<input type="" className="form-control" id="Services">
											<button type="button" className="append-btn add-btn" data-trigger="focus"></button>
										</form>
										<ul id="profileCard" className="dis-none">
										</ul>
									</div>
								  </div>
							</li>
							<li className="item-content item-input">
								  <div className="item-inner">
									<div className="item-title item-label">Specialization</div>
									<div className="item-input-wrap">
										  <form className="row" id="data1">
											<input type="" className="form-control" id="Specialization">
											<button type="button" className="append-btn1 add-btn" data-trigger="focus"></button>
										</form>
										<ul id="profileCard1" className="dis-none">
										</ul>
									</div>
								  </div>
							</li>
						</ul>
					</div>
					<ul>
						<li className="bottom-button">
							<button className="btn">Next</button>
						</li>
					</ul>
				  </div>
			</div>

			<div id="education-experience" className="page-content tab">
				<div className="setting-widget">
					  <div className="widget-title">
						<h5>Education</h5>
					</div>
					<div className="education-experience">
						<form className="append-col">
							<ul className="education-details">
								<li className="item-content item-input trash-icon-for-tab">
									<span className="trash-icon"></span>
								</li>
								<li className="item-content item-input col-50 gender">
									  <div className="item-inner">
										<div className="item-title item-label">Degree</div>
										<div className="item-input-wrap">
											  <input type="text">
										</div>
									  </div>
								</li>
								<li className="item-content item-input col-50 dob">
									  <div className="item-inner">
										<div className="item-title item-label">Year of Completion</div>
										<div className="item-input-wrap">
											  <input type="text">
										</div>
									  </div>
								</li>
								<li className="item-content item-input">
									  <div className="item-inner">
										<div className="item-title item-label">College/Institute</div>
										<div className="item-input-wrap">
											  <input type="text">
										</div>
									  </div>
								</li>
							</ul>
						</form>
						<span className="add-btn"></span>
					</div>
					<div className="work-experience">
						<div className="widget-title">
							<h5>Experience</h5>
						</div>
						<form className="append-col">
							<ul className="work-experience-col">
								<li className="item-content item-input trash-icon-for-tab">
									<span className="trash-icon"></span>
								</li>
								<li className="item-content item-input">
									  <div className="item-inner">
										<div className="item-title item-label">Hospital Name</div>
										<div className="item-input-wrap">
											  <input type="text">
										</div>
									  </div>
								</li>
								<li className="item-content item-input col-50 gender">
									  <div className="item-inner">
										<div className="item-title item-label">From</div>
										<div className="item-input-wrap date-picker-col">
											  <input type="text" readonly="" id="from-calendar-modal">
											<span className="calendar-icon"><img src="assets/img/icon-metro-calendar-big.svg" alt=""></span>
										</div>
									  </div>
								</li>
								<li className="item-content item-input col-50 dob">
									  <div className="item-inner">
										<div className="item-title item-label">To</div>
										<div className="item-input-wrap date-picker-col">
											  <input type="text" readonly="" id="to-calendar-modal">
											<span className="calendar-icon"><img src="assets/img/icon-metro-calendar-big.svg" alt=""></span>
										</div>
									  </div>
								</li>
								<li className="item-content item-input">
									  <div className="item-inner">
										<div className="item-title item-label">Hospital Name</div>
										<div className="item-input-wrap">
											  <input type="text">
										</div>
									  </div>
								</li>
							</ul>
						</form>
						<span className="add-btn"></span>
					</div>
					<ul>
						<li className="bottom-button">
							<button className="btn">Next</button>
						</li>
					</ul>
				  </div>
			</div>

			<div id="awards-memberships" className="page-content tab">
				<div className="setting-widget">
					  <div className="widget-title">
						<h5>Awards</h5>
					</div>
					<div className="awards-experience">
						<form className="append-col">
							<ul className="awards-details">
								<li className="item-content item-input trash-icon-for-tab">
									<span className="trash-icon"></span>
								</li>
								<li className="item-content item-input">
									  <div className="item-inner">
										<div className="item-title item-label">Awards</div>
										<div className="item-input-wrap">
											  <input type="text">
										</div>
									  </div>
								</li>
								<li className="item-content item-input">
									  <div className="item-inner">
										<div className="item-title item-label">Year</div>
										<div className="item-input-wrap">
											  <input type="text">
										</div>
									  </div>
								</li>
							</ul>
						</form>
						<span className="add-btn"></span>
					</div>
					<div className="membership-experience">
						<div className="widget-title">
							<h5>Memberships</h5>
						</div>
						<form className="append-col">
							<ul className="membership-details">
								<li className="item-content item-input trash-icon-for-tab">
									<span className="trash-icon"></span>
								</li>
								<li className="item-content item-input">
									  <div className="item-inner">
										<div className="item-title item-label">Memberships</div>
										<div className="item-input-wrap">
											  <input type="text">
										</div>
									  </div>
								</li>
							</ul>
						</form>
						<span className="add-btn"></span>
					</div>
					<ul>
						<li className="bottom-button">
							<button className="btn">Next</button>
						</li>
					</ul>
				  </div>
			</div>

			<div id="registrations" className="page-content tab">
				<div className="setting-widget">
					  <div className="widget-title">
						<h5>Registrations</h5>
					</div>
					<div className="registration-col">
						<form className="append-col">
							<ul className="registration-details">
								<li className="item-content item-input trash-icon-for-tab">
									<span className="trash-icon"></span>
								</li>
								<li className="item-content item-input">
									  <div className="item-inner">
										<div className="item-title item-label">Registrations</div>
										<div className="item-input-wrap">
											  <input type="text">
										</div>
									  </div>
								</li>
								<li className="item-content item-input">
									  <div className="item-inner">
										<div className="item-title item-label">Year</div>
										<div className="item-input-wrap">
											  <input type="text">
										</div>
									  </div>
								</li>
							</ul>
						</form>
						<span className="add-btn"></span>
					</div>
					<ul>
						<li className="bottom-button">
							<button className="btn">Done</button>
						</li>
					</ul>
				  </div>
			</div>

		</div>
	</div>

</div>

</div> */}