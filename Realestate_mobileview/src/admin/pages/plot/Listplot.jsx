import React from 'react'
import Footer from '../../include/Footer'
import { Link } from 'react-router-dom'
import Header from '../../include/Header'

function Listplot() {
    return (
        <div>
            < Header />


            <div className="page-content pt-0 p-2 mt-5">
                <div className="container">
                    {/* <!-- Top title col --> */}
                    <div className="search-tag ">
                        <div className="top-title">
                            <div className="left">

                                <div className="text-col mt-4">
                                    <h5>List Plot</h5>
                                    <span>Customer / list Plot</span>
                                </div>
                            </div>
                        </div>
                    </div>
                    {/* <!-- /Top title col --> */}

                    <div className="row mt-1">
                        <div className="col-6">
                            <h6> Plot Details</h6>
                        </div>
                        <div className="col-6">
                            <span className="d-flex justify-content-end gap-2">
                                <Link to="/admin/realestatemang/plot/addplot" data-discover="true">
                                    <button className="btn btn-info btn-sm fs_12 mr10 fontwhite">
                                        <i className="fas fa-trash"></i>Add Plots</button>
                                </Link>
                            </span>
                        </div>
                    </div>
                    <form>
                        <div className='row pt-2'>
                            <div className="col-12">
                                <label htmlFor="p_plotno" className="form-label fs_12">
                                    <b>சொத்து தலைப்பு(Plot Name)</b>
                                </label>
                                <select className="form-control" id="month" name="month">
                                    <option value="0">தேர்ந்தெடுக்கவும் (Select)</option>
                                    <option value="1">Mangala Anantham Nagar</option>
                                    <option value="2">Mangalam Nagar</option>

                                </select>
                            </div>
                        </div>

                        <div className="row  pb-3 pt-1 g-3"> {/* Added g-3 for spacing */}
                            <div className="col-5">
                                <label htmlFor="p_plotno" className="form-label fs_12">
                                    <b>Plot No</b>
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
                                <label htmlFor="plotstatus" className="form-label fs_12">
                                    <b>நிலை(Status)</b>
                                </label>
                                <select className="form-control" id="status" name="status">
                                    <option value="0">தேர்ந்தெடுக்கவும் (Select)</option>
                                    <option value="1">Booked</option>
                                    <option value="2">Available</option>
                                </select>
                            </div>
                            <div className="col-2 d-flex align-items-end">
                            <button type="submit" className="btn btn-primary btn-sm me-5 d-flex justify-content-center align-items-center">Filter</button>
                        </div>
                        </div>
                    </form>


                    {/* <!-- Patients --> */}
                    <div className="patients-list">

                        <div className="container">
                            <h6>Total Plots :222</h6>

                            <div className="patient-widget">
                                <Link to="/admin/realestatemang/plot/addplot" data-discover="true">

                                    <div className="patient-top-details">
                                        <div>
                                            <span className='text-dark'>Block - A</span>
                                        </div>
                                        <div>
                                            <span className="text-danger">Booked</span>
                                        </div>
                                    </div>
                                    <div className="pat-info-left">


                                        <div className="pat-info-cont">
                                            <h4 className="pat-name">
                                                Mangala Anantham Nagar</h4>
                                            <div className="patient-details-col">
                                                <span className='text-dark'>Plot No : 12<br />Buying Price : 140000<br/>Sale Price : $<br />Booked Info:👤 suresh<br />
                                                    📞 9856743467<br />
                                                    📍 ss nagar<br />
                                                    👤 Referred by: sam</span>

                                                <span className="text-dark  pb-1 p-3 fw-semibold">SQ.FT-3321</span>
                                            </div>

                                        </div>
                                    </div>

                                </Link>
                                <div className="status-col">
                                    <div className="status-btn">
                                        {/* <a href="#" className="btn success"><i><img src="assets/img/icon-checkmark.svg" alt=""/></i>Confirm</a> */}
                                        <a href="#" className="btn btn-success">View</a>
                                    </div>
                                    <div className="status-btn">
                                        <a href="#" className="btn btn-danger view-eye">Delete</a>
                                    </div>
                                    <div className="status-btn">
                                        <a href="#" className="btn btn-warning fw-semibold text-dark print">Lead : 0</a>
                                    </div>
                                </div>
                            </div>

                            <div className="patient-widget">
                                <Link to="/admin/realestatemang/plot/addplot" data-discover="true">

                                    <div className="patient-top-details">
                                        <div>
                                            <span className='text-dark'>Block - A</span>
                                        </div>
                                        <div>
                                            <span className="text-success">Available</span>
                                        </div>
                                    </div>
                                    <div className="pat-info-left">


                                        <div className="pat-info-cont">
                                            <h4 className="pat-name">
                                                Mangala Anantham Nagar</h4>
                                            <div className="patient-details-col">
                                                <span className='text-dark'>Plot No : 12<br />Buying Price : 140000<br/>Sale Price : $</span>

                                                <span className="text-dark fw-semibold pb-1 p-3">SQ.FT-3321</span>
                                            </div>

                                        </div>
                                    </div>

                                </Link>
                                <div className="status-col">
                                    <div className="status-btn">
                                        {/* <a href="#" className="btn success"><i><img src="assets/img/icon-checkmark.svg" alt=""/></i>Confirm</a> */}
                                        <a href="#" className="btn btn-success">View</a>
                                    </div>
                                    <div className="status-btn">
                                        <a href="#" className="btn btn-danger view-eye">Delete</a>
                                    </div>
                                    <div className="status-btn">
                                        <a href="#" className="btn btn-warning fw-semibold text-dark print">Lead : 0</a>
                                    </div>
                                </div>
                            </div>
                            <div className="patient-widget">
                                <Link to="/admin/realestatemang/plot/addplot" data-discover="true">

                                    <div className="patient-top-details">
                                        <div>
                                            <span className='text-dark'>Block - A</span>
                                        </div>
                                        <div>
                                            <span className="text-danger">Booked</span>
                                        </div>
                                    </div>
                                    <div className="pat-info-left">


                                        <div className="pat-info-cont">
                                            <h4 className="pat-name">
                                                Mangalam Nagar</h4>
                                                <div className="patient-details-col">
                                                <span className='text-dark'>Plot No : 12<br />Buying Price : 140000<br/>Sale Price : $<br />Booked Info:👤 suresh<br />
                                                    📞 9856743467<br />
                                                    📍 ss nagar<br />
                                                    👤 Referred by: sam</span>

                                                <span className="text-dark fw-semibold pb-1 p-3">SQ.FT-3321</span>
                                            </div>

                                        </div>
                                    </div>

                                </Link>
                                <div className="status-col">
                                    <div className="status-btn">
                                        {/* <a href="#" className="btn success"><i><img src="assets/img/icon-checkmark.svg" alt=""/></i>Confirm</a> */}
                                        <a href="#" className="btn btn-success">View</a>
                                    </div>
                                    <div className="status-btn">
                                        <a href="#" className="btn btn-danger view-eye">Delete</a>
                                    </div>
                                    <div className="status-btn">
                                        <a href="#" className="btn btn-warning fw-semibold text-dark print">Lead : 0</a>
                                    </div>
                                </div>
                            </div>

                            <div className="patient-widget">
                                <Link to="/admin/realestatemang/plot/addplot" data-discover="true">

                                    <div className="patient-top-details">
                                        <div>
                                            <span className='text-dark'>Block - A</span>
                                        </div>
                                        <div>
                                            <span className="text-success">Available</span>
                                        </div>
                                    </div>
                                    <div className="pat-info-left">


                                        <div className="pat-info-cont">
                                            <h4 className="pat-name">
                                                Mangala Anantham Nagar</h4>
                                            <div className="patient-details-col">
                                                <span className='text-dark'>Plot No : 12<br />Buying Price : 140000<br/>Sale Price : $</span>

                                                <span className="text-dark fw-semibold pb-1 p-3">SQ.FT-3321</span>
                                            </div>

                                        </div>
                                    </div>

                                </Link>
                                <div className="status-col">
                                    <div className="status-btn">
                                        {/* <a href="#" className="btn success"><i><img src="assets/img/icon-checkmark.svg" alt=""/></i>Confirm</a> */}
                                        <a href="#" className="btn btn-success">View</a>
                                    </div>
                                    <div className="status-btn">
                                        <a href="#" className="btn btn-danger view-eye">Delete</a>
                                    </div>
                                    <div className="status-btn">
                                        <a href="#" className="btn btn-warning text-dark fw-semibold print">Lead : 0</a>
                                    </div>
                                </div>
                            </div>

                        </div>
                    </div>
                    {/* <!-- /Patients -->	 */}

                </div>
            </div>
            <Footer />
        </div>
    )
}

export default Listplot