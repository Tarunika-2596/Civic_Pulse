import { Link, useNavigate } from 'react-router-dom';
import { toast } from 'sonner';
import RegisterForm from '../../components/forms/RegisterForm';
import useAuth from '../../hooks/useAuth';
import authService from '../../services/authService';

const RegisterPage = () => {
  const navigate = useNavigate();
  const { signIn } = useAuth();

  const handleRegister = async (values) => {
    const result = await authService.register(values);
    signIn(result);
    toast.success('Account created successfully!');
    navigate('/dashboard');
  };

  return (
    <div>
      <h1 className="text-xl font-bold text-[#0F172A]">Create your CivicPulse account</h1>
      <p className="mt-1 text-sm text-slate-500">Join citizens improving local infrastructure.</p>

      <div className="mt-6">
        <RegisterForm onSubmit={handleRegister} />
      </div>

      <p className="mt-6 text-center text-sm text-slate-500">
        Already have an account?{' '}
        <Link to="/login" className="font-medium text-[#0D9488] hover:underline">
          Sign in
        </Link>
      </p>
    </div>
  );
};

export default RegisterPage;
