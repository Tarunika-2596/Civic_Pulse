import { zodResolver } from '@hookform/resolvers/zod';
import { useForm } from 'react-hook-form';
import { ROLES } from '../../utils/constants';
import { registerSchema } from '../../utils/validationSchemas';
import Button from '../common/Button';
import Input from '../common/Input';
import Select from '../common/Select';

const ROLE_OPTIONS = [
  { value: ROLES.CITIZEN, label: 'Citizen' },
  { value: ROLES.MODERATOR, label: 'Moderator' },
  { value: ROLES.DEPARTMENT, label: 'Department Officer' },
  { value: ROLES.ADMIN, label: 'Administrator' },
];

const RegisterForm = ({ onSubmit }) => {
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm({
    resolver: zodResolver(registerSchema),
    defaultValues: {
      role: ROLES.CITIZEN,
    },
  });

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
      <Input
        id="reg-name"
        label="Full Name"
        placeholder="Aarav Sharma"
        error={errors.name?.message}
        {...register('name')}
      />
      <Input
        id="reg-email"
        type="email"
        label="Email Address"
        placeholder="you@example.com"
        error={errors.email?.message}
        {...register('email')}
      />
      <Input
        id="reg-ward"
        label="Ward / Neighborhood"
        placeholder="Ward 12 - Indiranagar"
        error={errors.ward?.message}
        {...register('ward')}
      />
      <Select
        id="reg-role"
        label="Account Role"
        options={ROLE_OPTIONS}
        error={errors.role?.message}
        {...register('role')}
      />
      <Input
        id="reg-password"
        type="password"
        label="Password"
        placeholder="Minimum 6 characters"
        error={errors.password?.message}
        {...register('password')}
      />
      <Button type="submit" className="w-full" disabled={isSubmitting}>
        Create Account
      </Button>
    </form>
  );
};

export default RegisterForm;
