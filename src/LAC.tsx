import { PieChart, Pie, Cell, Tooltip, Legend } from "recharts";
import "./lac.css";
import { ResponsiveContainer } from "recharts";
const COLORS = [
  "#0088FE",
  "#00C49F",
  "#FFBB28",
  "#FF8042",
  "#A569BD",
];


const povertyData = [
  { name: "Extreme Poverty", value: 8 },
  { name: "Low Income", value: 18 },
  { name: "Lower Middle Income", value: 34 },
  { name: "Upper Middle Income", value: 28 },
  { name: "High Income", value: 12 },
];



const hungerData = [
  { name: "Severely Undernourished", value: 3 },
  { name: "Moderately Undernourished", value: 10 },
  { name: "Food Secure", value: 60 },
  { name: "Well Nourished", value: 20 },
  { name: "Overweight/Obese", value: 7 },
];



const populationData = [
  { name: "0–14 Years", value: 24 },
  { name: "15–24 Years", value: 16 },
  { name: "25–54 Years", value: 41 },
  { name: "55–64 Years", value: 10 },
  { name: "65+ Years", value: 9 },
];


const economyData = [
  { name: "Services", value: 52 },
  { name: "Industry", value: 22 },
  { name: "Agriculture", value: 10 },
  { name: "Tourism", value: 10 },
  { name: "Mining & Energy", value: 6 },
];


export function Pd() {
  return (
    <div className="lacchart">
      <h2>Poverty Distribution</h2>

      <p>
        Latin America and the Caribbean have made considerable progress in
        reducing poverty over the past few decades. However, economic inequality
        remains one of the region's biggest challenges. While many countries
        have growing middle-income populations, poverty continues to affect
        vulnerable rural communities and urban informal settlements.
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
    <div className="lacchart2">
      <h2>Food Security & Hunger</h2>

      <p>
        Latin America and the Caribbean produce large quantities of food, making
        severe hunger relatively uncommon compared to many developing regions.
        Nevertheless, unequal food distribution, rising food prices, and natural
        disasters continue to affect food security in several countries.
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
    <div className="lacchart3">
      <h2>Population by Age Group</h2>

      <p>
        Latin America and the Caribbean have highly urbanized populations, with
        most residents living in cities. The region has a large working-age
        population, although life expectancy continues to increase, leading to a
        gradually aging population in many countries.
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
    <div className="lacchart4">
      <h2>Economic Structure</h2>

      <p>
        The economy of Latin America and the Caribbean is driven primarily by
        services, manufacturing, tourism, agriculture, and natural resources.
        Countries such as Brazil, Mexico, Chile, and Colombia contribute
        significantly to regional economic growth through exports, mining,
        energy, finance, and industrial production.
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



export default function LAC() {
  return (
    <>
    <div className = "kk">
    <div className="mainlacchart">
      <h1>Latin America & Caribbean (LAC)</h1>

      <p>
        Latin America and the Caribbean (LAC) is a diverse region stretching
        from Mexico to the southern tip of South America and including the
        Caribbean island nations. The region is known for its rich biodiversity,
        vibrant cultures, abundant natural resources, and rapidly growing urban
        populations. While many countries have achieved steady economic growth,
        challenges such as income inequality, poverty, climate change, and
        sustainable development continue to shape the region's future.
      </p>

      <Pd />
      <Hd />
      <Ppd />
      <Ed />
      </div></div>
    </>
  );
}