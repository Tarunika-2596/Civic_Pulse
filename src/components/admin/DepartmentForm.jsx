import { useState } from 'react';
import Button from '../common/Button';
import Input from '../common/Input';

const DepartmentForm = ({ onSubmit }) => {
  const [formData, setFormData] = useState({
    name: '',
    code: '',
    headName: '',
    email: '',
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.name || !formData.code) return;
    onSubmit?.(formData);
    setFormData({ name: '', code: '', headName: '', email: '' });
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
        <div className="sm:col-span-2">
          <Input
            id="dept-name"
            label="Department Name"
            value={formData.name}
            onChange={(e) => setFormData({ ...formData, name: e.target.value })}
            required
          />
        </div>
        <Input
          id="dept-code"
          label="Code"
          placeholder="e.g., PWR"
          value={formData.code}
          onChange={(e) => setFormData({ ...formData, code: e.target.value.toUpperCase() })}
          required
        />
      </div>
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <Input
          id="dept-head"
          label="Department Head"
          value={formData.headName}
          onChange={(e) => setFormData({ ...formData, headName: e.target.value })}
        />
        <Input
          id="dept-email"
          type="email"
          label="Contact Email"
          value={formData.email}
          onChange={(e) => setFormData({ ...formData, email: e.target.value })}
        />
      </div>
      <Button type="submit">Add Department</Button>
    </form>
  );
};

export default DepartmentForm;
