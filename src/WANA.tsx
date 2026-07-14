import { PieChart, Pie, Cell, Tooltip, Legend } from "recharts";
import "./wana.css";
import { ResponsiveContainer } from "recharts";
const COLORS = [
  "#0088FE",
  "#00C49F",
  "#FFBB28",
  "#FF8042",
  "#A569BD",
];



const povertyData = [
  { name: "Extreme Poverty", value: 6 },
  { name: "Low Income", value: 18 },
  { name: "Lower Middle Income", value: 26 },
  { name: "Upper Middle Income", value: 30 },
  { name: "High Income", value: 20 },
];



const hungerData = [
  { name: "Severely Undernourished", value: 3 },
  { name: "Moderately Undernourished", value: 9 },
  { name: "Food Secure", value: 63 },
  { name: "Well Nourished", value: 18 },
  { name: "Overweight/Obese", value: 7 },
];

// ---------------- Population ----------------

const populationData = [
  { name: "0–14 Years", value: 29 },
  { name: "15–24 Years", value: 17 },
  { name: "25–54 Years", value: 39 },
  { name: "55–64 Years", value: 8 },
  { name: "65+ Years", value: 7 },
];



const economyData = [
  { name: "Oil & Gas", value: 35 },
  { name: "Services", value: 33 },
  { name: "Industry", value: 15 },
  { name: "Agriculture", value: 9 },
  { name: "Tourism & Technology", value: 8 },
];



export function Pd() {
  return (
    <div className="wanachart">
      <h2>Poverty Distribution</h2>

      <p>
        Western Asia and Northern Africa display significant economic diversity.
        Wealthy Gulf nations experience very low poverty levels, while several
        countries affected by conflict and economic instability continue to face
        considerable poverty challenges. Governments and international
        organizations are working to improve employment opportunities, education,
        and social welfare programs throughout the region.
      </p>

     <ResponsiveContainer width="100%" height={320}>
          <PieChart>

        <Pie
          data={povertyData}
          cx="50%"
          cy="50%"
          outerRadius={80}
          dataKey="value"
          label
        >
          {povertyData.map((_, index) => (
            <Cell key={index} fill={COLORS[index % COLORS.length]} />
          ))}
        </Pie>

        <Tooltip />
        <Legend />
      </PieChart></ResponsiveContainer>
    </div>
  );
}


export function Hd() {
  return (
    <div className="wanachart2">
      <h2>Food Security & Hunger</h2>

      <p>
        Most countries in Western Asia and Northern Africa have relatively good
        food availability. However, conflicts, droughts, water scarcity, and
        dependence on food imports create food security challenges in several
        areas. Improving agricultural efficiency and ensuring stable food
        supplies remain important regional priorities.
      </p>

        <ResponsiveContainer width="100%" height={320}>
          <PieChart>
        <Pie
          data={hungerData}
          cx="50%"
          cy="50%"
          outerRadius={80}
          dataKey="value"
          label
        >
          {hungerData.map((_, index) => (
            <Cell key={index} fill={COLORS[index % COLORS.length]} />
          ))}
        </Pie>

        <Tooltip />
        <Legend />
      </PieChart></ResponsiveContainer>
    </div>
  );
}


export function Ppd() {
  return (
    <div className="wanachart3">
      <h2>Population by Age Group</h2>

      <p>
        Western Asia and Northern Africa have predominantly young populations,
        with a large proportion of working-age adults. Rapid urbanization has
        resulted in significant population growth in major cities, while
        migration has played an important role in shaping the region's
        demographics.
      </p>

       <ResponsiveContainer width="100%" height={320}>
          <PieChart>
        <Pie
          data={populationData}
          cx="50%"
          cy="50%"
          outerRadius={80}
          dataKey="value"
          label
        >
          {populationData.map((_, index) => (
            <Cell key={index} fill={COLORS[index % COLORS.length]} />
          ))}
        </Pie>

        <Tooltip />
        <Legend />
      </PieChart></ResponsiveContainer>
    </div>
  );
}



export function Ed() {
  return (
    <>
    <div className="wanachart4">
      <h2>Economic Structure</h2>

      <p>
        The economy of Western Asia and Northern Africa is strongly influenced
        by oil and natural gas production, particularly in the Gulf countries.
        Services, manufacturing, tourism, and agriculture also contribute
        significantly to economic activity. Many countries are investing in
        economic diversification, renewable energy, and technology to reduce
        dependence on fossil fuels.
      </p>
  <ResponsiveContainer width="100%" height={320}>
          <PieChart>
        <Pie
          data={economyData}
          cx="50%"
          cy="50%"
          outerRadius={80}
          dataKey="value"
          label
        >
          {economyData.map((_, index) => (
            <Cell key={index} fill={COLORS[index % COLORS.length]} />
          ))}
        </Pie>

        <Tooltip />
        <Legend />
      </PieChart></ResponsiveContainer>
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
    </>
  );
}

export default function WANA() {
  return (
    
    <>
    <div className = "wbgh">
    <div className="mainwanachart">
      <h1>Western Asia & Northern Africa (WANA)</h1>

      <p>
        Western Asia and Northern Africa (WANA) is a geographically and
        economically diverse region extending from the eastern Mediterranean to
        the Arabian Peninsula and across North Africa. The region includes some
        of the world's largest oil-producing nations alongside countries with
        rapidly growing economies, rich historical heritage, and diverse
        cultures. Despite significant economic opportunities, parts of the
        region continue to face challenges related to conflict, water scarcity,
        unemployment, and sustainable development.
      </p>

      <Pd />
      <Hd />
      <Ppd />
      <Ed />
      </div></div>
    </>
  );
}