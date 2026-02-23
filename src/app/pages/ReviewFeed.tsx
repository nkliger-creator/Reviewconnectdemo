import { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router';
import { NavBar } from '../components/NavBar';
import { ReviewCard } from '../components/ReviewCard';
import { ConnectionSuggestion } from '../components/ConnectionSuggestion';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '../components/ui/tabs';
import { useAuth } from '../context/AuthContext';
import {
  mockReviews,
  allUsers,
  currentUser,
  contentLibrary,
  connectionSuggestions,
  suggestedUsers,
} from '../data/mockData';
import { Bell, TrendingUp } from 'lucide-react';

export default function ReviewFeed() {
  const { user, loading } = useAuth();
  const navigate = useNavigate();
  const [likedReviews, setLikedReviews] = useState<Set<string>>(new Set());
  const [connectedUsers, setConnectedUsers] = useState<Set<string>>(new Set());

  useEffect(() => {
    if (!loading && !user) {
      navigate('/login');
    }
  }, [user, loading, navigate]);

  if (loading) {
    return (
      <div className="min-h-screen bg-black text-white flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-red-600 mx-auto mb-4"></div>
          <p className="text-gray-400">Loading...</p>
        </div>
      </div>
    );
  }

  if (!user) {
    return null;
  }

  const handleLike = (reviewId: string) => {
    setLikedReviews(prev => {
      const newSet = new Set(prev);
      if (newSet.has(reviewId)) {
        newSet.delete(reviewId);
      } else {
        newSet.add(reviewId);
      }
      return newSet;
    });
  };

  const handleConnect = (userId: string) => {
    setConnectedUsers(prev => {
      const newSet = new Set(prev);
      newSet.add(userId);
      return newSet;
    });
  };

  // Sort reviews by timestamp (most recent first)
  const sortedReviews = [...mockReviews].sort(
    (a, b) => b.timestamp.getTime() - a.timestamp.getTime()
  );

  // Get trending content (most reviewed)
  const contentReviewCounts = mockReviews.reduce((acc, review) => {
    acc[review.contentId] = (acc[review.contentId] || 0) + 1;
    return acc;
  }, {} as Record<string, number>);

  const trendingContent = Object.entries(contentReviewCounts)
    .sort(([, a], [, b]) => b - a)
    .slice(0, 5)
    .map(([contentId, count]) => ({
      content: contentLibrary.find(c => c.id === contentId)!,
      reviewCount: count,
    }))
    .filter(item => item.content);

  return (
    <div className="min-h-screen bg-black text-white pb-20 md:pb-8">
      <NavBar activeTab="reviews" />
      
      <div className="container mx-auto px-4 pt-24">
        <div className="mb-8">
          <h1 className="text-3xl md:text-4xl font-bold mb-2">Review & Connect</h1>
          <p className="text-gray-400">
            See what your friends are watching and discover new connections
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {/* Main Feed */}
          <div className="md:col-span-2">
            <Tabs defaultValue="feed" className="w-full">
              <TabsList className="bg-zinc-900 w-full justify-start mb-6">
                <TabsTrigger value="feed" className="flex-1">
                  <Bell className="w-4 h-4 mr-2" />
                  Recent Activity
                </TabsTrigger>
                <TabsTrigger value="trending" className="flex-1">
                  <TrendingUp className="w-4 h-4 mr-2" />
                  Trending
                </TabsTrigger>
              </TabsList>

              <TabsContent value="feed" className="space-y-6">
                {sortedReviews.map((review) => {
                  const user = allUsers.find(u => u.id === review.userId);
                  const content = contentLibrary.find(c => c.id === review.contentId);
                  
                  if (!user || !content) return null;

                  return (
                    <div key={review.id} className="space-y-3">
                      <Link
                        to={`/title/${content.id}`}
                        className="flex items-center gap-3 hover:opacity-80 transition-opacity"
                      >
                        <img
                          src={content.thumbnail}
                          alt={content.title}
                          className="w-16 h-24 object-cover rounded"
                        />
                        <div>
                          <h3 className="font-semibold">{content.title}</h3>
                          <p className="text-sm text-gray-400">
                            {content.genre.join(', ')} • {content.year}
                          </p>
                        </div>
                      </Link>
                      <ReviewCard
                        review={review}
                        user={user}
                        onLike={handleLike}
                        isLiked={likedReviews.has(review.id)}
                        currentUserId={currentUser.id}
                      />
                    </div>
                  );
                })}
              </TabsContent>

              <TabsContent value="trending" className="space-y-6">
                <div className="bg-zinc-900 rounded-lg p-6">
                  <h3 className="text-xl font-semibold mb-4">Most Discussed</h3>
                  <div className="space-y-4">
                    {trendingContent.map(({ content, reviewCount }, index) => (
                      <Link
                        key={content.id}
                        to={`/title/${content.id}`}
                        className="flex items-center gap-4 p-4 bg-zinc-800 rounded-lg hover:bg-zinc-750 transition-colors"
                      >
                        <div className="text-3xl font-bold text-gray-600 w-8">
                          {index + 1}
                        </div>
                        <img
                          src={content.thumbnail}
                          alt={content.title}
                          className="w-16 h-24 object-cover rounded"
                        />
                        <div className="flex-1">
                          <h4 className="font-semibold mb-1">{content.title}</h4>
                          <p className="text-sm text-gray-400">
                            {reviewCount} review{reviewCount > 1 ? 's' : ''} from friends
                          </p>
                          {content.avgRating && (
                            <p className="text-sm text-yellow-400 mt-1">
                              ⭐ {content.avgRating.toFixed(1)} average rating
                            </p>
                          )}
                        </div>
                      </Link>
                    ))}
                  </div>
                </div>
              </TabsContent>
            </Tabs>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Connection Suggestions */}
            <div className="bg-zinc-900 rounded-lg p-6">
              <h3 className="text-xl font-semibold mb-4">Suggested Connections</h3>
              <p className="text-sm text-gray-400 mb-4">
                Connect with people who share your taste
              </p>
              <div className="space-y-4">
                {connectionSuggestions.map((suggestion) => {
                  const user = suggestedUsers.find(u => u.id === suggestion.userId);
                  const sharedContent = suggestion.sharedInterests
                    .map(id => contentLibrary.find(c => c.id === id))
                    .filter(Boolean) as typeof contentLibrary;
                  
                  if (!user || connectedUsers.has(user.id)) return null;

                  return (
                    <ConnectionSuggestion
                      key={user.id}
                      user={user}
                      sharedContent={sharedContent}
                      overlapScore={suggestion.overlapScore}
                      onConnect={handleConnect}
                    />
                  );
                })}
              </div>
            </div>

            {/* Stats */}
            <div className="bg-zinc-900 rounded-lg p-6">
              <h3 className="text-xl font-semibold mb-4">Your Activity</h3>
              <div className="space-y-3">
                <div className="flex justify-between items-center">
                  <span className="text-gray-400">Reviews Written</span>
                  <span className="font-semibold">1</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-gray-400">Content Rated</span>
                  <span className="font-semibold">1</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-gray-400">Friends Connected</span>
                  <span className="font-semibold">5</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-gray-400">Review Likes</span>
                  <span className="font-semibold">3</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}