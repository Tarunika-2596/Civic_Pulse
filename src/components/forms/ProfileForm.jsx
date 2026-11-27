import { zodResolver } from '@hookform/resolvers/zod';
import { useForm } from 'react-hook-form';
import { profileSchema } from '../../utils/validationSchemas';
import Button from '../common/Button';
import Input from '../common/Input';

const ProfileForm = ({ defaultValues, onSubmit }) => {
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm({
    resolver: zodResolver(profileSchema),
    defaultValues: {
      name: defaultValues?.name || '',
      phone: defaultValues?.phone || '',
      ward: defaultValues?.ward || '',
    },
  });

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
      <Input
        id="profile-name"
        label="Full Name"
        error={errors.name?.message}
        {...register('name')}
      />
      <Input
        id="profile-phone"
        label="Phone Number"
        error={errors.phone?.message}
        {...register('phone')}
      />
      <Input
        id="profile-ward"
        label="Ward / Locality"
        error={errors.ward?.message}
        {...register('ward')}
      />
      <Button type="submit" disabled={isSubmitting}>
        Save Changes
      </Button>
    </form>
  );
};

export default ProfileForm;
