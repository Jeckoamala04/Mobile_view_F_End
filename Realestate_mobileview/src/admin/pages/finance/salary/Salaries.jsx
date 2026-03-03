import React from 'react'
import Header from '../../../include/Header'
import Footer from '../../../include/Footer'
import { Link } from 'react-router-dom'



function Salaries() {
  return (
    <div>
      <Header />
      <div className="tabs-animated-wrap mt-5 p-3">
        <div className="search-tag ">
          <div className="top-title">
            <div className="left">

              <div className="text-col mt-3">
                <h5>Salaries</h5>
                <Link to="/admin/realestatemang/finance/menu"><span>finance </span></Link><span>/ Salaries</span>
              </div>
            </div>
          </div>
        </div>
        <div className="tabs">

          <div id="payment" className="page-content tab tab-active">

            <div className="setting-widget">
              <div className="widget-title">
                <h5> View Employee Salaries</h5>
              </div>
              <div className="list no-hairlines-md">
                <form>
                  <ul>

                    <li className="item-content item-input">
                      <div className="item-inner">
                        <div className="item-title item-label">பணியாளர் பெயர் (Employee Name)  <span>*</span></div>
                        <div className="item-input-wrap">
                          <input className="form-control" type="text" />
                          <span className="input-clear-button"></span>
                        </div>
                      </div>
                    </li>
                    <li className="item-content item-input">
                      <div className="item-inner">
                        <div className="item-title item-label">மாதம் & வருடம் (Month & Year)<span>*</span></div>
                        <div className="item-input-wrap">
                          <input className="form-control" type="month" placeholder="" />
                          <span className="input-clear-button"></span>
                        </div>
                      </div>
                    </li>
                    <li className="item-content item-input col-50 gender">
                      <div className="item-inner">
                        <div className="item-title item-label">கழித்தல் (Deduction)<span>*</span></div>
                        <div className="item-input-wrap">
                          <input className="form-control" type="text" placeholder="" />
                          <span className="input-clear-button"></span>
                        </div>
                      </div>
                    </li>
                    <li className="item-content item-input col-50 dob">
                      <div className="item-inner">
                        <div className="item-title item-label">நிலை (status)<span>*</span></div>
                        <div className="item-input-wrap">
                          <input className="form-control" type="text" placeholder="" />
                          <span className="input-clear-button"></span>
                        </div>
                      </div>
                    </li>
                    <li className="item-content item-input col-50 gender">
                      <div className="item-inner">
                        <div className="item-title item-label">
                        கட்டண முறை (payment Mode)<span>*</span></div>
                        <div className="item-input-wrap">
                          <select className="form-control" id="plotstatus" name="plotstatus">
                            <option value="0">தேர்ந்தெடுக்கவும் (Select)</option>
                            <option value="1">Available</option>
                            <option value="2">Hold</option>
                            <option value="3">Booked</option>
                            <option value="4">Not for Sale</option>
                          </select>
                        </div>
                      </div>
                    </li>
                    <li className="item-content item-input col-50 dob">
                      <div className="item-inner">
                        <div className="item-title item-label">நிகர ஊதியம் (Net Pay)<span>*</span></div>
                        <div className="item-input-wrap">
                          <select className="form-control" id="plotstatus" name="plotstatus">
                            <option value="0">தேர்ந்தெடுக்கவும் (Select)</option>
                            <option value="1">Cash</option>
                            <option value="2">Bank Transfer</option>
                            <option value="3">Cheque</option>
                            <option value="4">Online</option>
                          </select>
                        </div>
                      </div>
                    </li>
                    <li className="item-content item-input col-50 gender">
                      <div className="item-inner">
                        <div className="item-title item-label">மொத்த ஊதியம் (Gross Pay)<span>*</span></div>
                        <div className="item-input-wrap">
                          <select className="form-control" id="plotstatus" name="plotstatus">
                            <option value="0">தேர்ந்தெடுக்கவும் (Select)</option>
                            <option value="1">Cash</option>
                            <option value="2">Bank Transfer</option>
                            <option value="3">Cheque</option>
                            <option value="4">Online</option>
                          </select>
                        </div>
                      </div>
                    </li>
                    <li className="item-content item-input col-50 dob">
                      <div className="item-inner">
                        <div className="item-title item-label">அடிப்படை சம்பளம் (Basic Salary) <span>*</span></div>
                        <div className="item-input-wrap">
                          <select className="form-control" id="plotstatus" name="plotstatus">
                            <option value="0">தேர்ந்தெடுக்கவும் (Select)</option>
                            <option value="2">Received</option>
                            <option value="3">Pending</option>

                          </select>
                        </div>
                      </div>
                    </li>
                    <li className="item-content item-input col-50 gender">
                      <div className="item-inner">
                        <div className="item-title item-label">பரிவர்த்தனை ஐடி (Total Salary)<span>*</span></div>
                        <div className="item-input-wrap">
                          <input className="form-control" type="text" placeholder="" />
                          <span className="input-clear-button"></span>
                        </div>
                      </div>
                    </li>
                    <li className="item-content item-input col-50 dob">
                      <div className="item-inner">
                        <div className="item-title item-label">கிராண்ட் டோட்டல் (Grand Total)<span>*</span></div>
                        <div className="item-input-wrap">
                          <input className="form-control" type="text" placeholder="" />
                          <span className="input-clear-button"></span>
                        </div>
                      </div>
                    </li>


                    <li className="item-content item-input">
                      <div className="item-inner">
                        <div className="item-title item-label">வாடகை உதவி கொடுப்பணம் (Housing Rent Allowance)<span>*</span></div>
                        <div className="item-input-wrap">
                          <input className="form-control" type="text" />
                          <span className="input-clear-button"></span>
                        </div>
                      </div>
                    </li>

                    <li className="item-content item-input ">
                      <div className="item-inner">
                        <div className="item-title item-label">பரிவர்த்தனை ஐடி (Transaction ID) <span>*</span></div>
                        <div className="item-input-wrap">
                          <input type="text" className="form-control" id="otherInfo" name="otherInfo" rows="2" />
                        </div>
                      </div>
                    </li>



                  </ul>
                  <div style={{ display: "flex", justifyContent: "space-between", width: "100%", padding: "10px" }}>
                    {/* Delete Button (Aligned to Start) */}
                    <div style={{ flex: 1, display: "flex", justifyContent: "flex-start" }}>
                      <a href="/invoice-view/" className="btn"
                        style={{ backgroundColor: "red", color: "white", textAlign: "center", width: "60px", padding: "25px" }}>
                        Delete
                      </a>
                    </div>

                    {/* View Button (Aligned to End) */}
                    <div style={{ flex: 1, display: "flex", justifyContent: "flex-end" }}>
                      <a href="/invoice-view/" className="btn "
                        style={{ backgroundColor: "yellow", color: "black", textAlign: "center", width: "50px", padding: "25px", }}>
                        View
                      </a>
                    </div>
                  </div>


                </form>
              </div>
            </div>



            
            <div className="flex justify-center p-4">
    <button className=" btn btnsubmited  btn-primary text-sm py-2 px-4 bg-blue-500 text-white rounded-md">
      Submit
    </button>
  </div>
          </div>

        </div>
      </div>
      <Footer />
    </div>
  )
}

export default Salaries