// Mock data for Netflix Rating Feature

export interface User {
  id: string;
  name: string;
  avatar: string;
  isCurrentUser?: boolean;
}

export interface Review {
  id: string;
  userId: string;
  contentId: string;
  rating: number;
  text?: string;
  timestamp: Date;
  likes: string[]; // user IDs who liked this review
}

export interface Content {
  id: string;
  title: string;
  thumbnail: string;
  backdrop: string;
  genre: string[];
  year: number;
  duration: string;
  description: string;
  avgRating?: number;
  friendsWhoRated?: string[]; // user IDs
}

export interface Connection {
  userId: string;
  sharedInterests: string[]; // content IDs they both liked
  overlapScore: number;
}

export interface WatchHistory {
  contentId: string;
  timestamp: Date;
  completed: boolean;
  rated: boolean;
}

// Current user
export const currentUser: User = {
  id: 'user-1',
  name: 'You',
  avatar: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=150&h=150&fit=crop',
  isCurrentUser: true,
};

// Friends
export const friends: User[] = [
  {
    id: 'user-2',
    name: 'Sarah Chen',
    avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=150&h=150&fit=crop',
  },
  {
    id: 'user-3',
    name: 'Marcus Johnson',
    avatar: 'https://images.unsplash.com/photo-1599566150163-29194dcaad36?w=150&h=150&fit=crop',
  },
  {
    id: 'user-4',
    name: 'Emily Rodriguez',
    avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=150&h=150&fit=crop',
  },
  {
    id: 'user-5',
    name: 'David Kim',
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&h=150&fit=crop',
  },
  {
    id: 'user-6',
    name: 'Alex Thompson',
    avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=150&h=150&fit=crop',
  },
];

// All users including current user
export const allUsers: User[] = [currentUser, ...friends];

// Mock content library
export const contentLibrary: Content[] = [
  {
    id: 'content-1',
    title: 'The Midnight Code',
    thumbnail: 'https://images.unsplash.com/photo-1536440136628-849c177e76a1?w=300&h=450&fit=crop',
    backdrop: 'https://images.unsplash.com/photo-1536440136628-849c177e76a1?w=1200&h=675&fit=crop',
    genre: ['Thriller', 'Crime'],
    year: 2024,
    duration: '2h 15m',
    description: 'A brilliant hacker uncovers a conspiracy that threatens to expose the world\'s most powerful tech companies.',
    avgRating: 4.5,
    friendsWhoRated: ['user-2', 'user-3', 'user-4'],
  },
  {
    id: 'content-2',
    title: 'Echoes of Tomorrow',
    thumbnail: 'https://images.unsplash.com/photo-1518676590629-3dcbd9c5a5c9?w=300&h=450&fit=crop',
    backdrop: 'https://images.unsplash.com/photo-1518676590629-3dcbd9c5a5c9?w=1200&h=675&fit=crop',
    genre: ['Sci-Fi', 'Drama'],
    year: 2025,
    duration: '1h 58m',
    description: 'In a world where time travel exists, one woman must prevent a catastrophic future.',
    avgRating: 4.2,
    friendsWhoRated: ['user-2', 'user-5'],
  },
  {
    id: 'content-3',
    title: 'Hearts in Bloom',
    thumbnail: 'https://images.unsplash.com/photo-1478720568477-152d9b164e26?w=300&h=450&fit=crop',
    backdrop: 'https://images.unsplash.com/photo-1478720568477-152d9b164e26?w=1200&h=675&fit=crop',
    genre: ['Romance', 'Comedy'],
    year: 2024,
    duration: '1h 42m',
    description: 'Two florists compete for the same storefront, but find themselves falling for each other.',
    avgRating: 3.8,
    friendsWhoRated: ['user-4', 'user-6'],
  },
  {
    id: 'content-4',
    title: 'The Last Guardian',
    thumbnail: 'https://images.unsplash.com/photo-1485846234645-a62644f84728?w=300&h=450&fit=crop',
    backdrop: 'https://images.unsplash.com/photo-1485846234645-a62644f84728?w=1200&h=675&fit=crop',
    genre: ['Action', 'Adventure'],
    year: 2025,
    duration: '2h 28m',
    description: 'An ancient warrior must protect humanity from supernatural forces threatening to destroy the world.',
    avgRating: 4.7,
    friendsWhoRated: ['user-2', 'user-3', 'user-5', 'user-6'],
  },
  {
    id: 'content-5',
    title: 'Whispers in the Dark',
    thumbnail: 'https://images.unsplash.com/photo-1509347528160-9a9e33742cdb?w=300&h=450&fit=crop',
    backdrop: 'https://images.unsplash.com/photo-1509347528160-9a9e33742cdb?w=1200&h=675&fit=crop',
    genre: ['Horror', 'Mystery'],
    year: 2024,
    duration: '1h 35m',
    description: 'A family moves into their dream home, only to discover it harbors terrifying secrets.',
    avgRating: 3.5,
    friendsWhoRated: ['user-3'],
  },
  {
    id: 'content-6',
    title: 'Quantum Paradox',
    thumbnail: 'https://images.unsplash.com/photo-1518173835740-f5d14111d76a?w=300&h=450&fit=crop',
    backdrop: 'https://images.unsplash.com/photo-1518173835740-f5d14111d76a?w=1200&h=675&fit=crop',
    genre: ['Sci-Fi', 'Thriller'],
    year: 2025,
    duration: '2h 5m',
    description: 'Scientists discover a parallel universe and must prevent a collision between worlds.',
    avgRating: 4.3,
    friendsWhoRated: ['user-2', 'user-4', 'user-5'],
  },
];

