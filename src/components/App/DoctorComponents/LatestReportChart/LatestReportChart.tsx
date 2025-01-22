import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
} from "recharts";

const data = [
  { name: "SU", reports: 5 },
  { name: "MO", reports: 8 },
  { name: "TU", reports: 12 },
  { name: "WE", reports: 6 },
  { name: "TH", reports: 9 },
  { name: "FR", reports: 4 },
  { name: "SA", reports: 2 },
];

const LatestReportChart = () => {
  return (
    <LineChart id="dashboardLineChart" width={500} height={300} data={data}>
      <XAxis dataKey="name" />
      <YAxis />
      <CartesianGrid strokeDasharray="3 3" />
      <Tooltip />
      <Legend />
      <Line type="monotone" dataKey="reports" stroke="#8884d8" />
    </LineChart>
  );
};

export default LatestReportChart;
