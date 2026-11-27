import { Bar, BarChart, CartesianGrid, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts';

const DEFAULT_DATA = [
  { category: 'Roads', count: 18 },
  { category: 'Lighting', count: 11 },
  { category: 'Waste', count: 22 },
  { category: 'Water', count: 9 },
  { category: 'Parks', count: 6 },
];

const CategoryChart = ({ data = DEFAULT_DATA }) => {
  return (
    <ResponsiveContainer width="100%" height="100%">
      <BarChart data={data}>
        <CartesianGrid strokeDasharray="3 3" stroke="#E2E8F0" />
        <XAxis dataKey="category" tick={{ fontSize: 12 }} />
        <YAxis tick={{ fontSize: 12 }} />
        <Tooltip />
        <Bar dataKey="count" fill="#0D9488" radius={[6, 6, 0, 0]} />
      </BarChart>
    </ResponsiveContainer>
  );
};

export default CategoryChart;
