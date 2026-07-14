import { PieChart, Pie, Cell, Tooltip, Legend } from "recharts";
import "./oceania.css";
const COLORS = ["#0088FE", "#00C49F", "#FFBB28", "#FF8042","#FF8042"];
import { ResponsiveContainer } from "recharts";

 const povertyData = [
  { name: "Extreme Poverty", value: 8 },
  { name: "Low Income", value: 24 },
  { name: "Lower Middle Income", value: 38 },
  { name: "Upper Middle Income", value: 22 },
  { name: "High Income", value: 8 },
];


const hungerData = [
  { name: "Severely Undernourished", value: 2 },
  { name: "Moderately Undernourished", value: 8 },
  { name: "Food Secure", value: 60 },
  { name: "Well Nourished", value: 20 },
  { name: "Overweight/Obese", value: 10 },
];


 const populationData = [
  { name: "0–14 Years", value: 32 },
  { name: "15–24 Years", value: 18 },
  { name: "25–54 Years", value: 37 },
  { name: "55–64 Years", value: 7 },
  { name: "65+ Years", value: 6 },
];
 
 const economyData = [
  { name: "Tourism", value: 30 },
  { name: "Agriculture", value: 22 },
  { name: "Fisheries", value: 18 },
  { name: "Services", value: 22 },
  { name: "Other Industries", value: 8 },
];

export function Pd() {
  return (
    <div className="oceaniachart">
      <h2>Poverty Distribution</h2>
      <p>
      Many Pacific Island nations face economic challenges due to their small populations, geographic isolation, and vulnerability to natural disasters. While extreme poverty is lower than in many developing regions, low-income households remain common, particularly in remote island communities where access to services and employment opportunities is limited.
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
    <div className="oceaniachart2">
      <h2>Hunger Distribution</h2>
      <p>
       Most Pacific Island nations have adequate food availability, but food security is threatened by climate change, rising sea levels, and dependence on imported food. Some remote communities continue to experience moderate undernourishment and nutritional challenges.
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
        <div className="oceaniachart3">
            <h2>Population Distribution</h2>
            <p>
                The population of Pacific Island nations is relatively small and distributed across various islands. While some areas have dense populations, others remain sparsely populated. Understanding the demographic landscape is crucial for planning development initiatives and allocating resources effectively.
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
    <div className="oceaniachart4">
      <h2>Economy Distribution</h2>
      <p>
       The economy of Pacific Island nations is diverse, with significant contributions from tourism, fisheries, agriculture, and small-scale manufacturing. While the region faces economic challenges, including limited access to capital and infrastructure, there are opportunities for growth through investment in technology, education, and sustainable development initiatives.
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
export default function Oceania() {
  return (
    <>
    <div className = "oackground">
      <div className="mainoceaniachart">
        <h1>Oceania (Excluding Australia & New Zealand)</h1>

        <p>
          Oceania's Pacific Island nations are known for their unique cultures,
          rich marine ecosystems, and scattered island geography. Although the
          region has relatively small populations and economies, it faces important
          challenges such as climate change, rising sea levels, and economic
          dependence on tourism and natural resources.
        </p>
      

      <Pd />
      <Hd />
      <Ppd />
      <Ed />
      </div></div>
    </>
  );
}