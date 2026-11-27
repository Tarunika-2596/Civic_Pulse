const DepartmentTable = ({ departments = [] }) => {
  return (
    <div className="overflow-x-auto rounded-xl border border-slate-200 bg-white shadow-sm">
      <table className="w-full border-collapse text-left text-sm">
        <thead className="border-b border-slate-200 bg-slate-50 text-xs font-semibold uppercase text-slate-500">
          <tr>
            <th className="px-4 py-3">Code</th>
            <th className="px-4 py-3">Department</th>
            <th className="px-4 py-3">Head</th>
            <th className="px-4 py-3">Active</th>
            <th className="px-4 py-3">Resolved</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-slate-100">
          {departments.map((dept) => (
            <tr key={dept.id} className="hover:bg-slate-50">
              <td className="px-4 py-3 font-semibold text-[#0D9488]">{dept.code}</td>
              <td className="px-4 py-3 font-medium text-slate-900">{dept.name}</td>
              <td className="px-4 py-3 text-slate-600">{dept.headName}</td>
              <td className="px-4 py-3 text-slate-700">{dept.activeIssues}</td>
              <td className="px-4 py-3 text-emerald-700">{dept.resolvedIssues}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default DepartmentTable;
