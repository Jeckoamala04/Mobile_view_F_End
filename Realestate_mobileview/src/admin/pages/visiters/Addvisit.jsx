import React from 'react'
import Header from '../../include/Header'
import Footer from '../../include/Footer'


function Addvisit() {
  return (
    <div>
      <Header />
      <div className="tabs-animated-wrap mt-5 p-3">
        <div className="search-tag ">
          <div className="top-title">
            <div className="left">

              <div className="text-col mt-3">
                <h5>Add Visiter</h5>
                <span>visiters / Add Visiters</span>
              </div>
            </div>
          </div>
        </div>
        <div className="tabs">

          <div id="payment" className="page-content tab tab-active">

            <div className="setting-widget">
              <div className="widget-title">
                <h5>Add Visiters</h5>
              </div>
              <div className="list no-hairlines-md">
                <form>
                  <ul>

                    <li className="item-content item-input">
                      <div className="item-inner">
                        <div className="item-title item-label">கஸ்டமர் பெயர்  (Customer Name)  <span>*</span></div>
                        <div className="item-input-wrap">
                          <input className="form-control" type="text" />
                          <span className="input-clear-button"></span>
                        </div>
                      </div>
                    </li>
                    <li className="item-content item-input col-50 gender">
                      <div className="item-inner">
                        <div className="item-title item-label">
                        கைபேசி எண் (Mobile No) <span>*</span></div>
                        <div className="item-input-wrap">
                          <input className="form-control" type="text" placeholder="" />
                          <span className="input-clear-button"></span>
                        </div>
                      </div>
                    </li>
                    <li className="item-content item-input col-50 dob">
                      <div className="item-inner">
                        <div className="item-title item-label">(Plot No)<span>*</span></div>
                        <div className="item-input-wrap">
                          <input className="form-control" type="text" placeholder="" />
                          <span className="input-clear-button"></span>
                        </div>
                      </div>
                    </li>
                    <li className="item-content item-input">
                      <div className="item-inner">
                        <div className="item-title item-label">மாற்று கைபேசி எண் (Alternate Mobile No) <span>*</span></div>
                        <div className="item-input-wrap">
                          <input className="form-control" type="number" placeholder="" />
                          <span className="input-clear-button"></span>
                        </div>
                      </div>
                    </li>
                    <li className="item-content item-input col-50 gender">
                      <div className="item-inner">
                        <div className="item-title item-label">
                        முகவரி / இடம் (Address / Location)<span>*</span></div>
                        <div className="item-input-wrap">
                          <input className="form-control" type="text" placeholder="" />
                          <span className="input-clear-button"></span>
                        </div>
                      </div>
                    </li>
                    <li className="item-content item-input col-50 dob">
                      <div className="item-inner">
                        <div className="item-title item-label">மேற்குறிப்பிடப்பட்டவர் (Referred By)<span>*</span></div>
                        <div className="item-input-wrap">
                          <input className="form-control" type="text" placeholder="" />
                          <span className="input-clear-button"></span>
                        </div>
                      </div>
                    </li>
                    <li className="item-content item-input col-50 gender">
                      <div className="item-inner">
                        <div className="item-title item-label">
                        (Visit Day) <span>*</span></div>
                        <div className="item-input-wrap">
                          <input className="form-control" type="date" placeholder="" />
                          <span className="input-clear-button"></span>
                        </div>
                      </div>
                    </li>
                    <li className="item-content item-input col-50 dob">
                      <div className="item-inner">
                        <div className="item-title item-label">(Visit Time)<span>*</span></div>
                        <div className="item-input-wrap">
                          <input className="form-control" type="time" placeholder="" />
                          <span className="input-clear-button"></span>
                        </div>
                      </div>
                    </li>
                    
                    <li className="item-content item-input col-50 gender">
                      <div className="item-inner">
                        <div className="item-title item-label">(Property Name) <span>*</span></div>
                        <div className="item-input-wrap">
                          <input className="form-control" type="text" placeholder="" />
                          <span className="input-clear-button"></span>
                        </div>
                      </div>
                    </li>
                    <li className="item-content item-input col-50 dob">
                      <div className="item-inner">
                        <div className="item-title item-label">மின்னஞ்சல் (Email)<span>*</span></div>
                        <div className="item-input-wrap">
                          <input className="form-control" type="text" placeholder="" />
                          <span className="input-clear-button"></span>
                        </div>
                      </div>
                    </li>


                    <li className="item-content item-input">
                      <div className="item-inner">
                        <div className="item-title item-label">அடையாள ஆவணம் பதிவேற்றம் (Upload ID Proof) (PDF, JPG, PNG) <span>*</span></div>
                        <div className="item-input-wrap">
                          <input type="file" className="form-control" id="files" name="files[]" accept=".pdf, .jpg, .jpeg, .png" multiple />
                          <span className="input-clear-button"></span>
                        </div>
                      </div>
                    </li>
                    <li className="item-content item-input">
                      <div className="item-inner">
                        <div className="item-title item-label">புகைப்படம் பதிவேற்றம் (Upload Photo) <span>*</span></div>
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

export default Addvisit