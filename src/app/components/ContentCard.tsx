import { Link } from 'react-router';
import { Content } from '../data/mockData';
import { Users } from 'lucide-react';

interface ContentCardProps {
  content: Content;
  friendsCount?: number;
  avgFriendRating?: number;
}

export function ContentCard({ content, friendsCount, avgFriendRating }: ContentCardProps) {
  return (
    <Link to={`/title/${content.id}`} className="group block">
      <div className="relative aspect-[2/3] rounded overflow-hidden mb-2">
        <img
          src={content.thumbnail}
          alt={content.title}
          className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-110"
        />
        {friendsCount && friendsCount > 0 && (
          <div className="absolute top-2 right-2 bg-black/80 backdrop-blur-sm px-2 py-1 rounded-full flex items-center gap-1 text-xs">
            <Users className="w-3 h-3" />
            <span>{friendsCount} friend{friendsCount > 1 ? 's' : ''}</span>
          </div>
        )}
        {avgFriendRating && (
          <div className="absolute bottom-2 left-2 bg-red-600 px-2 py-1 rounded text-xs font-semibold">
            ⭐ {avgFriendRating.toFixed(1)} by friends
          </div>
        )}
      </div>
      <h3 className="text-sm font-medium group-hover:text-gray-300 transition-colors truncate">
        {content.title}
      </h3>
    </Link>
  );
}
