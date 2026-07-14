import Heading, { Para1,Regions }  from "./heading.tsx";
import { SubSaharanPieChart, OceaniaPieChart, AustraliaandNewZealandPieChart, WANA, CSA, LAC, ASIA , Africa, World } from "./piechart";
import { Link } from "react-router-dom";
import "./index.css";
function App() {
  return (
    <div className = "imagewrapper">
    <div className="container">
      <div className = "container2">
        <div className="h">
        < Heading />
        </div>
        <div className="p1">
           < Para1 />
        </div>
        <div className="r">
          < Regions />
        </div>
      </div>
<p className = "pi"> Keep in mind the percentage of  population is calculated compared to the terms of world's population</p>
<div className="chart">
 
  <SubSaharanPieChart />
  
</div>
<div className="chart2">
  
  <OceaniaPieChart />
</div>
<div className="chart3">
 
  <AustraliaandNewZealandPieChart />
</div>
<div className = "chart4">
  <WANA />
</div>
<div className = "chart5">
  <CSA />
</div>
<div className = "chart6">
  <LAC />
  </div>
  <div className = "chart7">
  <ASIA />
  </div>
  <div className = "chart8">
    <Africa />
  </div>
  <div className = "world">
   
    <World />
  </div>
  <div className = "contextfornextpage">
    <p> Lets Dive Deep Into Each Region's Statistics By Clicking Below</p>
   </div>
   <div className = "buttons">
  <Link className="button" to="/Sub-Saharan-Africa">
  Sub-Saharan Africa
</Link>
  <Link className="button" to="/oceania">
  Oceania
</Link>
   
    <Link className="button" to="/Australia-and-New-Zealand">
  Australia and New Zealand
</Link>
   <Link className="button" to="/WANA">
       Western Asia & Northern Africa
   </Link>
   <Link className="button" to="/CSA">
    Central & Southern Asia
   </Link>
   <Link className="button" to="/LAC">
    Latin America & Caribbean
   </Link>
   <Link className="button" to="/ASIA">
     ASIA
   </Link>
   <Link className="button" to="/Africa">
     Africa
   </Link>
  </div>
  </div>
  <div className="footer">
  <p>Created by <strong>Charan</strong></p>

  <p>Computer Science & Engineering Student</p>

  <p>Connect with me</p>

  <a
    className="git"
    href="https://github.com/cherry5231"
    target="_blank"
    rel="noopener noreferrer"
  >
    <img
      src="https://cdn-icons-png.flaticon.com/512/25/25231.png"
      alt="GitHub"
    />
  </a>

  <a
    className="instagram"
    href="https://www.instagram.com/itscherryishhxx/"
    target="_blank"
    rel="noopener noreferrer"
  >
    <img
      src="https://cdn-icons-png.flaticon.com/512/174/174855.png"
      alt="Instagram"
    />
  </a>
</div>
  </div>

    );
}



export default App;
