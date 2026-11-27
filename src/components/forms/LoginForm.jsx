import { zodResolver } from '@hookform/resolvers/zod';
import { useForm } from 'react-hook-form';
import { loginSchema } from '../../utils/validationSchemas';
import Button from '../common/Button';
import Input from '../common/Input';

const LoginForm = ({ onSubmit }) => {
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm({
    resolver: zodResolver(loginSchema),
    defaultValues: {
      email: 'citizen@civicpulse.org',
      password: 'password123',
    },
  });

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
      <Input
        id="login-email"
        type="email"
        label="Email Address"
        placeholder="you@civicpulse.org"
        error={errors.email?.message}
        {...register('email')}
      />
      <Input
        id="login-password"
        type="password"
        label="Password"
        placeholder="••••••••"
        error={errors.password?.message}
        {...register('password')}
      />
      <Button type="submit" className="w-full" disabled={isSubmitting}>
        Sign In
      </Button>
    </form>
  );
};

export default LoginForm;
