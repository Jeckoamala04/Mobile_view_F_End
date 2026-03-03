import React from 'react'
import Header from '../../../include/Header'
import Footer from '../../../include/Footer'
import { Link } from 'react-router-dom'

function Viewexpenses() {
  return (
    <div>
      <Header />


      <div className="page-content pt-0 p-2 mt-5">
        <div className="container">
          {/* <!-- Top title col --> */}
          <div className="search-tag ">
            <div className="top-title">
              <div className="left">

                <div className="text-col mt-4">
                  <h5>View Expenses</h5>
                  <Link to="/admin/realestatemang/finance/menu"><span>finance </span></Link><span>/ Viewexpenses</span>
                </div>
              </div>
            </div>
          </div>
          {/* <!-- /Top title col --> */}

          <div className="row mt-1">
            <div className="col-6">
              <h6> Expenses Details</h6>
            </div>
            <div className="col-6">
              <span className="d-flex justify-content-end gap-2">
                <Link to="/admin/realestatemang/finance/expenses/addexpenses" data-discover="true">
                  <button className="btn btn-info btn-sm fs_12 mr10 fontwhite">
                    <i className="fas fa-trash"></i>Add expenses</button>
                </Link>
              </span>
            </div>
          </div>
          <form>
            <div className="row  pb-3 pt-3 g-3"> {/* Added g-3 for spacing */}
              <div className="col-5">
                <div>
                  <label htmlFor="p_plotno" className="form-label fs_12">
                    <b>மாதம் (Month)</b>
                  </label>
                  <input type="month" className="form-control fs_12" id="p_plotno" name="p_plotno" />
                </div>


              </div>
              <div className="col-5">
                <label htmlFor="plotstatus" className="form-label fs_12">
                  <b>நிலை(Status)</b>
                </label>
                <select className="form-control" id="status" name="status">
                  <option value="0">தேர்ந்தெடுக்கவும் (Select)</option>
                  <option value="1">Available</option>
                  <option value="2">Hold</option>
                  <option value="3">Booked</option>
                  <option value="4">Not for Sale</option>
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

              <div className="patient-widget">
                <Link to="/admin/realestatemang/finance/expenses/addexpenses" data-discover="true">

                  <div className="patient-top-details">
                    <div>
                      <span className='text-dark'>Client ID - PT0025</span>
                    </div>
                    <div>
                      <span className="text-success"> Income</span>
                    </div>
                  </div>
                  <div className="pat-info-left">


                    <div className="pat-info-cont">
                      <h4 className="pat-name text-dark">
                        Joan Gardner</h4>
                      <div className="patient-details-col">
                        <span className='text-dark' >3 January</span>
                        <span><strong className="text-success p-3">30,000</strong></span>

                      </div>

                    </div>


                  </div>
                </Link>
              </div>

              <div className="patient-widget">
                <Link to="/admin/realestatemang/finance/expenses/addexpenses" data-discover="true">

                  <div className="patient-top-details">
                    <div>
                      <span className='text-dark'>Client ID - PT0026</span>
                    </div>
                    <div>
                      <span className="text-danger"> Expenses</span>
                    </div>
                  </div>
                  <div className="pat-info-left">


                    <div className="pat-info-cont">
                      <h4 className="pat-name">
                        Joan Gardner</h4>
                      <div className="patient-details-col">
                        <span className='text-dark'>6 June</span>
                        <span><strong className="text-danger  p-3">60,000</strong></span>
                      </div>

                    </div>
                  </div>
                </Link>
              </div>
              <div className="patient-widget">
                <Link to="/admin/realestatemang/finance/expenses/addexpenses" data-discover="true">

                  <div className="patient-top-details">

                    <div>
                      <span className='text-dark'>Client ID - PT0027</span>
                    </div>
                    <div>
                      <span className="text-success">Income</span>
                    </div>
                  </div>
                  <div className="pat-info-left">


                    <div className="pat-info-cont">
                      <h4 className="pat-name"><a href="patient-profile.html">Robert Rhodes</a></h4>
                      <div className="patient-details-col">
                        <span className='text-dark'>7 August</span>
                        <span><strong className="text-success  p-3">80,900</strong></span>
                      </div>

                    </div>

                  </div>
                </Link>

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

export default Viewexpenses