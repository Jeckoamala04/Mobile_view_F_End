import React from 'react'
import Footer from '../../include/Footer'
import { Link } from 'react-router-dom'
import Header from '../../include/Header'



function Listvisit() {
    return (
        <div>
            <Header />
            <div className="page-content pt-0 p-3 mt-5">
                {/* <!-- Top title col --> */}
                <div className="search-tag ">
                    <div className="top-title">
                        <div className="left">

                            <div className="text-col mt-4">
                                <h5>List Visiters</h5>
                                <span>Visiters / list Visiters</span>
                            </div>
                        </div>
                    </div>
                </div>
                {/* <!-- /Top title col --> */}

                <div className="row mt-1">
                    <div className="col-6">
                        <h6> Visiter Details</h6>
                    </div>
                    <div className="col-6">
                        <span className="d-flex justify-content-end gap-2">
                            <Link to="/mob/admin/realestatemang/visiters/addvisit" data-discover="true">
                                <button className="btn btn-info btn-sm fs_12 mr10 fontwhite">
                                    <i className="fas fa-trash"></i>Add Visiter</button>
                            </Link>
                        </span>
                    </div>
                </div>
                <form>
                    <div className='row pt-2'>
                        <div className="col-12">
                            <label htmlFor="p_plotno" className="form-label fs_12">
                                <b>வாடிக்கையாளர் பெயர்(Customer Name)</b>
                            </label>
                            <input type="text" className="form-control fs_12" placeholder='enter name' />

                        </div>
                    </div>

                    <div className="row  pb-3 pt-1 g-3"> {/* Added g-3 for spacing */}
                        <div className="col-5">
                            <label htmlFor="p_plotno" className="form-label fs_12">
                                <b>Mobile No</b>
                            </label>
                            <input type="number" className="form-control fs_12" id="p_plotno" name="p_plotno" />

                            {/* <select className="form-control" id="month" name="month">
                                    <option value="0">தேர்ந்தெடுக்கவும் (Select)</option>
                                    <option value="1">Industrial Property</option>
                                    <option value="2">Commercial Property</option>
                                    <option value="3">Land</option>
                                    <option value="4">Residential Property</option>
                            </select> */}
                        </div>
                        <div className="col-5">
                            <label htmlFor="p_plotno" className="form-label fs_12">
                                <b>Location</b>
                            </label>
                            <input type="text" className="form-control fs_12" />


                        </div>
                        <div className="col-2 d-flex align-items-end">
                            <button type="submit" className="btn btn-primary btn-sm me-5 d-flex justify-content-center align-items-center">Filter</button>
                        </div>
                    </div>
                </form>


                <div className="patient-widget p-2 border border-success  " style={{ borderStyle: "solid", boxShadow: "0 0 0 .1rem rgba(17, 167, 62, 0.73)" }}>
                    <Link to="/mob/admin/realestatemang/visiters/addvisit" data-discover="true">

                        <div className="patient-top-details d-flex">
                            <div className="ms-auto">
                                <span className="text-success">Active</span>
                            </div>
                        </div>
                        <div className="pat-info-left">
                            <div className="patient-img">
                                <a href="/patient-profile/">
                                    <img src="/assets/img/cus1.png" className="img-fluid" alt="User Image" />
                                </a>
                            </div>
                            <div className="pat-info-cont ">

                                <div className="co1-12 ">
                                    <div className="pat-name">
                                        <span className='text-dark '>Visiter Info : 👤 suresh
                                            <span className="useradd d-block">📞 9856743467</span>
                                            <span className="useradd d-block me-5 ">📍  SS Nagar</span>
                                            <span className="useradd d-block ">👤 Referred by: Sam</span>
                                            <span className="useradd d-block ">📧 Email:suresh@gmail.com</span>
                                        </span >
                                    </div>

                                </div>
                            </div>

                        </div>
                        <h6 className="text-dark pt-2">Property Info :</h6>

                        <td>
                            <table>
                                <tr>
                                    <td>
                                        <span className="btn btn-warning btn-sm fs_10 count_available">00</span>
                                    </td>
                                    <td> : Enquired</td>
                                    <td>&nbsp;</td>
                                    <td>
                                        <span className="btn btn-warning btn-sm fs_10 count_available">00</span>
                                    </td>
                                    <td> : Visited</td>
                                    <td>&nbsp;</td>
                                    <td>
                                        <span className="btn btn-warning btn-sm fs_10 count_available greenbgbdr">00</span>
                                    </td>
                                    <td> : Interested</td>
                                </tr>
                                <tr>
                                    <td>
                                        <span className="btn btn-warning btn-sm fs_10 count_available redbgbdr">00</span>
                                    </td>
                                    <td>:Not Interested</td>
                                    <td>&nbsp;</td>
                                    <td>
                                        <span className="btn btn-warning btn-sm fs_10 count_available yellowbgbdr">00</span>
                                    </td>
                                    <td>:Hold</td>
                                    <td>&nbsp;</td>
                                    <td>
                                        <span className="btn btn-warning btn-sm fs_10 count_available bluebgbdr">00</span>
                                    </td>
                                    <td>:Booked</td>
                                </tr>
                            </table>
                        </td>

                        <div className="status-col">
                            <div className="status-btn">
                                {/* <a href="#" className="btn success"><i><img src="assets/img/icon-checkmark.svg" alt=""/></i>Confirm</a> */}
                                <a href="#" className="btn btn-success">View</a>
                            </div>
                            <div className="status-btn">
                                <a href="#" className="btn btn-danger view-eye">Delete</a>
                            </div>
                            <div className="status-btn">
                                <a href="#" className="btn btn-warning text-dark print">Lead : 0</a>
                            </div>
                        </div>




                    </Link>

                </div>
                <div className="patient-widget p-2">
                    <Link to="/mob/admin/realestatemang/visiters/addvisit" data-discover="true">

                        <div className="patient-top-details d-flex">
                            <div className="ms-auto">
                                <span className="text-danger">In-Active</span>
                            </div>
                        </div>
                        <div className="pat-info-left">
                            <div className="patient-img">
                                <a href="/patient-profile/">
                                    <img src="/assets/img/cus1.png" className="img-fluid" alt="User Image" />
                                </a>
                            </div>
                            <div className="pat-info-cont ">

                                <div className="co1-12 ">
                                    <div className="pat-name">
                                        <span className='text-dark '>Visiter Info : 👤 suresh
                                            <span className="useradd d-block">📞 9856743467</span>
                                            <span className="useradd d-block me-5 ">📍  SS Nagar</span>
                                            <span className="useradd d-block ">👤 Referred by: Sam</span>
                                            <span className="useradd d-block ">📧 Email:suresh@gmail.com</span>
                                        </span >
                                    </div>

                                </div>
                            </div>

                        </div>
                        <div className="status-col">
                            <div className="status-btn">
                                {/* <a href="#" className="btn success"><i><img src="assets/img/icon-checkmark.svg" alt=""/></i>Confirm</a> */}
                                <a href="#" className="btn btn-success">View</a>
                            </div>
                            <div className="status-btn">
                                <a href="#" className="btn btn-danger view-eye">Delete</a>
                            </div>
                            <div className="status-btn">
                                <a href="#" className="btn btn-warning text-dark print">Lead : 0</a>
                            </div>
                        </div>
                    </Link>

                </div>
                <div className="patient-widget p-2 border border-success  " style={{ borderStyle: "solid", boxShadow: "0 0 0 .1rem rgba(17, 167, 62, 0.73)" }}>
                    <Link to="/mob/admin/realestatemang/visiters/addvisit" data-discover="true">

                        <div className="patient-top-details d-flex">
                            <div className="ms-auto">
                                <span className="text-success">Active</span>
                            </div>
                        </div>
                        <div className="pat-info-left">
                            <div className="patient-img">
                                <a href="/patient-profile/">
                                    <img src="/assets/img/cus1.png" className="img-fluid" alt="User Image" />
                                </a>
                            </div>
                            <div className="pat-info-cont ">

                                <div className="co1-12 ">
                                    <div className="pat-name">
                                        <span className='text-dark '>Visiter Info : 👤 suresh
                                            <span className="useradd d-block">📞 9856743467</span>
                                            <span className="useradd d-block me-5 ">📍  SS Nagar</span>
                                            <span className="useradd d-block ">👤 Referred by: Sam</span>
                                            <span className="useradd d-block ">📧 Email:suresh@gmail.com</span>
                                        </span >
                                    </div>

                                </div>
                            </div>

                        </div>
                        <h6 className="text-dark pt-2">Property Info :</h6>

                        <td>
                            <table>
                                <tr>

                                    <td>
                                        <span className="btn btn-warning btn-sm fs_10 count_available">00</span>
                                    </td>
                                    <td> : Enquired</td>
                                    <td>&nbsp;</td>
                                    <td>
                                        <span className="btn btn-warning btn-sm fs_10 count_available">00</span>
                                    </td>
                                    <td> : Visited</td><td>&nbsp;</td>
                                    <td>
                                        <span className="btn btn-warning btn-sm fs_10 count_available greenbgbdr">00</span>
                                    </td><td> : Interested</td>
                                </tr>
                                <tr>
                                    <td>
                                        <span className="btn btn-warning btn-sm fs_10 count_available redbgbdr">00</span>
                                    </td><td>:Not Interested</td>
                                    <td>&nbsp;</td><td>
                                        <span className="btn btn-warning btn-sm fs_10 count_available yellowbgbdr">00</span>
                                    </td><td>:Hold</td><td>&nbsp;</td>
                                    <td><span className="btn btn-warning btn-sm fs_10 count_available bluebgbdr">00</span>
                                    </td><td>:Booked</td>
                                </tr>
                            </table>
                        </td>



                        <div className="status-col">
                            <div className="status-btn">
                                {/* <a href="#" className="btn success"><i><img src="assets/img/icon-checkmark.svg" alt=""/></i>Confirm</a> */}
                                <a href="#" className="btn btn-success">View</a>
                            </div>
                            <div className="status-btn">
                                <a href="#" className="btn btn-danger view-eye">Delete</a>
                            </div>
                            <div className="status-btn">
                                <a href="#" className="btn btn-warning text-dark print">Lead : 0</a>
                            </div>
                        </div>
                    </Link>

                </div>
                <div className="patient-widget p-2   " >
                    <Link to="/mob/admin/realestatemang/visiters/addvisit" data-discover="true">

                        <div className="patient-top-details d-flex">
                            <div className="ms-auto">
                                <span className="text-danger"> In-Active</span>
                            </div>
                        </div>
                        <div className="pat-info-left">
                            <div className="patient-img">
                                <a href="/patient-profile/">
                                    <img src="/assets/img/cus1.png" className="img-fluid" alt="User Image" />
                                </a>
                            </div>
                            <div className="pat-info-cont ">

                                <div className="co1-12 ">
                                    <div className="pat-name">
                                        <span className='text-dark '>Visiter Info : 👤 suresh
                                            <span className="useradd d-block">📞 9856743467</span>
                                            <span className="useradd d-block me-5 ">📍  SS Nagar</span>
                                            <span className="useradd d-block ">👤 Referred by: Sam</span>
                                            <span className="useradd d-block ">📧 Email:suresh@gmail.com</span>
                                        </span >
                                    </div>

                                </div>
                            </div>

                        </div>



                        <div className="status-col">
                            <div className="status-btn">
                                {/* <a href="#" className="btn success"><i><img src="assets/img/icon-checkmark.svg" alt=""/></i>Confirm</a> */}
                                <a href="#" className="btn btn-success">View</a>
                            </div>
                            <div className="status-btn">
                                <a href="#" className="btn btn-danger view-eye">Delete</a>
                            </div>
                            <div className="status-btn">
                                <a href="#" className="btn btn-warning text-dark print">Lead : 0</a>
                            </div>
                        </div>
                    </Link>

                </div>
                <div className="patient-widget p-2 border border-success  " style={{ borderStyle: "solid", boxShadow: "0 0 0 .1rem rgba(17, 167, 62, 0.73)" }}>
                    <Link to="/mob/admin/realestatemang/visiters/addvisit" data-discover="true">

                        <div className="patient-top-details d-flex">
                            <div className="ms-auto">
                                <span className="text-success">Active</span>
                            </div>
                        </div>
                        <div className="pat-info-left">
                            <div className="patient-img">
                                <a href="/patient-profile/">
                                    <img src="/assets/img/cus1.png" className="img-fluid" alt="User Image" />
                                </a>
                            </div>
                            <div className="pat-info-cont ">
                                {/* <h4 className="pat-name"><a href="/patient-profile/">Suresh</a></h4>
                                <div className="patient-details-col  ">
                                    <span className='me-5 text-dark'>Plot No : 12<br />Price : 140000</span>
                                    <span className='me-5 text-dark '>SQ.FT-3321</span>
                                </div> */}
                                <div className="co1-12 ">
                                    <div className="pat-name">
                                        <span className='text-dark '>Visiter Info : 👤 suresh
                                            <span className="useradd d-block">📞 9856743467</span>
                                            <span className="useradd d-block me-5 ">📍  SS Nagar</span>
                                            <span className="useradd d-block ">👤 Referred by: Sam</span>
                                            <span className="useradd d-block ">📧 Email:suresh@gmail.com</span>
                                        </span >
                                    </div>


                                </div>


                            </div>


                        </div>
                        <h6 className="text-dark pt-2">Property Info :</h6>

                        <td>
                            <table>
                                <tr>

                                    <td>
                                        <span className="btn btn-warning btn-sm fs_10 count_available">00</span>
                                    </td>
                                    <td> : Enquired</td>
                                    <td>&nbsp;</td>
                                    <td>
                                        <span className="btn btn-warning btn-sm fs_10 count_available">00</span>
                                    </td>
                                    <td> : Visited</td><td>&nbsp;</td>
                                    <td>
                                        <span className="btn btn-warning btn-sm fs_10 count_available greenbgbdr">00</span>
                                    </td><td> : Interested</td>
                                </tr>
                                <tr>
                                    <td>
                                        <span className="btn btn-warning btn-sm fs_10 count_available redbgbdr">00</span>
                                    </td><td>:Not Interested</td>
                                    <td>&nbsp;</td><td>
                                        <span className="btn btn-warning btn-sm fs_10 count_available yellowbgbdr">00</span>
                                    </td><td>:Hold</td><td>&nbsp;</td>
                                    <td><span className="btn btn-warning btn-sm fs_10 count_available bluebgbdr">00</span>
                                    </td><td>:Booked</td>
                                </tr>
                            </table>
                        </td>

                        <div className="status-col">
                            <div className="status-btn">
                                {/* <a href="#" className="btn success"><i><img src="assets/img/icon-checkmark.svg" alt=""/></i>Confirm</a> */}
                                <a href="#" className="btn btn-success">View</a>
                            </div>
                            <div className="status-btn">
                                <a href="#" className="btn btn-danger view-eye">Delete</a>
                            </div>
                            <div className="status-btn">
                                <a href="#" className="btn btn-warning text-dark print">Lead : 0</a>
                            </div>
                        </div>
                    </Link>

                </div>


            </div>
            <Footer />
        </div>

    )
}

export default Listvisit
