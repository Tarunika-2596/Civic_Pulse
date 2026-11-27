import { toast } from 'sonner';
import { useAppDispatch, useAppSelector } from '../../app/hooks';
import DepartmentForm from '../../components/admin/DepartmentForm';
import DepartmentTable from '../../components/admin/DepartmentTable';
import UserForm from '../../components/admin/UserForm';
import UserTable from '../../components/admin/UserTable';
import PageHeader from '../../components/layout/PageHeader';
import { selectAllDepartments } from '../../features/departments/departmentSelectors';
import { addDepartment } from '../../features/departments/departmentsSlice';
import { selectAllUsers } from '../../features/users/userSelectors';
import { addUser, removeUser } from '../../features/users/usersSlice';

const AdminManagementPage = () => {
  const dispatch = useAppDispatch();
  const users = useAppSelector(selectAllUsers);
  const departments = useAppSelector(selectAllDepartments);

  return (
    <div className="space-y-8">
      <PageHeader
        title="User & Department Management"
        subtitle="Add or manage CivicPulse users and municipal departments."
      />

      <section className="space-y-4">
        <h2 className="text-lg font-semibold text-[#0F172A]">Users</h2>
        <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
          <UserForm
            onSubmit={(data) => {
              dispatch(addUser(data));
              toast.success('User added');
            }}
          />
        </div>
        <UserTable
          users={users}
          onRemove={(id) => {
            dispatch(removeUser(id));
            toast.success('User removed');
          }}
        />
      </section>

      <section className="space-y-4">
        <h2 className="text-lg font-semibold text-[#0F172A]">Departments</h2>
        <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
          <DepartmentForm
            onSubmit={(data) => {
              dispatch(addDepartment(data));
              toast.success('Department added');
            }}
          />
        </div>
        <DepartmentTable departments={departments} />
      </section>
    </div>
  );
};

export default AdminManagementPage;
