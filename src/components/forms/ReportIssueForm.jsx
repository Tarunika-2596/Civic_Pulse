import { zodResolver } from '@hookform/resolvers/zod';
import { useForm } from 'react-hook-form';
import { mockCategories } from '../../data/mockCategories';
import { ISSUE_SEVERITIES } from '../../utils/constants';
import { reportIssueSchema } from '../../utils/validationSchemas';
import Button from '../common/Button';
import Input from '../common/Input';
import Select from '../common/Select';
import Textarea from '../common/Textarea';
import ImageUploader from './ImageUploader';

const SEVERITY_OPTIONS = [
  { value: ISSUE_SEVERITIES.LOW, label: 'Low' },
  { value: ISSUE_SEVERITIES.MEDIUM, label: 'Medium' },
  { value: ISSUE_SEVERITIES.HIGH, label: 'High' },
  { value: ISSUE_SEVERITIES.CRITICAL, label: 'Critical' },
];

const CATEGORY_OPTIONS = [
  { value: '', label: 'Select a category' },
  ...mockCategories.map((cat) => ({ value: cat.name, label: cat.name })),
];

const ReportIssueForm = ({ onSubmit }) => {
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm({
    resolver: zodResolver(reportIssueSchema),
    defaultValues: {
      severity: ISSUE_SEVERITIES.MEDIUM,
      category: '',
    },
  });

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
      <Input
        id="issue-title"
        label="Issue Title"
        placeholder="Briefly describe the civic issue"
        error={errors.title?.message}
        {...register('title')}
      />
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <Select
          id="issue-category"
          label="Category"
          options={CATEGORY_OPTIONS}
          error={errors.category?.message}
          {...register('category')}
        />
        <Select
          id="issue-severity"
          label="Severity"
          options={SEVERITY_OPTIONS}
          error={errors.severity?.message}
          {...register('severity')}
        />
      </div>
      <Input
        id="issue-address"
        label="Address / Landmark"
        placeholder="e.g., 4th Block Park Lane, Koramangala"
        error={errors.address?.message}
        {...register('address')}
      />
      <Textarea
        id="issue-description"
        label="Detailed Description"
        placeholder="Provide helpful details so the field team can resolve it quickly..."
        error={errors.description?.message}
        {...register('description')}
      />
      <ImageUploader />
      <div className="pt-2">
        <Button type="submit" disabled={isSubmitting}>
          Submit Issue Report
        </Button>
      </div>
    </form>
  );
};

export default ReportIssueForm;
