import { PieChart, Pie, Cell, Tooltip, Legend } from "recharts";
import "./asia.css";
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
  { name: "Low Income", value: 16 },
  { name: "Lower Middle Income", value: 31 },
  { name: "Upper Middle Income", value: 30 },
  { name: "High Income", value: 17 },
];



const hungerData = [
  { name: "Severely Undernourished", value: 3 },
  { name: "Moderately Undernourished", value: 10 },
  { name: "Food Secure", value: 62 },
  { name: "Well Nourished", value: 18 },
  { name: "Overweight/Obese", value: 7 },
];


const populationData = [
  { name: "0–14 Years", value: 23 },
  { name: "15–24 Years", value: 16 },
  { name: "25–54 Years", value: 42 },
  { name: "55–64 Years", value: 10 },
  { name: "65+ Years", value: 9 },
];


const economyData = [
  { name: "Services", value: 46 },
  { name: "Manufacturing", value: 26 },
  { name: "Agriculture", value: 12 },
  { name: "Technology", value: 10 },
  { name: "Mining & Energy", value: 6 },
];

export function Pd() {
  return (
    <div className="asschart">
      <h2>Poverty Distribution</h2>

      <p>
        Eastern and South-Eastern Asia has experienced remarkable economic
        growth over the past few decades. Rapid industrialization and expanding
        trade have lifted hundreds of millions of people out of poverty.
        Nevertheless, income inequality and regional disparities remain
        challenges, particularly in rural and developing areas.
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
    <div className="asschart2">
      <h2>Food Security & Hunger</h2>

      <p>
        Most countries in Eastern and South-Eastern Asia have significantly
        improved food security through advances in agriculture, trade, and
        technology. While severe hunger has declined substantially, nutrition
        inequalities and food affordability remain concerns in some communities.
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
      </PieChart>
         </ResponsiveContainer>
    </div>
  );
}


export function Ppd() {
  return (
    <div className="asschart3">
      <h2>Population by Age Group</h2>

      <p>
        Eastern and South-Eastern Asia is home to over two billion people,
        making it one of the world's most densely populated regions. Rapid
        urbanization, declining birth rates in several countries, and aging
        populations are reshaping the region's demographic profile.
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
      </PieChart>
         </ResponsiveContainer>
    </div>
  );
}



export function Ed() {
  return (
    <>
    <div className="asschart4">
      <h2>Economic Structure</h2>

      <p>
        Eastern and South-Eastern Asia is one of the world's leading economic
        regions. Manufacturing, international trade, technology, financial
        services, and exports drive economic growth. Countries such as China,
        Japan, South Korea, Singapore, and Vietnam have become major
        contributors to the global economy through innovation and industrial
        development.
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
      </PieChart>
         </ResponsiveContainer>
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


export default function ASIA() {
  return (
    <>
    <div className="aze">
    <div className = "mainasschart">
      <h1>Eastern & South-Eastern Asia</h1>

      <p>
        Eastern and South-Eastern Asia is one of the world's most economically
        dynamic and populous regions. It includes global economic powers,
        rapidly industrializing nations, and some of the world's largest urban
        centers. The region is recognized for its technological innovation,
        manufacturing industries, cultural diversity, and expanding global
        influence. Despite remarkable economic progress, challenges such as
        population aging, environmental sustainability, and income inequality
        continue to shape its future.
      </p>

      <Pd />
      <Hd />
      <Ppd />
      <Ed />
      </div></div>
    </>
  );
}