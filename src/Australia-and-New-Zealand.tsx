import { PieChart, Pie, Cell, Tooltip, Legend } from "recharts";
import "./Ac.css";
import { ResponsiveContainer } from "recharts";
const COLORS = [
  "#0088FE",
  "#00C49F",
  "#FFBB28",
  "#FF8042",
  "#A569BD",
];


const povertyData = [
  { name: "Extreme Poverty", value: 1 },
  { name: "Low Income", value: 10 },
  { name: "Lower Middle Income", value: 24 },
  { name: "Upper Middle Income", value: 40 },
  { name: "High Income", value: 25 },
];


const hungerData = [
  { name: "Severely Undernourished", value: 1 },
  { name: "Moderately Undernourished", value: 2 },
  { name: "Food Secure", value: 72 },
  { name: "Well Nourished", value: 18 },
  { name: "Overweight/Obese", value: 7 },
];



const populationData = [
  { name: "0–14 Years", value: 18 },
  { name: "15–24 Years", value: 12 },
  { name: "25–54 Years", value: 42 },
  { name: "55–64 Years", value: 13 },
  { name: "65+ Years", value: 15 },
];



const economyData = [
  { name: "Services", value: 69 },
  { name: "Industry", value: 19 },
  { name: "Agriculture", value: 4 },
  { name: "Mining & Energy", value: 6 },
  { name: "Technology & Innovation", value: 2 },
];



export function Pd() {
  return (
    <div className="acchart">
      <h2>Poverty Distribution</h2>

      <p>
        Australia and New Zealand have some of the highest standards of living
        in the world. Strong economies, universal healthcare, quality education,
        and social welfare systems have significantly reduced extreme poverty.
        However, income inequality, housing affordability, and the cost of
        living continue to affect certain households and indigenous communities.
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
      </PieChart>  </ResponsiveContainer>
    </div>
  );
}



export function Hd() {
  return (
    <div className="acchart2">
      <h2>Food Security & Hunger</h2>

      <p>
        Australia and New Zealand enjoy high levels of food security because of
        advanced agriculture and efficient food distribution systems. Severe
        hunger is uncommon, although food affordability and nutritional health
        remain concerns for some low-income households and remote communities.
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
      </PieChart>  </ResponsiveContainer>
    </div>
  );
}


export function Ppd() {
  return (
    <div className="acchart3">
      <h2>Population by Age Group</h2>

      <p>
        Australia and New Zealand have relatively small but highly urbanized
        populations. Most people live in major coastal cities, and both
        countries have aging populations with a large working-age workforce.
        Immigration also plays a major role in population growth.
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
      </PieChart>  </ResponsiveContainer>
    </div>
  );
}



export function Ed() {
  return (
    <>
    <div className="acchart4">
      <h2>Economic Structure</h2>

      <p>
        Australia and New Zealand possess highly developed economies. The
        service sector contributes the largest share of GDP, while Australia is
        also one of the world's leading exporters of minerals and energy.
        Agriculture remains highly productive despite employing a relatively
        small percentage of the workforce. Innovation and technology continue to
        strengthen long-term economic growth.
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
      </PieChart>  </ResponsiveContainer>
     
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



export default function AustraliaAndNewZealand() {
  return (
    <>
    <div className = "bg">
    <div className = "mainacchart">
      <h1>Australia & New Zealand</h1>

      <p>
        Australia and New Zealand are two highly developed nations located in
        the southwestern Pacific Ocean. They are known for their high standards
        of living, advanced healthcare and education systems, stable democratic
        governments, and strong economies. Together, they play a major role in
        the Oceania region and consistently rank among the world's most
        prosperous and livable countries.
      </p>

      <Pd />
      <Hd />
      <Ppd />
      <Ed />
    </div></div>
    </>
  );
}