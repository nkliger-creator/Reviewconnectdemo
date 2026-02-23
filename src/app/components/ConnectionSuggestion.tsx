import { UserPlus, Users } from 'lucide-react';
import { User, Content } from '../data/mockData';
import { Button } from './ui/button';

interface ConnectionSuggestionProps {
  user: User;
  sharedContent: Content[];
  overlapScore: number;
  onConnect: (userId: string) => void;
}

export function ConnectionSuggestion({ user, sharedContent, overlapScore, onConnect }: ConnectionSuggestionProps) {
  return (
    <div className="bg-zinc-900 rounded-lg p-4 flex items-start gap-4">
      <img
        src={user.avatar}
        alt={user.name}
        className="w-16 h-16 rounded-full object-cover"
      />
      <div className="flex-1">
        <div className="flex items-start justify-between mb-2">
          <div>
            <h4 className="font-medium mb-1">{user.name}</h4>
            <div className="flex items-center gap-2 text-sm text-gray-400">
              <Users className="w-4 h-4" />
              <span>{overlapScore}% match</span>
            </div>
          </div>
          <Button
            onClick={() => onConnect(user.id)}
            size="sm"
            className="bg-white text-black hover:bg-gray-200"
          >
            <UserPlus className="w-4 h-4 mr-1" />
            Connect
          </Button>
        </div>
        <div className="text-sm text-gray-400">
          You both loved: {sharedContent.map(c => c.title).join(', ')}
        </div>
      </div>
    </div>
  );
}
