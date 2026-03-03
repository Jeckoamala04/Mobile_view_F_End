import React from 'react'
import Header from '../../include/Header'
import Footer from '../../include/Footer'


function Addplot() {
  return (
    <div>
      <Header />
      <div className="tabs-animated-wrap mt-5 p-3">
        <div className="search-tag ">
          <div className="top-title">
            <div className="left">

              <div className="text-col mt-3">
                <h5>Add Plot</h5>
                <span>Plot / Add Plot</span>
              </div>
            </div>
          </div>
        </div>
        <div className="tabs">

          <div id="payment" className="page-content tab tab-active">

            <div className="setting-widget">
              <div className="widget-title">
                <h5>Add Plot</h5>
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
                        <div className="item-title item-label">பரப்பளவு (SQ.FT)<span>*</span></div>
                        <div className="item-input-wrap">
                          <input className="form-control" type="text" placeholder="" />
                          <span className="input-clear-button"></span>
                        </div>
                      </div>
                    </li>
                    <li className="item-content item-input col-50 gender">
                      <div className="item-inner">
                        <div className="item-title item-label">மனை எண் (Plot No.)<span>*</span></div>
                        <div className="item-input-wrap">
                          <input className="form-control" type="text" placeholder="" />
                          <span className="input-clear-button"></span>
                        </div>
                      </div>
                    </li>
                    <li className="item-content item-input col-50 dob">
                      <div className="item-inner">
                        <div className="item-title item-label">Block<span>*</span></div>
                        <div className="item-input-wrap">
                          <input className="form-control" type="text" placeholder="" />
                          <span className="input-clear-button"></span>
                        </div>
                      </div>
                    </li>




                    <li className="item-content item-input">
                      <div className="item-inner">
                        <div className="item-title item-label">எதிர்பார்க்கும் விலை(Expected Price)<span>*</span></div>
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
              <button className="btn btnsubmited  btn-primary text-sm py-2 px-4 bg-blue-500 text-white rounded-md">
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

export default Addplot