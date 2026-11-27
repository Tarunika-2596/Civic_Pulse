import {
  CartesianGrid,
  Line,
  LineChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';

const DEFAULT_DATA = [
  { month: 'Jul', issues: 28 },
  { month: 'Aug', issues: 35 },
  { month: 'Sep', issues: 31 },
  { month: 'Oct', issues: 44 },
  { month: 'Nov', issues: 39 },
];

const MonthlyIssuesChart = ({ data = DEFAULT_DATA }) => {
  return (
    <ResponsiveContainer width="100%" height="100%">
      <LineChart data={data}>
        <CartesianGrid strokeDasharray="3 3" stroke="#E2E8F0" />
        <XAxis dataKey="month" tick={{ fontSize: 12 }} />
        <YAxis tick={{ fontSize: 12 }} />
        <Tooltip />
        <Line type="monotone" dataKey="issues" stroke="#0D9488" strokeWidth={2.5} dot={{ r: 4 }} />
      </LineChart>
    </ResponsiveContainer>
  );
};

export default MonthlyIssuesChart;
