import { PieChart, Pie, Cell, Tooltip, Legend } from "recharts";
import "./africa.css";
import { ResponsiveContainer } from "recharts";
const COLORS = [
  "#0088FE",
  "#00C49F",
  "#FFBB28",
  "#FF8042",
  "#A569BD",
];



const povertyData = [
  { name: "Extreme Poverty", value: 18 },
  { name: "Low Income", value: 26 },
  { name: "Lower Middle Income", value: 28 },
  { name: "Upper Middle Income", value: 18 },
  { name: "High Income", value: 10 },
];



const hungerData = [
  { name: "Severely Undernourished", value: 8 },
  { name: "Moderately Undernourished", value: 17 },
  { name: "Food Secure", value: 49 },
  { name: "Well Nourished", value: 19 },
  { name: "Overweight/Obese", value: 7 },
];



const populationData = [
  { name: "0–14 Years", value: 34 },
  { name: "15–24 Years", value: 19 },
  { name: "25–54 Years", value: 35 },
  { name: "55–64 Years", value: 7 },
  { name: "65+ Years", value: 5 },
];


const economyData = [
  { name: "Agriculture", value: 24 },
  { name: "Services", value: 40 },
  { name: "Industry", value: 16 },
  { name: "Mining & Energy", value: 14 },
  { name: "Technology", value: 6 },
];

export function Pd() {
  return (
    <div className="afchart">
      <h2>Poverty Distribution</h2>

      <p>
        Africa is home to both rapidly growing economies and regions facing
        persistent poverty. Economic growth has improved living standards in
        many countries, but unequal access to education, healthcare, employment,
        and infrastructure continues to leave millions living in poverty,
        particularly in rural areas.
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
      </PieChart>
      </ResponsiveContainer>
    </div>
  );
}


export function Hd() {
  return (
    <div className="afchart2">
      <h2>Food Security & Hunger</h2>

      <p>
        Food insecurity remains one of Africa's major development challenges.
        Climate change, droughts, conflicts, and limited agricultural
        infrastructure affect food production in several regions. Governments
        and international organizations continue working to improve agricultural
        productivity and strengthen food security.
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
      </PieChart>   </ResponsiveContainer>
    </div>
  );
}


export function Ppd() {
  return (
    <div className="afchart3">
      <h2>Population by Age Group</h2>

      <p>
        Africa has the youngest population of any continent, with a large share
        of children and young adults. Rapid population growth, urbanization,
        and expanding cities present both opportunities for economic
        development and challenges for infrastructure, education, and
        employment.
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
      </PieChart>   </ResponsiveContainer>
    </div>
  );
}

export function Ed() {
  return (
    <>
    <div className = "afchart4">
      <h2>Economic Structure</h2>

      <p>
        Africa's economy is supported by agriculture, mining, manufacturing,
        services, and a growing technology sector. The continent possesses vast
        natural resources, including minerals, oil, and gas. Digital innovation,
        entrepreneurship, and regional trade are becoming increasingly important
        drivers of long-term economic growth.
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
      </PieChart>   </ResponsiveContainer>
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

export default function Africa() {
  return (
   
    <>
    <div className = "ao">
     <div className = "mainafchart">
      <h1>Africa</h1>

      <p>
        Africa is the world's second-largest and second-most populous continent,
        comprising 54 countries with diverse cultures, languages, climates, and
        economies. It is rich in natural resources and has one of the youngest
        populations globally. While Africa faces challenges such as poverty,
        food insecurity, and infrastructure development, it also has enormous
        potential for economic growth through innovation, education, renewable
        energy, and regional cooperation.
      </p>

      <Pd />
      <Hd />
      <Ppd />
      <Ed />
      </div></div>
    </>
  );
}