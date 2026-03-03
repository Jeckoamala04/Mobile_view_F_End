import React from 'react'
import { Routes, Route, useLocation } from "react-router-dom";

import Listproperties from './pages/properties/Listproperties';
import Propertydetail from './pages/properties/Propertydetail';
import Dashboard from './pages/Dashboard';
import Menu from './pages/finance/Menu'
import Mainmenu from './pages/Mainmenu';
import Addincome from './pages/finance/income/Addincome';
import Viewincome from './pages/finance/income/Viewincome';
import Addexpenses from './pages/finance/expenses/Addexpenses';
import Viewexpenses from './pages/finance/expenses/Viewexpenses';
import Statement from './pages/finance/statement/Statement';
import Salaries from './pages/finance/salary/Salaries'
import Category from './pages/finance/category/Category'
import Menus from './pages/setting/Menus';



import Myprofile from './pages/setting/Myprofile';
// import Reset from './pages/setting/Reset';
import Reset from './pages/setting/Reset';
import Listplot from './pages/plot/Listplot';
import Addplot from './pages/plot/Addplot';
import Addcustomer from './pages/customer/Addcustomer';
import Listcustomer from './pages/customer/Listcustomer';
import Addbroker from './pages/Brokers/Addbroker';
import Listbroker from './pages/Brokers/Listbroker';
import Listvisit from './pages/visiters/Listvisit';
import Addvisit from './pages/visiters/Addvisit';
import Addemployee from './pages/setting/employeemang/Addemployee';
import Listemployee from './pages/setting/employeemang/Listemployee';


function Realestatemang() {
  return (
    <div>
        
          

          <Routes>
          
            <Route path="/dashboard" element={<Dashboard />} />
            <Route path="/mainmenu" element={<Mainmenu/>} />

            {/* finance  */}
            <Route path="/finance/menu" element={<Menu/>} />
            <Route path="/finance/income/addincome" element={<Addincome/>} />
            <Route path="/finance/income/viewincome" element={<Viewincome/>} />
            <Route path="/finance/expenses/addexpenses" element={<Addexpenses/>} />
            <Route path="/finance/expenses/viewexpenses" element={<Viewexpenses/>}/>
            <Route path="/finance/statement/statement" element={<Statement/>}/>
            <Route path="/finance/salary/salaries" element={<Salaries/>}/>
            <Route path='/finance/category/category'element={<Category/>}/>

              {/* setting  */}
            <Route path="/setting/menus" element={<Menus/>} />
            <Route path="/setting/myprofile" element={<Myprofile/>}/>
            <Route path="/setting/reset" element={<Reset/>}/>
            <Route path="/setting/employeemang/listemployee" element={<Listemployee/>}/>
            <Route path="/setting/employeemang/addemployee" element={<Addemployee/>}/>

            {/* properties  */}
            <Route path="/properties/listproperties" element={<Listproperties />} />
            <Route path="/properties/propertiesdetail/*" element={<Propertydetail />} />

            {/* Customers  */}
            <Route path='/customer/addcustomer'element={<Addcustomer/>}/>
            <Route path='/customer/listcustomer'element={<Listcustomer/>}/>

            {/* Broker  */}
            <Route path='/brokers/listbroker'element={<Listbroker/>}/>
            <Route path='/brokers/addbroker'element={<Addbroker/>}/>

            {/* visiters */}
            <Route path='/visiters/addvisit'element={<Addvisit/>}/>
            <Route path='/visiters/listvisit'element={<Listvisit/>}/>

             {/* plot  */}
            <Route path='/plot/listplot'element={<Listplot/>}/>
            <Route path='/plot/addplot'element={<Addplot/>}/>



           





            
            
            {/*}
             <Route path="/dashboard" element={<Dashboard />} />
            <Route path="/propertiesmanagement/addnewproperties" element={<Addnewproperties />} />
            <Route path="/propertiesmanagement/listproperties" element={<Listproperties />} />
            <Route path="/plotmanagement/addnewplots" element={<Addnewplots />} />
            <Route path="/leads/leadmanagement" element={<Leadmanagement/>} />
            */}
         </Routes>


          
    </div>
  )
}

export default Realestatemang