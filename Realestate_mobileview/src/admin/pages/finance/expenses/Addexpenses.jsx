import React from 'react'
import Header from '../../../include/Header'
import Footer from '../../../include/Footer'
import { Link } from 'react-router-dom'



function Addexpenses() {
  return (
    <div>
      <Header />
      <div className="tabs-animated-wrap mt-5 p-3 ">
        <div className="search-tag ">
          <div className="top-title">
            <div className="left">

              <div className="text-col mt-3">
                <h5>Add Expenses</h5>
                <Link to="/admin/realestatemang/finance/menu"><span>finance </span></Link><span>/ Addexpences</span>
              </div>
            </div>
          </div>
        </div>
        <div className="tabs ">

          <div id="payment" className="page-content tab tab-active">

            <div className="setting-widget">
              <div className="widget-title">
                <h5>Add Expenses</h5>
              </div>
              <div className="list no-hairlines-md">
                <form>
                  <ul>

                    <li className="item-content item-input">
                      <div className="item-inner">
                        <div className="item-title item-label">பயன்பாடுகள் / தலைப்பு (Utilities / Title)  <span>*</span></div>
                        <div className="item-input-wrap">
                          <input className="form-control" type="text" />
                          <span className="input-clear-button"></span>
                        </div>
                      </div>
                    </li>
                    <li className="item-content item-input">
                      <div className="item-inner">
                        <div className="item-title item-label">செலவு தேதி (expenses Date)<span>*</span></div>
                        <div className="item-input-wrap">
                          <input className="form-control" type="date" placeholder="" />
                          <span className="input-clear-button"></span>
                        </div>
                      </div>
                    </li>
                    <li className="item-content item-input col-50 gender">
                      <div className="item-inner">
                        <div className="item-title item-label">பரிவர்த்தனை ஐடி (Transaction ID)<span>*</span></div>
                        <div className="item-input-wrap">
                          <input className="form-control" type="text" placeholder="" />
                          <span className="input-clear-button"></span>
                        </div>
                      </div>
                    </li>
                    <li className="item-content item-input col-50 dob">
                      <div className="item-inner">
                        <div className="item-title item-label">செலுத்தப்பட்டது (Paid To)<span>*</span></div>
                        <div className="item-input-wrap">
                          <input className="form-control" type="text" placeholder="" />
                          <span className="input-clear-button"></span>
                        </div>
                      </div>
                    </li>
                    <li className="item-content item-input col-50 gender">
                      <div className="item-inner">
                        <div className="item-title item-label">வகை (Category)<span>*</span></div>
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
                        <div className="item-title item-label">தொகை (Amount)<span>*</span></div>
                        <div className="item-input-wrap">
                          <input className="form-control" type="number" placeholder="" />
                          <span className="input-clear-button"></span>
                        </div>
                      </div>
                    </li>
                    <li className="item-content item-input col-50 gender">
                      <div className="item-inner">
                        <div className="item-title item-label">தொகை முறை (Amount Method)*<span>*</span></div>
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
                        <div className="item-title item-label">நிலை (status) <span>*</span></div>
                        <div className="item-input-wrap">
                          <select className="form-control" id="plotstatus" name="plotstatus">
                            <option value="0">தேர்ந்தெடுக்கவும் (Select)</option>
                            <option value="2">Received</option>
                            <option value="3">Pending</option>

                          </select>
                        </div>
                      </div>
                    </li>


                    <li className="item-content item-input">
                      <div className="item-inner">
                        <div className="item-title item-label">விலைப்பட்டியல் / பில் எண் (Invoice / Bill No) <span>*</span></div>
                        <div className="item-input-wrap">
                          <input className="form-control" type="text" />
                          <span className="input-clear-button"></span>
                        </div>
                      </div>
                    </li>
                    <li className="item-content item-input">
                      <div className="item-inner">
                        <div className="item-title item-label">Attachment (File Upload - Invoice, Receipts) <span>*</span></div>
                        <div className="item-input-wrap">
                          <input type="file" className="form-control" id="files" name="files[]" accept=".pdf, .jpg, .jpeg, .png" multiple />
                          <span className="input-clear-button"></span>
                        </div>
                      </div>
                    </li>
                    <li className="item-content item-input ">
                      <div className="item-inner">
                        <div className="item-title item-label">கருத்துக்கள் (Remarks) <span>*</span></div>
                        <div className="item-input-wrap">
                          <textarea className="form-control" id="otherInfo" name="otherInfo" rows="2"></textarea>
                        </div>
                      </div>
                    </li>

                  </ul>
                </form>
              </div>
            </div>



            <div className="flex justify-center p-4">
              <button className="btn btnsubmited btn-primary text-sm py-2 px-4 bg-blue-500 text-white rounded-md">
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

export default Addexpenses