// Mock reviews
export const mockReviews: Review[] = [
  {
    id: 'review-1',
    userId: 'user-2',
    contentId: 'content-1',
    rating: 5,
    text: 'Absolutely gripping from start to finish! The plot twists kept me on the edge of my seat.',
    timestamp: new Date('2026-02-20T14:30:00'),
    likes: ['user-1', 'user-3', 'user-4'],
  },
  {
    id: 'review-2',
    userId: 'user-3',
    contentId: 'content-1',
    rating: 4,
    text: 'Great thriller with excellent pacing. Some parts were predictable but still very enjoyable.',
    timestamp: new Date('2026-02-19T20:15:00'),
    likes: ['user-1', 'user-2'],
  },
  {
    id: 'review-3',
    userId: 'user-4',
    contentId: 'content-1',
    rating: 5,
    text: 'One of the best thrillers I\'ve seen this year. The cinematography is stunning!',
    timestamp: new Date('2026-02-18T19:45:00'),
    likes: ['user-1', 'user-2', 'user-3', 'user-5'],
  },
  {
    id: 'review-4',
    userId: 'user-2',
    contentId: 'content-2',
    rating: 4,
    text: 'Mind-bending and emotional. The concept is executed beautifully.',
    timestamp: new Date('2026-02-17T16:20:00'),
    likes: ['user-1', 'user-5'],
  },
  {
    id: 'review-5',
    userId: 'user-5',
    contentId: 'content-2',
    rating: 4,
    text: 'The time travel logic is a bit confusing but the story is compelling.',
    timestamp: new Date('2026-02-16T21:00:00'),
    likes: ['user-1', 'user-2'],
  },
  {
    id: 'review-6',
    userId: 'user-4',
    contentId: 'content-3',
    rating: 4,
    text: 'Such a sweet and funny movie! Perfect for a cozy night in.',
    timestamp: new Date('2026-02-15T18:30:00'),
    likes: ['user-1', 'user-6'],
  },
  {
    id: 'review-7',
    userId: 'user-6',
    contentId: 'content-3',
    rating: 3,
    text: 'Cute but predictable. Still enjoyed the chemistry between the leads.',
    timestamp: new Date('2026-02-14T20:00:00'),
    likes: ['user-1'],
  },
  {
    id: 'review-8',
    userId: 'user-2',
    contentId: 'content-4',
    rating: 5,
    text: 'Epic action sequences! This is what blockbusters should be.',
    timestamp: new Date('2026-02-20T22:00:00'),
    likes: ['user-1', 'user-3', 'user-5', 'user-6'],
  },
  {
    id: 'review-9',
    userId: 'user-3',
    contentId: 'content-4',
    rating: 5,
    text: 'Non-stop excitement. The fight choreography is incredible!',
    timestamp: new Date('2026-02-19T23:30:00'),
    likes: ['user-1', 'user-2', 'user-5'],
  },
  {
    id: 'review-10',
    userId: 'user-5',
    contentId: 'content-4',
    rating: 4,
    text: 'Amazing visuals and a solid story. A few pacing issues but overall excellent.',
    timestamp: new Date('2026-02-18T17:15:00'),
    likes: ['user-1', 'user-2'],
  },
  {
    id: 'review-11',
    userId: 'user-3',
    contentId: 'content-5',
    rating: 3,
    text: 'Pretty standard horror fare. Some genuinely creepy moments though.',
    timestamp: new Date('2026-02-17T22:45:00'),
    likes: ['user-1'],
  },
  {
    id: 'review-12',
    userId: 'user-2',
    contentId: 'content-6',
    rating: 4,
    text: 'Complex and thought-provoking. You\'ll be thinking about it for days.',
    timestamp: new Date('2026-02-21T10:30:00'),
    likes: ['user-1', 'user-4', 'user-5'],
  },
  {
    id: 'review-13',
    userId: 'user-4',
    contentId: 'content-6',
    rating: 5,
    text: 'Brilliant sci-fi that doesn\'t dumb things down. Highly recommend!',
    timestamp: new Date('2026-02-20T19:20:00'),
    likes: ['user-1', 'user-2', 'user-5'],
  },
  {
    id: 'review-14',
    userId: 'user-5',
    contentId: 'content-6',
    rating: 4,
    text: 'Great concept with solid execution. The ending left me wanting more.',
    timestamp: new Date('2026-02-19T15:10:00'),
    likes: ['user-1', 'user-2'],
  },
];

// Mock connection suggestions
export const connectionSuggestions: Connection[] = [
  {
    userId: 'user-7',
    sharedInterests: ['content-1', 'content-4'],
    overlapScore: 85,
  },
  {
    userId: 'user-8',
    sharedInterests: ['content-2', 'content-6'],
    overlapScore: 78,
  },
];

// Additional users for suggestions
export const suggestedUsers: User[] = [
  {
    id: 'user-7',
    name: 'Jessica Park',
    avatar: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=150&h=150&fit=crop',
  },
  {
    id: 'user-8',
    name: 'Ryan Foster',
    avatar: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=150&h=150&fit=crop',
  },
];

// Mock watch history
export const watchHistory: WatchHistory[] = [
  {
    contentId: 'content-1',
    timestamp: new Date('2026-02-21T19:00:00'),
    completed: true,
    rated: false, // This will trigger the rating prompt
  },
  {
    contentId: 'content-4',
    timestamp: new Date('2026-02-18T20:30:00'),
    completed: true,
    rated: true,
  },
];

// User's own reviews
export const userReviews: Review[] = [
  {
    id: 'review-user-1',
    userId: 'user-1',
    contentId: 'content-4',
    rating: 5,
    text: 'Absolutely loved this! The action was incredible and the story kept me engaged throughout.',
    timestamp: new Date('2026-02-18T22:00:00'),
    likes: ['user-2', 'user-3', 'user-5'],
  },
];
