import { useState } from 'react';
import { formatRelativeTime } from '../../utils/dateUtils';
import Button from '../common/Button';

const IssueComments = ({ comments = [], onAddComment }) => {
  const [text, setText] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!text.trim()) return;
    onAddComment?.(text.trim());
    setText('');
  };

  return (
    <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
      <h3 className="mb-4 text-base font-semibold text-[#0F172A]">
        Comments ({comments.length})
      </h3>
      <div className="space-y-3">
        {comments.length === 0 ? (
          <p className="text-sm text-slate-500">No comments yet. Be the first to add an update.</p>
        ) : (
          comments.map((comment) => (
            <div key={comment.id} className="rounded-lg bg-slate-50 p-3">
              <div className="flex items-center justify-between text-xs">
                <span className="font-semibold text-slate-800">{comment.authorName}</span>
                <span className="text-slate-400">{formatRelativeTime(comment.createdAt)}</span>
              </div>
              <p className="mt-1 text-sm text-slate-700">{comment.text}</p>
            </div>
          ))
        )}
      </div>

      <form onSubmit={handleSubmit} className="mt-4 flex gap-2">
        <input
          type="text"
          value={text}
          onChange={(e) => setText(e.target.value)}
          placeholder="Write a comment..."
          className="flex-1 rounded-lg border border-slate-300 px-3 py-2 text-sm focus:border-[#0D9488] focus:outline-none"
        />
        <Button type="submit" size="sm">
          Post
        </Button>
      </form>
    </div>
  );
};

export default IssueComments;
