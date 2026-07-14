import { PieChart, Pie, Cell, Tooltip, Legend } from "recharts";

const COLORS = ["#0088FE", "#00C49F", "#FFBB28", "#FF8042"];
import { ResponsiveContainer } from "recharts";

const data1 = [
  { name: "Hunger", value: 22 },
  { name: "Poverty", value: 35 },
  { name: "Economy", value: 3.5 },
  { name: "Population", value: 15 },
];

const data2 = [
  { name: "Economy", value: 3 },
  { name: "Hunger", value: 6 },
  { name: "Poverty", value: 20 },
  { name: "Population", value: 0.1 },
];

const data3 = [
  { name: "Hunger", value: 2.5 },
  { name: "Poverty", value: 12 },
  { name: "Economy", value: 2 },
  { name: "Population", value: 0.3 },
];
const data4 = [
  { name: "Hunger", value: 10 },
  { name: "Poverty", value: 8 },
  { name: "Economy", value: 2.5 },
  { name: "Population", value: 7 },
];
const data5 = [
  { name: "Hunger", value: 14 },
  { name: "Poverty", value: 12 },
  { name: "Economy", value: 5.5 },
  { name: "Population", value: 25 },
];
const data6 = [
  { name: "Hunger", value: 6 },
  { name: "Poverty", value: 9 },
  { name: "Economy", value: 2 },
  { name: "Population", value: 8 },
];
const data7 = [
  { name: "Hunger", value: 8 },
  { name: "Poverty", value: 6 },
  { name: "Economy", value: 4.5 },
  { name: "Population", value: 59 },
];
const data8 = [
  { name: "Hunger", value: 20 },
  { name: "Poverty", value: 33 },
  { name: "Economy", value: 3 },
  { name: "Population", value: 18 },
];
const dataWorld = [
  { name: "Hunger", value: 9 },
  { name: "Poverty", value: 10 },
  { name: "Economy (Global GDP)", value: 100 },
  { name: "Population", value: 100 },
];
export function SubSaharanPieChart() {
  return (
    <div>
      <h2>Sub-Saharan Africa</h2>
      <p>
        Statistics showing hunger, poverty, economy, and population conditions
        in Sub-Saharan Africa.
      </p>

    <ResponsiveContainer width="100%" height={320}>
          <PieChart>
        <Pie
          data={data1}
          cx="50%"
          cy="50%"
          outerRadius={80}
          dataKey="value"
          label
        >
          {data1.map((_, index) => (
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


export function OceaniaPieChart() {
  return (
    <div>
      <h2>Oceania (excluding Australia & New Zealand)</h2>
      <p>
        Statistics showing hunger, poverty, economy, and population conditions
        in Pacific island regions.
      </p>

      <ResponsiveContainer width="100%" height={320}>
          <PieChart>
        <Pie
          data={data2}
          cx="50%"
          cy="50%"
          outerRadius={80}
          dataKey="value"
          label
        >
          {data2.map((_, index) => (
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
export function AustraliaandNewZealandPieChart() {
    return(
        <div>
       <h2>Australia & New Zealand</h2>
       <p>Statistics showing hunger, poverty, economy, and population conditions in Australia and New Zealand.</p>
        <ResponsiveContainer width="100%" height={320}>
          <PieChart>
            <Pie
            data = {data3}
            cx = "50%"
            cy = "50%"
            outerRadius = {80}
            dataKey = "value"
            label
            >
                {data3.map((_, index) => (
                    <Cell
                    key = {index}
                    fill = {COLORS[index % COLORS.length]}
                    />
                ))}
                </Pie>
                <Tooltip />
                <Legend />
        </PieChart></ResponsiveContainer>
        </div>
    );
}
export function WANA() {
    return(
        <div>
       <h2>Western Asia & Northern Africa</h2>
       <p>Statistics showing hunger, poverty, economy, and population conditions in Australia and New Zealand.</p>
   <ResponsiveContainer width="100%" height={320}>
          <PieChart>
            <Pie
            data = {data4}
            cx = "50%"
            cy = "50%"
            outerRadius = {80}
            dataKey = "value"
            label
            >
                {data4.map((_, index) => (
                    <Cell
                    key = {index}
                    fill = {COLORS[index % COLORS.length]}
                    />
                ))}
                </Pie>
                <Tooltip />
                <Legend />
        </PieChart></ResponsiveContainer>
        </div>
    );
}
  
export function CSA() {
  return (
    <div>
      <h2>Central & Southern Asia</h2>
<p>
  Statistics showing hunger, poverty, economy, and population conditions
  in Central and Southern Asia.
</p>

 <ResponsiveContainer width="100%" height={320}>
          <PieChart>
        <Pie
          data={data5}
          cx="50%"
          cy="50%"
          outerRadius={80}
          dataKey="value"
          label
        >
          {data5.map((_, index) => (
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
export function LAC() {
  return (
    <div>
     <h2>Latin America & Caribbean</h2>
<p>
  Statistics showing hunger, poverty, economy, and population conditions
  in Latin America and the Caribbean.
</p>
      <ResponsiveContainer width="100%" height={320}>
          <PieChart>
        <Pie
          data={data6}
          cx="50%"
          cy="50%"
          outerRadius={80}
          dataKey="value"
          label
        >
          {data6.map((_, index) => (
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
export function ASIA() {
  return (
    <div>
     <h2>Asia</h2>
<p>
  Statistics showing hunger, poverty, economy, and population conditions
  in Asia.
</p>
 <ResponsiveContainer width="100%" height={320}>
          <PieChart>
        <Pie
          data={data7}
          cx="50%"
          cy="50%"
          outerRadius={80}
          dataKey="value"
          label
        >
          {data7.map((_, index) => (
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
export function Africa() {
  return (
    <div>
     <h2>Africa</h2>
<p>
  Statistics showing hunger, poverty, economy, and population conditions
  in Africa.
</p>
      <ResponsiveContainer width="100%" height={320}>
          <PieChart>
        <Pie
          data={data8}
          cx="50%"
          cy="50%"
          outerRadius={80}
          dataKey="value"
          label
        >
          {data8.map((_, index) => (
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
export function World() {
  return (
    <div>
     <h2>World</h2>
 <p> We have seen different regions of the world and their statistics, now lets look into the statistics for the entire world:</p>
    <p> The statistics for the entire world are as follows:</p>
    <p> Hunger: 9% of the world's population is hungry</p>
    <p> Poverty: Extreme poverty (World Bank international poverty line) about 10% of the world's population.</p>
    <p> Economy:  The world's total GDP is considered 100%, and regions contribute different percentages.</p>
    <p> Population: Approximately 8.2 billion people. The world's population is 100%, with each region contributing a percentage.</p>
    <p>
       Now Lets look into the statistics for the entire world:

    </p>
     <ResponsiveContainer width="100%" height={320}>
          <PieChart>
        <Pie
          data={dataWorld}
          cx="50%"
          cy="50%"
          outerRadius={80}
          dataKey="value"
          label
        >
          {dataWorld.map((_, index) => (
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
        
        
        
        
        
        
        
        
        
        
        
