import { Area, AreaChart, CartesianGrid, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts';

const DEFAULT_DATA = [
  { week: 'W1', resolved: 12 },
  { week: 'W2', resolved: 19 },
  { week: 'W3', resolved: 15 },
  { week: 'W4', resolved: 25 },
];

const ResolutionChart = ({ data = DEFAULT_DATA }) => {
  return (
    <ResponsiveContainer width="100%" height="100%">
      <AreaChart data={data}>
        <CartesianGrid strokeDasharray="3 3" stroke="#E2E8F0" />
        <XAxis dataKey="week" tick={{ fontSize: 12 }} />
        <YAxis tick={{ fontSize: 12 }} />
        <Tooltip />
        <Area
          type="monotone"
          dataKey="resolved"
          stroke="#0F172A"
          fill="#0D9488"
          fillOpacity={0.2}
        />
      </AreaChart>
    </ResponsiveContainer>
  );
};

export default ResolutionChart;
