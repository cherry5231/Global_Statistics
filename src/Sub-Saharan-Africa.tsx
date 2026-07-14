import { PieChart, Pie, Cell, Tooltip, Legend } from "recharts";
import "./ssh.css";
const COLORS = ["#0088FE", "#00C49F", "#FFBB28", "#FF8042","#FF8042"];
import { ResponsiveContainer } from "recharts";

 const povertyData = [
  { name: "Extreme Poverty", value: 35 },
  { name: "Low Income", value: 28 },
  { name: "Lower Middle Income", value: 20 },
  { name: "Upper Middle Income", value: 12 },
  { name: "High Income", value: 5 },
];
 const hungerData = [
  { name: "Severely Undernourished", value: 8 },
  { name: "Moderately Undernourished", value: 14 },
  { name: "Food Secure", value: 55 },
  { name: "Well Nourished", value: 18 },
  { name: "Overweight/Obese", value: 5 },
];
 const populationData = [
  { name: "0–14 Years", value: 41 },
  { name: "15–24 Years", value: 20 },
  { name: "25–54 Years", value: 30 },
  { name: "55–64 Years", value: 5 },
  { name: "65+ Years", value: 4 },
];
 const economyData = [
  { name: "Agriculture", value: 22 },
  { name: "Mining & Energy", value: 14 },
  { name: "Manufacturing", value: 11 },
  { name: "Services", value: 45 },
  { name: "Technology & Other", value: 8 },
];
export function Pd() {
  return (
    <div className="sshchart">
      <h2>Poverty Distribution</h2>
      <p>
       Poverty remains one of the most significant challenges in Sub-Saharan Africa. While a large proportion of the population continues to live in extreme poverty, many others fall into low and lower-middle income groups. Governments and international organizations are investing in education, healthcare, infrastructure, and employment opportunities to reduce poverty and improve living standards across the region.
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
            <Cell
              key={index}
              fill={COLORS[index % COLORS.length]}
            />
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
    <div className="sshchart2">
      <h2>Hunger Distribution</h2>
      <p>
       Hunger remains a critical issue in Sub-Saharan Africa. While a significant portion of the population suffers from severe undernourishment, many others experience moderate undernourishment. Efforts to address food insecurity include improving agricultural productivity, enhancing nutrition programs, and strengthening social safety nets across the region.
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
            <Cell
              key={index}
              fill={COLORS[index % COLORS.length]}
            />
          ))}
        </Pie>

        <Tooltip />
        <Legend />
      </PieChart></ResponsiveContainer>
    </div>
  );
}
export function Ppd(){
    return (
        <div className="sshchart3">
            <h2>Population Distribution</h2>
            <p>
                The population of Sub-Saharan Africa is diverse and distributed across various regions. While some areas have dense populations, others remain sparsely populated. Understanding the demographic landscape is crucial for planning development initiatives and allocating resources effectively.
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
            <Cell
              key={index}
              fill={COLORS[index % COLORS.length]}
            />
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
    <div className="sshchart4">
      <h2>Economy Distribution</h2>
      <p>
       The economy of Sub-Saharan Africa is diverse, with significant contributions from agriculture, mining and energy, manufacturing, services, and technology sectors. While the region faces economic challenges, including limited access to capital and infrastructure, there are opportunities for growth through investment in technology, education, and sustainable development initiatives.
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
            <Cell
              key={index}
              fill={COLORS[index % COLORS.length]}
            />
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
export default function SubSaharanAfrica() {
  return (
   
    <>
    <div className = "sshbackground">
     <div className="mainsshchart">
     <h1>Sub-Saharan Africa</h1>

<p>
  Sub-Saharan Africa is a diverse region known for its rich cultural heritage,
  abundant natural resources, and rapidly growing populations. The region has
  made significant progress in areas such as technology, entrepreneurship, and
  economic development, while continuing to face challenges including poverty,
  infrastructure gaps, climate change, and access to healthcare and education.
</p>
      <Pd />
      <Hd />
      <Ppd />
      <Ed />
      </div></div>
    </>
  );
}
