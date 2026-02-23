import { useState, useEffect } from 'react';
import { NavBar } from '../components/NavBar';
import { ContentCard } from '../components/ContentCard';
import { RatingPrompt } from '../components/RatingPrompt';
import { useAuth } from '../context/AuthContext';
import { Link } from 'react-router';
import {
  contentLibrary,
  mockReviews,
  watchHistory,
  currentUser,
} from '../data/mockData';
import { Play } from 'lucide-react';
import { Button } from '../components/ui/button';

export default function Home() {
  const { user } = useAuth();
  const [showRatingPrompt, setShowRatingPrompt] = useState(false);
  const [promptContent, setPromptContent] = useState<typeof contentLibrary[0] | null>(null);
  
  // Check for unwatched content that needs rating (only for authenticated users)
  useEffect(() => {
    if (user) {
      const needsRating = watchHistory.find(h => h.completed && !h.rated);
      if (needsRating) {
        const content = contentLibrary.find(c => c.id === needsRating.contentId);
        if (content) {
          setPromptContent(content);
          setShowRatingPrompt(true);
        }
      }
    }
  }, [user]);

  const handleRatingSubmit = (rating: number, review?: string) => {
    console.log('Rating submitted:', { rating, review, contentId: promptContent?.id });
    // In a real app, this would save to the backend
  };

  // Featured content
  const featuredContent = contentLibrary[0];
  
  // Get friend ratings for each content
  const getContentWithFriendData = (content: typeof contentLibrary[0]) => {
    const friendReviews = mockReviews.filter(r => r.contentId === content.id);
    const avgRating = friendReviews.length > 0
      ? friendReviews.reduce((sum, r) => sum + r.rating, 0) / friendReviews.length
      : undefined;
    
    return {
      ...content,
      friendsCount: content.friendsWhoRated?.length || 0,
      avgFriendRating: avgRating,
    };
  };

  // Recommended by friends
  const friendRecommended = contentLibrary
    .filter(c => c.friendsWhoRated && c.friendsWhoRated.length >= 2)
    .map(getContentWithFriendData)
    .sort((a, b) => (b.avgFriendRating || 0) - (a.avgFriendRating || 0))
    .slice(0, 6);

  // All content
  const allContent = contentLibrary.map(getContentWithFriendData);

  return (
    <div className="min-h-screen bg-black text-white">
      <NavBar activeTab="home" />
      
      {/* Welcome Banner for Non-Authenticated Users */}
      {!user && (
        <div className="bg-gradient-to-r from-red-600 to-purple-600 py-12 mt-16">
          <div className="container mx-auto px-4 text-center">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              Rate, Review, and Connect with Friends
            </h2>
            <p className="text-lg text-white/90 mb-6 max-w-2xl mx-auto">
              Join Netflix Social Reviews to share your thoughts on shows and movies, 
              discover what your friends are watching, and get personalized recommendations.
            </p>
            <div className="flex gap-4 justify-center">
              <Link to="/signup">
                <Button className="bg-white text-black hover:bg-gray-200 px-8 py-6 text-lg">
                  Sign Up Free
                </Button>
              </Link>
              <Link to="/login">
                <Button
                  variant="outline"
                  className="border-white text-white hover:bg-white hover:text-black px-8 py-6 text-lg"
                >
                  Sign In
                </Button>
              </Link>
            </div>
          </div>
        </div>
      )}
      
      {/* Hero Section */}
      <div className="relative h-[80vh] mb-8">
        <div className="absolute inset-0">
          <img
            src={featuredContent.backdrop}
            alt={featuredContent.title}
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black via-black/50 to-transparent"></div>
        </div>
        
        <div className="relative container mx-auto px-4 h-full flex items-end pb-20">
          <div className="max-w-2xl">
            <h1 className="text-5xl md:text-6xl font-bold mb-4">{featuredContent.title}</h1>
            <p className="text-lg text-gray-300 mb-6">{featuredContent.description}</p>
            
            {featuredContent.friendsWhoRated && featuredContent.friendsWhoRated.length > 0 && (
              <div className="bg-yellow-600/20 border border-yellow-600/50 rounded-lg px-4 py-3 mb-6 inline-block">
                <p className="text-sm">
                  ⭐ <strong>{featuredContent.avgRating?.toFixed(1)}</strong> – Recommended by{' '}
                  <strong>{featuredContent.friendsWhoRated.length} friend{featuredContent.friendsWhoRated.length > 1 ? 's' : ''}</strong>
                </p>
              </div>
            )}
            
            <div className="flex gap-3">
              <Button className="bg-white text-black hover:bg-gray-200 px-8 py-6 text-lg">
                <Play className="w-5 h-5 mr-2 fill-black" />
                Play
              </Button>
              <Button
                variant="outline"
                className="bg-gray-600/50 border-gray-500 text-white hover:bg-gray-600 px-8 py-6 text-lg backdrop-blur-sm"
              >
                More Info
              </Button>
            </div>
          </div>
        </div>
      </div>

      {/* Content Sections */}
      <div className="container mx-auto px-4 pb-20 space-y-12">
        {/* Recommended by Friends */}
        {friendRecommended.length > 0 && (
          <section>
            <h2 className="text-2xl font-semibold mb-4">Recommended by Friends</h2>
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-4">
              {friendRecommended.map((content) => (
                <ContentCard
                  key={content.id}
                  content={content}
                  friendsCount={content.friendsCount}
                  avgFriendRating={content.avgFriendRating}
                />
              ))}
            </div>
          </section>
        )}

        {/* Popular on Netflix */}
        <section>
          <h2 className="text-2xl font-semibold mb-4">Popular on Netflix</h2>
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-4">
            {allContent.map((content) => (
              <ContentCard
                key={content.id}
                content={content}
                friendsCount={content.friendsCount}
                avgFriendRating={content.avgFriendRating}
              />
            ))}
          </div>
        </section>

        {/* Trending Now */}
        <section>
          <h2 className="text-2xl font-semibold mb-4">Trending Now</h2>
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-4">
            {allContent.slice(0, 6).map((content) => (
              <ContentCard
                key={content.id}
                content={content}
                friendsCount={content.friendsCount}
              />
            ))}
          </div>
        </section>
      </div>

      {/* Rating Prompt */}
      {showRatingPrompt && promptContent && (
        <RatingPrompt
          content={promptContent}
          onSubmit={handleRatingSubmit}
          onClose={() => setShowRatingPrompt(false)}
        />
      )}
    </div>
  );
}