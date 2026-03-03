import React from 'react'
import Header from '../../../include/Header'
import Footer from '../../../include/Footer'
import { Link } from 'react-router-dom'

function Listemployee() {
    return (
        <div>
            <Header />


            <div className="page-content pt-0 p-2 mt-5">
                <div className='container'>

                    {/* <!-- Top title col --> */}
                    <div className="search-tag ">
                        <div className="top-title">
                            <div className="left">

                                <div className="text-col mt-4">
                                    <h5>List Employee</h5>
                                    <span>setting / List Employee</span>
                                </div>
                            </div>
                        </div>
                    </div>
                    {/* <!-- /Top title col --> */}

                    <div className="row mt-1">
                        <div className="col-6">
                            <h6>Employee Details</h6>
                        </div>
                        <div className="col-6">
                            <span className="d-flex justify-content-end gap-2">
                                <Link to="/admin/realestatemang/setting/employeemang/addemployee" data-discover="true">
                                    <button className="btn btn-info btn-sm fs_12 mr10 fontwhite">
                                        <i className="fas fa-trash"></i>Add Employee</button>
                                </Link>
                            </span>
                        </div>
                    </div>
                    <form>
                    <div className='row pt-2'>
                        <div className="col-12">
                            <label htmlFor="p_plotno" className="form-label fs_12">
                                <b>ஊழியர் பெயர்(Employee Name)</b>
                            </label>
                            <input type="text" className="form-control fs_12"  />

                        </div>
                    </div>

                    <div className="row  pb-3 pt-1 g-3"> {/* Added g-3 for spacing */}
                        <div className="col-5">
                            <label htmlFor="p_plotno" className="form-label fs_12">
                                <b> நிலை(Status)</b>
                            </label>
                            <select className="form-control" id="month" name="month">
                                <option value="0">தேர்ந்தெடுக்கவும் (Select)</option>
                                <option value="1">Active</option>
                                <option value="2">In-Active</option>
                                <option value="2">Pending</option>
                                <option value="2">Suspended</option>



                            </select>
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
                                <b> பதவி(Role)</b>
                            </label>
                          <input type="text" className="form-control fs_12"  />

                            
                        </div>
                        <div className="col-2 d-flex align-items-end">
                            <button type="submit" className="btn btn-primary btn-sm me-5 d-flex justify-content-center align-items-center">Filter</button>
                        </div>
                    </div>
                </form>


                    {/* <!-- Patients --> */}
                    <div className="patients-list ">

                        <div className="container">

                            <div className="patient-widget">
                                <Link to="/admin/realestatemang/setting/employeemang/addemployee" data-discover="true">

                                    <div className="patient-top-details">
                                        <div>
                                            <span className='text-dark small text-muted'>Joining Date : 12/4/2024</span>
                                        </div>
                                        <div>
                                            <span className="text-success"> Active</span>
                                        </div>
                                    </div>
                                    <div className="pat-info-left">


                                        <div className="pat-info-cont">
                                            <h4 className="pat-name text-dark">
                                                Joan Gardner</h4>
                                            <div className="patient-details-col">
                                                <span className='text-dark' >Role : Manager</span>
                                                <span><strong className="text-success  p-3">30,000</strong></span>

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
                                        <a href="#" className="btn  print btn-primary ">Print</a>
                                    </div>
                                </div>
                            </div>

                            <div className="patient-widget">
                                <Link to="/admin/realestatemang/setting/employeemang/addemployee" data-discover="true">

                                    <div className="patient-top-details">
                                        <div>
                                            <span className='text-dark small text-muted'>Joining Date : 12/4/2024</span>
                                        </div>
                                        <div>
                                            <span className="text-success"> Active</span>
                                        </div>
                                    </div>
                                    <div className="pat-info-left">


                                        <div className="pat-info-cont">
                                            <h4 className="pat-name text-dark">
                                                Joan Gardner</h4>
                                            <div className="patient-details-col">
                                                <span className='text-dark' >Role : Manager</span>
                                                <span><strong className="text-success  p-3">30,000</strong></span>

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
                                        <a href="#" className="btn  print btn-primary ">Print</a>
                                    </div>
                                </div>
                            </div>
                            <div className="patient-widget">
                                <Link to="/admin/realestatemang/setting/employeemang/addemployee" data-discover="true">

                                    <div className="patient-top-details">
                                        <div>
                                            <span className='text-dark small text-muted'>Joining Date : 12/4/2024</span>
                                        </div>
                                        <div>
                                            <span className="text-success"> Active</span>
                                        </div>
                                    </div>
                                    <div className="pat-info-left">


                                        <div className="pat-info-cont">
                                            <h4 className="pat-name text-dark">
                                                Joan Gardner</h4>
                                            <div className="patient-details-col">
                                                <span className='text-dark' >Role : Manager</span>
                                                <span><strong className="text-success  p-3">30,000</strong></span>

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
                                        <a href="#" className="btn  print btn-primary ">Print</a>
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

export default Listemployee