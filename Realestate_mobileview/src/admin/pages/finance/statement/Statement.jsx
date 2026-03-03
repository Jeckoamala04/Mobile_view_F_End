import React from 'react'
import Header from '../../../include/Header'
import Footer from '../../../include/Footer'
import { Link } from 'react-router-dom';


function Statement() {

    function handlePrint() {
        window.print();
    }
    return (
        <div>
            <Header />
            <div className="search-tag mt-5">
                <div className="top-title">
                    <div className="left">

                        <div className="text-col mt-3 p-2">
                            <h5>Statement</h5>
                          <Link to="/admin/realestatemang/finance/menu"><span>finance /</span> </Link><span> Statement</span>
                        </div>
                    </div>
                </div>
            </div>
            <div className="top-title">

                <div className="page-content invoices">

                    <div className="block">

                        {/* <!-- Invoices --> */}
                        <div className="invoices">

                            <div className="container">
                                <div className="item-inner pb-3">
                                    <div className="item-title item-label">Month  <span className='text-danger'>*</span></div>
                                    <div className="item-input-wrap">
                                        <input className="form-control" type="month" />
                                        <span className="input-clear-button"></span>
                                    </div>
                                </div>

                                <div className="patient-widget">
                                    <div className="patient-top-details">
                                        <div>
                                            <span className="invoice-id">#INV-0010</span>
                                        </div>
                                        <div>
                                            <span className="date-col text-danger">Expenses</span>
                                        </div>
                                    </div>
                                    <div className="invoice-widget">
                                        <div className="pat-info-left">

                                            <div className="pat-info-cont">
                                                <h4 className="pat-name"><a href="#">Michelle Fairfax</a></h4>
                                                <div className="patient-details-col">
                                                    <span>3 March</span>
                                                </div>
                                            </div>
                                        </div>
                                        <div className="pat-info-right">
                                            <div className="price text-danger "><strong>$450</strong></div>
                                            <div className="view-btn">
                                                <a href="/invoice-view/" className="btn">View</a>
                                            </div>
                                        </div>
                                    </div>
                                </div>

                                <div className="patient-widget">
                                    <div className="patient-top-details">
                                        <div>
                                            <span className="invoice-id">#INV-0010</span>
                                        </div>
                                        <div>
                                            <span className="date-col text-danger">  Expenses</span>
                                        </div>
                                    </div>
                                    <div className="invoice-widget">
                                        <div className="pat-info-left">

                                            <div className="pat-info-cont">
                                                <h4 className="pat-name"><a href="#">Michelle Fairfax</a></h4>
                                                <div className="patient-details-col">
                                                    <span>9 June</span>
                                                </div>
                                            </div>
                                        </div>
                                        <div className="pat-info-right">
                                            <div className="price text-danger "><strong>$450</strong></div>
                                            <div className="view-btn">
                                                <a href="/invoice-view/" className="btn">View</a>
                                            </div>
                                        </div>
                                    </div>
                                </div>

                                <div className="patient-widget">
                                    <div className="patient-top-details">
                                        <div>
                                            <span className="invoice-id">#INV-0010</span>
                                        </div>
                                        <div>
                                            <span className="date-col text-success"> Income</span>
                                        </div>
                                    </div>
                                    <div className="invoice-widget">
                                        <div className="pat-info-left">

                                            <div className="pat-info-cont">
                                                <h4 className="pat-name"><a href="#">Michelle Fairfax</a></h4>
                                                <div className="patient-details-col">
                                                    <span>9 December</span>
                                                </div>
                                            </div>
                                        </div>
                                        <div className="pat-info-right">
                                            <div className="price text-success "><strong>$450</strong></div>
                                            <div className="view-btn">
                                                <a href="/invoice-view/" className="btn">View</a>
                                            </div>
                                        </div>
                                    </div>
                                </div>

                                <div className="patient-widget">
                                    <div className="patient-top-details">
                                        <div>
                                            <span className="invoice-id">#INV-0010</span>
                                        </div>
                                        <div>
                                            <span className="date-col text-success">Income</span>
                                        </div>
                                    </div>
                                    <div className="invoice-widget">
                                        <div className="pat-info-left">

                                            <div className="pat-info-cont">
                                                <h4 className="pat-name"><a href="#">Michelle Fairfax</a></h4>
                                                <div className="patient-details-col">
                                                    <span>12 August</span>
                                                </div>
                                            </div>
                                        </div>
                                        <div className="pat-info-right">
                                            <div className="price text-success "><strong>$450</strong></div>
                                            <div className="view-btn">
                                                <a href="/invoice-view/" className="btn">View</a>
                                            </div>
                                        </div>
                                    </div>
                                </div>

                                <div className="patient-widget">
                                    <div className="patient-top-details">
                                        <div>
                                            <span className="invoice-id">#INV-0010</span>
                                        </div>
                                        <div>
                                            <span className="date-col text-danger">Expenses</span>
                                        </div>
                                    </div>
                                    <div className="invoice-widget">
                                        <div className="pat-info-left">

                                            <div className="pat-info-cont">
                                                <h4 className="pat-name"><a href="#">Michelle Fairfax</a></h4>
                                                <div className="patient-details-col">
                                                    <span>6 July</span>
                                                </div>
                                            </div>
                                        </div>
                                        <div className="pat-info-right">
                                            <div className="price text-danger "><strong>$450</strong></div>
                                            <div className="view-btn">
                                                <a href="/invoice-view/" className="btn">View</a>
                                            </div>
                                        </div>
                                    </div>
                                </div>

                            </div>
                        </div>
                        {/* <!-- /Invoices --> */}



                        <div className="flex justify-center p-4">
                            <button onClick={handlePrint} className="btn btnsubmited  btn-primary text-sm py-2 px-4 bg-blue-500 text-white rounded-md">
                                print
                            </button>
                        </div>
                    </div>


                </div>

            </div>
            <Footer />
        </div>
    )
}

export default Statement