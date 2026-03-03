import React, { useState, useEffect } from 'react';
import axios from 'axios';
import Header from '../include/Header';
import Footer from '../include/Footer';

function Dashboard() {

    const [dashb, setDashb] = useState({ today_leads: [] });
    const [loading, setLoading] = useState(false);

    const currentDate = new Date();
    const formattedDate = currentDate.toLocaleDateString("en-GB", {
        day: "2-digit",
        month: "short",
        year: "numeric",
    }).replace(",", "");
    const currentYear = currentDate.getFullYear();


    useEffect(() => {
        fetchDashb();
    }, []);

    /** Fetch Data */
    const formData = new FormData();
    formData.append("pstatus", "1");

    const fetchDashb = async () => {
        setLoading(true);
        try {
            const response = await axios.post(
                `${import.meta.env.VITE_API_URL}/realestate_dashboard`,
                formData,
                {
                    headers: {
                        "Content-Type": "multipart/form-data",
                    },
                }
            );

            //console.log("API Response:", response.data); // Debugging

            if (response.data.dashb) {
                setDashb(response.data.dashb);
            } else {
                setDashb({ today_leads: [] }); // Reset to avoid undefined errors
            }
        } catch (error) {
            console.error("Error fetching data:", error);
            setDashb({ today_leads: [] });
        }
        setLoading(false);
    };


    return (
        <div className='mobbg'>
            <Header />


            <div className="p-3">
            {/*Page Title */}


            <div className="search-tag mt-5">
                  <div className="swiper-container swiper-container-initialized swiper-container-horizontal">
                  <span className="swiper-notification" aria-live="assertive" aria-atomic="true">
                    </span></div>
                  <h6>வணக்கம்! உங்கள் வணிக டாஷ்போர்டு பக்கம்</h6>
                  <span>RealEstate Management Dashboard</span>
              </div>


            



               
                <div className="row mt-4">
                <h6><b>முன்னணி விவரம்</b> (Properties Report)</h6>                    
                {dashb.properties_count?.map((properties_count_info, index) => (
                     <React.Fragment key={index}>    
                    <div className="col-4">
                        <div className="stat-box whitebgbdr">
                            <div className="stat-content">
                            <h1>{properties_count_info.available_plots}</h1>
                            </div>
                            <div className="stat-title">
                            புதிய <br /> (Available Plots)
                            </div>
                        </div>
                        </div>

                        <div className="col-4">
                        <div className="stat-box yellowbgbdr">
                            <div className="stat-content">
                            <h1>{properties_count_info.hold_plots}</h1>
                            </div>
                            <div className="stat-title">
                            புதிய <br /> (Hold<br/>Plots)
                            </div>
                        </div>
                        </div>

                        <div className="col-4">
                        <div className="stat-box greenbgbdr">
                            <div className="stat-content">
                            <h1>{properties_count_info.booked_plots}</h1>
                            </div>
                            <div className="stat-title">
                            புதிய <br /> (Booked Plots)
                            </div>
                        </div>
                        </div>
            


                    <div className="col-6">
                        <div className="stat-box bluebgbdr">
                            <div className="stat-content">
                            <h1>{properties_count_info.total_plots}</h1>
                            </div>
                            <div className="stat-title">
                            புதிய   (Total Plots)
                            </div>
                        </div>
                        </div>




                        <div className="col-6">
                        <div className="stat-box bluebgbdr">
                            <div className="stat-content">
                            <h1>{properties_count_info.total_properties}</h1>
                            </div>
                            <div className="stat-title">
                            புதிய  (Total Properties)
                            </div>
                        </div>
                        </div>
                    </React.Fragment>
                     ))}    


                </div>


                <div className="row">
                <h6><b>முன்னணி விவரம்</b> (Customers Report)</h6>  
                {dashb.plot_customers_count?.map((plot_customers_count_info, index) => (
            <React.Fragment key={index}> 
            <div className="col-4">
              <div className="stat-box whitebgbdr">
                <div className="stat-content">
                  <h1>{plot_customers_count_info.new}</h1>
                </div>
                <div className="stat-title">
                  புதிய <br /> (New<br />Customers)
                </div>
              </div>
            </div>
       
            <div className="col-4">
              <div className="stat-box graybgbdr">
                <div className="stat-content">
                  <h1>{plot_customers_count_info.visited}</h1>
                </div>
                <div className="stat-title">
                  புதிய <br /> (Visited<br />Customers)
                </div>
              </div>
            </div>

            <div className="col-4">
              <div className="stat-box yellowbgbdr">
                <div className="stat-content">
                  <h1>{plot_customers_count_info.interested}</h1>
                </div>
                <div className="stat-title">
                  புதிய <br /> (Interested<br />Customers)
                </div>
              </div>
            </div>

            <div className="col-4">
              <div className="stat-box redbgbdr">
                <div className="stat-content">
                  <h1>{plot_customers_count_info.not_interested}</h1>
                </div>
                <div className="stat-title">
                  புதிய <br /> (Not Interested<br />Customers)
                </div>
              </div>
            </div>

            <div className="col-4">
              <div className="stat-box yellowbgbdr">
                <div className="stat-content">
                  <h1>{plot_customers_count_info.hold}</h1>
                </div>
                <div className="stat-title">
                  புதிய <br /> (Plot Hold<br />Customers)
                </div>
              </div>
            </div>

            <div className="col-4">
              <div className="stat-box greenbgbdr">
                <div className="stat-content">
                  <h1>{plot_customers_count_info.booked}</h1>
                </div>
                <div className="stat-title">
                  புதிய <br /> (Booked<br />Customers)
                </div>
              </div>
            </div>

            <div className="col-4">
              <div className="stat-box bluebgbdr">
                <div className="stat-content">
                  <h1>{plot_customers_count_info.total}</h1>
                </div>
                <div className="stat-title">
                  புதிய <br /> (Total<br />Customers)
                </div>
              </div>
            </div>
            </React.Fragment>
          ))} 
                </div>



                {/*Statistics Row */}
                <div className="row">
                    <div className="col-lg-4">
                        <div className="ibox">
                            <div className="ibox-title">
                                <h5>இன்றைய முன்னணி - {formattedDate} ({currentYear}) <br />
                                    <span className="">(Today Leads)</span>
                                </h5>
                            </div>
                            <div className="ibox-content">
                                <div className="table-responsive">
                                    <table className="table table-striped">
                                        <thead>
                                            <tr>
                                                <th>#</th>
                                                <th>
                                                    பெயர் <br />
                                                    <span className="eng-text">(Name)</span>{" "}
                                                </th>
                                                <th>
                                                    தொடர்பு எண் <br />
                                                    <span className="eng-text">(Phone no)</span>
                                                </th>
                                            </tr>
                                        </thead>
                                        <tbody>

                                            {dashb.today_leads?.length > 0 ? (
                                                dashb.today_leads.map((lead, index) => (
                                                    <tr key={index}>
                                                        <td>{index + 1}</td>
                                                        <td>{lead.name}</td>
                                                        <td>{lead.mobile}</td>
                                                        <td>
                                                            <i className="fa fa-check text-navy"></i>
                                                        </td>
                                                    </tr>
                                                ))
                                            ) : (
                                                <tr>
                                                    <td colSpan="3">No leads available</td>
                                                </tr>
                                            )}

                                        </tbody>
                                    </table>

                                    {/*
                  <Link
                    to="/web/admin/realestatemang/properties/propertiesdetail/"
                    className="menu-link"
                  >
                    <div className="d-flex justify-content-end">
                      <button className="btn btn-primary btn-sm fs-10 mr-5 ">
                        👁️ See more
                      </button>
                    </div>
                  </Link>
                  */ }
                                </div>
                            </div>
                        </div>
                    </div>


                    <div className="col-lg-8">
                        <div className="ibox">
                            <div className="ibox-title">
                                <h5>வாடிக்கையாளர் வருகை - {formattedDate} ({currentYear}) <br />
                                    <span className="">(Customer Visit)</span></h5>
                            </div>
                            <div className="ibox-content">
                                <div className="table-responsive">
                                    <table className="table table-striped">
                                        <thead>
                                            <tr>
                                                <th>#</th>
                                                <th>
                                                    பெயர் <br />
                                                    <span className="eng-text">(Csutomer Info)</span>
                                                </th>
                                                <th>
                                                    {" "}
                                                    நிலம் <br />
                                                    <span className="eng-text">(Property)</span>
                                                </th>
                                                <th>
                                                    {" "}
                                                    மனை <br />
                                                    <span className="eng-text">(Plots)</span>
                                                </th>
                                            </tr>
                                        </thead>
                                        <tbody>

                                            {dashb.today_lead_visit?.length > 0 ? (
                                                dashb.today_lead_visit.map((lead_visit, index) => (
                                                    <tr key={index}>
                                                        <td>{index + 1}</td>
                                                        <td>{lead_visit.customer_name}, PH: {lead_visit.customer_mobile}, Reff: {lead_visit.customer_referred_by}</td>
                                                        <td>{lead_visit.property_name}</td>
                                                        <td>{lead_visit.plotno}</td>
                                                        <td>
                                                            <i className="fa fa-check text-navy"></i>
                                                        </td>
                                                    </tr>
                                                ))
                                            ) : (
                                                <tr>
                                                    <td colSpan="4">No Visits available</td>
                                                </tr>
                                            )}




                                        </tbody>
                                    </table>

                                    {/*
                  <Link
                    to="/web/admin/realestatemang/properties/propertiesdetail/"
                    className="menu-link"
                  >
                    <div className="d-flex justify-content-end">
                      <button className="btn btn-primary btn-sm fs-10 mr-5 ">
                        👁️ See more
                      </button>
                    </div>
                  </Link>
                  */ }
                                </div>
                            </div>
                        </div>
                    </div>

                    {/*          
          <div className="col-lg-4">
            <div className="ibox">
              <div className="ibox-title">
                <h5>இன்று நினைவூட்டல்<span className="eng-text">(Today Reminder)</span>-2025</h5>
              </div>
              <div className="ibox-content">
                <div className="table-responsive">
                  இன்று காலை 8 மணிக்கு மங்கலம் நகரில் கூட்டம்.
                </div>
              </div>
              <Link
                    to="/web/admin/realestatemang/properties/propertiesdetail/"
                    className="menu-link"
                  >
                    <div className="d-flex justify-content-end">
                      <button className="btn btn-primary btn-sm fs-10 mr-5 ">
                        👁️ See more
                      </button>
                    </div>
                  </Link>
            </div>
          </div>
          */ }

                </div>



            </div>


            <Footer />
        </div>
    );
}

export default Dashboard