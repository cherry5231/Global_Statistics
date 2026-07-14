import { PieChart, Pie, Cell, Tooltip, Legend } from "recharts";
import "./csa.css";
import { ResponsiveContainer } from "recharts";
const COLORS = [
  "#0088FE",
  "#00C49F",
  "#FFBB28",
  "#FF8042",
  "#A569BD",
];



const povertyData = [
  { name: "Extreme Poverty", value: 15 },
  { name: "Low Income", value: 25 },
  { name: "Lower Middle Income", value: 32 },
  { name: "Upper Middle Income", value: 20 },
  { name: "High Income", value: 8 },
];


const hungerData = [
  { name: "Severely Undernourished", value: 7 },
  { name: "Moderately Undernourished", value: 15 },
  { name: "Food Secure", value: 52 },
  { name: "Well Nourished", value: 20 },
  { name: "Overweight/Obese", value: 6 },
];



const populationData = [
  { name: "0–14 Years", value: 30 },
  { name: "15–24 Years", value: 18 },
  { name: "25–54 Years", value: 38 },
  { name: "55–64 Years", value: 8 },
  { name: "65+ Years", value: 6 },
];


const economyData = [
  { name: "Agriculture", value: 20 },
  { name: "Industry", value: 24 },
  { name: "Services", value: 42 },
  { name: "Technology", value: 8 },
  { name: "Tourism & Other", value: 6 },
];



export function Pd() {
  return (

    <div className = "cschart">
      <h2>Poverty Distribution</h2>

      <p>
        Central and Southern Asia is home to rapidly developing economies, yet
        poverty remains a major challenge in several countries. While millions
        have been lifted out of extreme poverty over recent decades, many people
        still face low incomes, unequal access to education, healthcare, and
        employment opportunities, particularly in rural communities.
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
    <div className="cschart2">
      <h2>Food Security & Hunger</h2>

      <p>
        Although agricultural production has improved significantly across the
        region, food insecurity continues to affect millions of people.
        Population growth, climate change, and unequal food distribution remain
        key challenges. Governments continue investing in sustainable
        agriculture, nutrition programs, and food assistance initiatives.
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
    <div className="cschart3">
      <h2>Population by Age Group</h2>

      <p>
        Central and Southern Asia contains one of the world's largest and
        youngest populations. A significant share of residents are of working
        age, creating enormous opportunities for economic growth. Rapid
        urbanization and expanding cities continue to reshape the demographic
        landscape of the region.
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
    <div className="cschart4">
      <h2>Economic Structure</h2>

      <p>
        The economy of Central and Southern Asia is diverse, ranging from
        agriculture and manufacturing to rapidly expanding service and
        technology sectors. Countries such as India have become global leaders
        in information technology, while agriculture remains an essential source
        of employment across much of the region.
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



export default function CSA() {
  return (
    <>
      <div className = "bgg">

      <div className="maincschart">
        <h1>Central & Southern Asia (CSA)</h1>

      <p>
        Central and Southern Asia is one of the world's most populous and
        culturally diverse regions, stretching from the Himalayan mountains to
        the steppes of Central Asia and the Indian Ocean. The region includes
        rapidly growing economies, expanding urban centers, and a youthful
        population. While remarkable economic progress has been achieved over
        the past few decades, challenges such as poverty, food security,
        environmental sustainability, and infrastructure development continue to
        influence regional growth.
      </p>

      <Pd />
      <Hd />
      <Ppd />
      <Ed />
      </div></div>
    </>
  );
}