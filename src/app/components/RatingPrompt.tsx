import { useState } from 'react';
import { X } from 'lucide-react';
import { StarRating } from './StarRating';
import { Button } from './ui/button';
import { Textarea } from './ui/textarea';
import { Content } from '../data/mockData';

interface RatingPromptProps {
  content: Content;
  onSubmit: (rating: number, review?: string) => void;
  onClose: () => void;
}

export function RatingPrompt({ content, onSubmit, onClose }: RatingPromptProps) {
  const [rating, setRating] = useState(0);
  const [review, setReview] = useState('');
  const maxChars = 250;

  const handleSubmit = () => {
    if (rating > 0) {
      onSubmit(rating, review.trim() || undefined);
      onClose();
    }
  };

  return (
    <div className="fixed inset-0 bg-black/80 flex items-center justify-center z-50 p-4">
      <div className="bg-zinc-900 rounded-lg max-w-2xl w-full p-6 relative">
        <button
          onClick={onClose}
          className="absolute right-4 top-4 text-gray-400 hover:text-white transition-colors"
        >
          <X className="w-6 h-6" />
        </button>

        <div className="mb-6">
          <h2 className="text-2xl mb-2">Rate {content.title}</h2>
          <p className="text-gray-400">
            Share your thoughts and help your friends discover great content
          </p>
        </div>

        <div className="flex items-start gap-6 mb-6">
          <img
            src={content.thumbnail}
            alt={content.title}
            className="w-32 h-48 object-cover rounded"
          />
          <div className="flex-1">
            <div className="mb-4">
              <label className="block text-sm mb-2">Your Rating</label>
              <StarRating rating={rating} onChange={setRating} size="lg" />
              {rating > 0 && (
                <p className="text-sm text-gray-400 mt-2">
                  {rating === 1 && 'Not for me'}
                  {rating === 2 && 'It was okay'}
                  {rating === 3 && 'Good'}
                  {rating === 4 && 'Really liked it'}
                  {rating === 5 && 'Loved it!'}
                </p>
              )}
            </div>

            <div>
              <label className="block text-sm mb-2">
                Write a review <span className="text-gray-500">(optional)</span>
              </label>
              <Textarea
                value={review}
                onChange={(e) => setReview(e.target.value.slice(0, maxChars))}
                placeholder="What did you think? Share your thoughts with friends..."
                className="bg-zinc-800 border-zinc-700 text-white min-h-[100px] resize-none"
                maxLength={maxChars}
              />
              <div className="text-xs text-gray-400 mt-1 text-right">
                {review.length}/{maxChars} characters
              </div>
            </div>
          </div>
        </div>

        <div className="flex gap-3 justify-end">
          <Button
            onClick={onClose}
            variant="outline"
            className="bg-transparent border-gray-600 text-white hover:bg-zinc-800"
          >
            Skip
          </Button>
          <Button
            onClick={handleSubmit}
            disabled={rating === 0}
            className="bg-red-600 hover:bg-red-700 text-white"
          >
            Submit Rating
          </Button>
        </div>
      </div>
    </div>
  );
}
