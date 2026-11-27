import { ThumbsUp } from 'lucide-react';
import Button from '../common/Button';

const IssueSupport = ({ upvotes = 0, onUpvote }) => {
  return (
    <div className="flex items-center justify-between rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
      <div>
        <h3 className="text-sm font-semibold text-[#0F172A]">Community Support</h3>
        <p className="text-xs text-slate-500">
          {upvotes} citizens have upvoted this issue for priority attention.
        </p>
      </div>
      <Button variant="outline" size="sm" onClick={onUpvote}>
        <ThumbsUp className="h-4 w-4 text-[#0D9488]" />
        Upvote ({upvotes})
      </Button>
    </div>
  );
};

export default IssueSupport;
