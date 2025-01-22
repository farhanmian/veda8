import { PieChart, Pie, Cell } from "recharts";

const data = [
  { name: "FLU", value: 60 },
  { name: "PNEUMONIAE", value: 20 },
  { name: "DIABETIS", value: 10 },
  { name: "COLDS", value: 10 },
];

const COLORS = ["#8884d8", "#82ca9d", "#FFBB28", "#FF8042"];

const DiseaseReportChart = () => {
  return (
    <>
      <PieChart width={500} height={400}>
        <Pie
          data={data}
          color="#000000"
          dataKey="value"
          nameKey="name"
          outerRadius={160}
          label={({ name, value }) => value}
          fill="#8884d8"
        >
          {data.map((entry, index) => (
            <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
          ))}
        </Pie>
      </PieChart>
      <div className="flex capitalize gap-x-6 justify-center">
        {data.map((item, index) => (
          <div key={index} className="flex items-center gap-x-1">
            <span
              className={`w-4 h-3 inline-block`}
              style={{ backgroundColor: COLORS[index] }}
            />
            <p>{item.name.toLowerCase()}</p>
          </div>
        ))}
      </div>
    </>
  );
};

export default DiseaseReportChart;
