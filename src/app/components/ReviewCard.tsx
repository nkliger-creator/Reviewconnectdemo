import { ThumbsUp } from 'lucide-react';
import { StarRating } from './StarRating';
import { Review, User } from '../data/mockData';
import { formatDistanceToNow } from 'date-fns';

interface ReviewCardProps {
  review: Review;
  user: User;
  onLike: (reviewId: string) => void;
  isLiked: boolean;
  currentUserId: string;
}

export function ReviewCard({ review, user, onLike, isLiked, currentUserId }: ReviewCardProps) {
  const timeAgo = formatDistanceToNow(review.timestamp, { addSuffix: true });
  
  return (
    <div className="bg-zinc-900 rounded-lg p-4">
      <div className="flex items-start gap-3 mb-3">
        <img
          src={user.avatar}
          alt={user.name}
          className="w-10 h-10 rounded-full object-cover"
        />
        <div className="flex-1">
          <div className="flex items-center justify-between mb-1">
            <h4 className="font-medium">{user.name}</h4>
            <span className="text-xs text-gray-500">{timeAgo}</span>
          </div>
          <StarRating rating={review.rating} readonly size="sm" />
        </div>
      </div>
      
      {review.text && (
        <p className="text-gray-300 mb-3 leading-relaxed">
          {review.text}
        </p>
      )}
      
      <div className="flex items-center gap-4 text-sm">
        <button
          onClick={() => onLike(review.id)}
          className={`flex items-center gap-2 transition-colors ${
            isLiked
              ? 'text-blue-400'
              : 'text-gray-400 hover:text-gray-200'
          }`}
        >
          <ThumbsUp className={`w-4 h-4 ${isLiked ? 'fill-blue-400' : ''}`} />
          <span>{review.likes.length}</span>
        </button>
      </div>
    </div>
  );
}
