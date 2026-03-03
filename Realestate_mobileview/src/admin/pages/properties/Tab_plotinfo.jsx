import React, { useState, useEffect, useRef} from 'react';
import { useParams, Link } from 'react-router-dom';
import axios from "axios";

function Tab_plotinfo() {
  
     
    const [plots, setPlots] = useState([]);
    const [searchParams, setSearchParams] = useState({ p_plotno: "", p_status: "", property_id: "" });
    const [loading, setLoading] = useState(false);

    
     

    useEffect(() => {
        fetchPlots();
    }, []);



      /** Fetch Plots */
      //const formData = new FormData();  
      const formData = new URLSearchParams();
      const pathParts = window.location.pathname.split("/");
      const property_id = pathParts[6] ? pathParts[6].trim() : null;

      formData.append("property_id", property_id || "");  
      formData.append("p_plotno", searchParams.p_plotno || "");  
      formData.append("plotstatus", searchParams.plotstatus || "");  


    const fetchPlots = async () => {
       setLoading(true);
        try {
             
            const response = await axios.post(
                `${import.meta.env.VITE_API_URL}/list_plots_propertyid`,
                formData, // Send as form-data
                { headers: { 'Content-Type': 'application/x-www-form-urlencoded' } }
            );

             
             
            if (response.data.status === 1) {
                setPlots(response.data.plots);
            } else {
                setPlots([]);
            }
                 
        } catch (error) {
            console.error("Error fetching plots:", error);
        } finally {
            setLoading(false);
        }
    };
      /** END Fetch Plots */

      const handleInputChange = (e) => {
        setSearchParams({ ...searchParams, [e.target.name]: e.target.value });
      };

      const handleFilter = (e) => {
        e.preventDefault();
        fetchPlots();
      };

 


  return (
    <div>

<div className='row'>
<div className='col-6'>
<h6>மொத்த நில விவரங்கள் (Total Plot Details)</h6>
</div>
<div className='col-6'>
<span className="d-flex justify-content-end gap-2">
<Link to={`/web/admin/realestatemang/plots/addplot/`} >
 <button className="btn btn-info btn-sm fs_12 mr10 fontwhite"><i className="fas fa-trash"></i>Add Plots</button> 
</Link>
</span>
</div>
</div>
<hr/>


<form onSubmit={handleFilter}>
                    <div className="row">
 

                    <div className="col-4 mb-3">
                        <label htmlFor="p_plotno" className="form-label fs_12">
                            <b>Plot No</b>
                        </label>
                        <input
                            type="text"
                            className="form-control"
                            id="p_plotno"
                            name="p_plotno"
                            placeholder="Enter Plot No"
                            value={searchParams.p_plotno}
                            onChange={handleInputChange}
                        />
                        </div>

                        <div className="col-6 mb-3">
                            <label htmlFor="plotstatus" className="form-label fs_12">
                                <b>மனையின் நிலை (Plot Status)</b>
                            </label>
                            <select className="form-control" id="plotstatus" name="plotstatus"
                            value={searchParams.plotstatus} 
                            onChange={handleInputChange}>
                                <option value="0">தேர்ந்தெடுக்கவும் (Select)</option>
                                <option value="1">Available</option>                    
                                <option value="2">Hold</option>                    
                                <option value="3">Booked</option>  
                                <option value="4">Not for Sale</option>                             
                            </select>
                            </div>
                    
                    <div className="col-1">
                    <label htmlFor="address" className="form-label fs_12"><b>&nbsp;</b></label>
                        <button type="submit" className="btn btn-primary btn-sm">Filter</button>
                    </div>
                    </div>
</form>

<div className="text-end mb-2"> <span><b>Total Plots : { plots.length }</b></span></div>



{plots.map((plot) => (
  <div
    key={plot.id}
    className={`patient-widget mb-3 ${
      plot.status === "3" ? "bg_green" : plot.status === "2" ? "bg_red" : ""
    }`}
  >
    <div className="patient-top-details">
      <div>
        <span>
          Plot No : {plot.plotno} ({plot.block} Block)
        </span>
      </div>
      <div>
        <span>
          <i className="fas fa-map-marker-alt"></i> SQ.FT : {plot.sqft}
        </span>
      </div>
    </div>

    <div className="pat-info-left">


    {plot.booked_name ? (
        <>
            <div className="patient-img">
            <a href="patient-profile.html">
                <img
                src={`${import.meta.env.BASE_URL}assets/img/favicon.png`}
                className="img-fluid"
                alt="User Image"
                />
            </a>
            </div>

            <div className="pat-info-cont">
            <h4 className="pat-name">
                <a>{plot.booked_name}</a>
            </h4>
            <div className="patient-details-col">
                <span>Referred by : </span>
                <span>{plot.totallead} Leads</span>
            </div>
            <div className="pat-contact">
                <span className="icon-phone">
                <i className="bi bi-phone fs-10"></i>
                </span>
                <span>{plot.booked_mobile}</span>
            </div>
            </div>
        </>
        ) : (
        
        <table >
        <tr> 
        <td><span className="btn btn-warning btn-sm fs_10  count_available">1</span></td> 
            <td className='fs_13'> : Leads </td> 

            <td width={20}>&nbsp;</td>    
         
            <td><span className="btn btn-warning btn-sm fs_10 count_hold">1</span></td> 
            <td className='fs_13'> : Visited </td> 

            <td width={20}>&nbsp;</td>    

            <td><span className="btn btn-warning btn-sm fs_10 count_notinterested">1</span></td> 
            <td className='fs_13'> : Not Interested </td> 
            
        </tr>


        <tr> 
            <td><span className="btn btn-warning btn-sm fs_10 count_booked">1</span></td> 
            <td className='fs_13'> : Interested </td> 
            
            <td width={20}>&nbsp;</td>    
        
            <td><span className="btn btn-warning btn-sm fs_10 count_total">1</span></td> 
            <td className='fs_13'> :Hold </td> 

            <td width={20}>&nbsp;</td>    
            
            <td> </td> 
            
        </tr>
     </table>
     )}




    </div>
  </div>
))}



  </div>
  );
}

export default Tab_plotinfo
