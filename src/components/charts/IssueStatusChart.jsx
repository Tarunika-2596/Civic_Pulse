import { Cell, Pie, PieChart, ResponsiveContainer, Tooltip } from 'recharts';

const DEFAULT_DATA = [
  { name: 'Pending', value: 8, color: '#F59E0B' },
  { name: 'In Progress', value: 12, color: '#0D9488' },
  { name: 'Resolved', value: 24, color: '#10B981' },
];

const IssueStatusChart = ({ data = DEFAULT_DATA }) => {
  return (
    <ResponsiveContainer width="100%" height="100%">
      <PieChart>
        <Pie data={data} dataKey="value" nameKey="name" innerRadius={50} outerRadius={80} paddingAngle={4}>
          {data.map((entry) => (
            <Cell key={entry.name} fill={entry.color} />
          ))}
        </Pie>
        <Tooltip />
      </PieChart>
    </ResponsiveContainer>
  );
};

export default IssueStatusChart;
