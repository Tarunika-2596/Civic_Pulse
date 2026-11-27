import { useState } from 'react';
import { ROLES } from '../../utils/constants';
import Button from '../common/Button';
import Input from '../common/Input';
import Select from '../common/Select';

const ROLE_OPTIONS = [
  { value: ROLES.CITIZEN, label: 'Citizen' },
  { value: ROLES.MODERATOR, label: 'Moderator' },
  { value: ROLES.DEPARTMENT, label: 'Department Officer' },
  { value: ROLES.ADMIN, label: 'Administrator' },
];

const UserForm = ({ onSubmit }) => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    ward: '',
    role: ROLES.CITIZEN,
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.name || !formData.email) return;
    onSubmit?.(formData);
    setFormData({ name: '', email: '', ward: '', role: ROLES.CITIZEN });
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <Input
        id="admin-user-name"
        label="Full Name"
        value={formData.name}
        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
        required
      />
      <Input
        id="admin-user-email"
        type="email"
        label="Email Address"
        value={formData.email}
        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
        required
      />
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <Input
          id="admin-user-ward"
          label="Ward"
          value={formData.ward}
          onChange={(e) => setFormData({ ...formData, ward: e.target.value })}
        />
        <Select
          id="admin-user-role"
          label="Role"
          value={formData.role}
          onChange={(e) => setFormData({ ...formData, role: e.target.value })}
          options={ROLE_OPTIONS}
        />
      </div>
      <Button type="submit">Add User</Button>
    </form>
  );
};

export default UserForm;
