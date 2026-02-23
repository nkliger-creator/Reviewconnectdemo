import { useState } from 'react';
import { useParams, Link } from 'react-router';
import { NavBar } from '../components/NavBar';
import { StarRating } from '../components/StarRating';
import { ReviewCard } from '../components/ReviewCard';
import { Button } from '../components/ui/button';
import { Textarea } from '../components/ui/textarea';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '../components/ui/tabs';
import { useAuth } from '../context/AuthContext';
import {
  contentLibrary,
  mockReviews,
  allUsers,
  currentUser,
  userReviews,
} from '../data/mockData';
import { Play, Plus, Share2, ChevronLeft, Edit3, Trash2 } from 'lucide-react';

export default function TitleDetail() {
  const { user } = useAuth();
  const { id } = useParams<{ id: string }>();
  const content = contentLibrary.find(c => c.id === id);
  
  const [userRating, setUserRating] = useState<number>(0);
  const [userReviewText, setUserReviewText] = useState('');
  const [isEditingReview, setIsEditingReview] = useState(false);
  const [likedReviews, setLikedReviews] = useState<Set<string>>(new Set());
  
  if (!content) {
    return (
      <div className="min-h-screen bg-black text-white flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl mb-4">Content not found</h1>
          <Link to="/" className="text-blue-400 hover:underline">
            Return to Browse
          </Link>
        </div>
      </div>
    );
  }

  // Get reviews for this content
  const contentReviews = mockReviews.filter(r => r.contentId === content.id);
  const userOwnReview = userReviews.find(r => r.contentId === content.id);
  
  // Calculate friend ratings
  const friendRatings = contentReviews.map(r => r.rating);
  const avgFriendRating = friendRatings.length > 0
    ? friendRatings.reduce((sum, r) => sum + r, 0) / friendRatings.length
    : null;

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

  const handleSubmitReview = () => {
    if (userRating > 0) {
      console.log('Submitting review:', { rating: userRating, text: userReviewText });
      setIsEditingReview(false);
      // In a real app, this would save to backend
    }
  };

  const handleDeleteReview = () => {
    console.log('Deleting review');
    setUserRating(0);
    setUserReviewText('');
    // In a real app, this would delete from backend
  };

  const maxChars = 250;

  return (
    <div className="min-h-screen bg-black text-white">
      <NavBar />
      
      {/* Back Button */}
      <div className="container mx-auto px-4 pt-24 pb-4">
        <Link to="/" className="inline-flex items-center text-gray-400 hover:text-white transition-colors">
          <ChevronLeft className="w-5 h-5" />
          <span>Back to Browse</span>
        </Link>
      </div>

      {/* Hero Section */}
      <div className="relative h-[60vh] mb-8">
        <div className="absolute inset-0">
          <img
            src={content.backdrop}
            alt={content.title}
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black via-black/60 to-transparent"></div>
        </div>
        
        <div className="relative container mx-auto px-4 h-full flex items-end pb-12">
          <div className="max-w-3xl">
            <h1 className="text-4xl md:text-5xl font-bold mb-4">{content.title}</h1>
            <div className="flex flex-wrap items-center gap-4 text-sm text-gray-300 mb-4">
              <span>{content.year}</span>
              <span>•</span>
              <span>{content.duration}</span>
              <span>•</span>
              <span>{content.genre.join(', ')}</span>
            </div>
            
            <div className="flex gap-3 mb-6">
              <Button className="bg-white text-black hover:bg-gray-200 px-6">
                <Play className="w-5 h-5 mr-2 fill-black" />
                Play
              </Button>
              <Button variant="outline" className="bg-gray-600/50 border-gray-500 text-white hover:bg-gray-600 backdrop-blur-sm">
                <Plus className="w-5 h-5 mr-2" />
                My List
              </Button>
              <Button variant="outline" className="bg-gray-600/50 border-gray-500 text-white hover:bg-gray-600 backdrop-blur-sm">
                <Share2 className="w-5 h-5" />
              </Button>
            </div>
          </div>
        </div>
      </div>

      {/* Content Tabs */}
      <div className="container mx-auto px-4 pb-20">
        <Tabs defaultValue="overview" className="w-full">
          <TabsList className="bg-zinc-900 border-b border-zinc-800 w-full justify-start rounded-none h-auto p-0">
            <TabsTrigger
              value="overview"
              className="rounded-none border-b-2 border-transparent data-[state=active]:border-red-600 data-[state=active]:bg-transparent px-6 py-3"
            >
              Overview
            </TabsTrigger>
            <TabsTrigger
              value="reviews"
              className="rounded-none border-b-2 border-transparent data-[state=active]:border-red-600 data-[state=active]:bg-transparent px-6 py-3"
            >
              Reviews ({contentReviews.length})
            </TabsTrigger>
          </TabsList>

          <TabsContent value="overview" className="mt-6">
            <div className="grid md:grid-cols-3 gap-8">
              <div className="md:col-span-2 space-y-6">
                <div>
                  <h3 className="text-xl font-semibold mb-2">Synopsis</h3>
                  <p className="text-gray-300 leading-relaxed">{content.description}</p>
                </div>

                {avgFriendRating && (
                  <div className="bg-gradient-to-r from-red-600/20 to-purple-600/20 border border-red-600/30 rounded-lg p-6">
                    <h3 className="text-lg font-semibold mb-3">What Your Friends Think</h3>
                    <div className="flex items-center gap-4 mb-3">
                      <div className="text-4xl font-bold">{avgFriendRating.toFixed(1)}</div>
                      <div>
                        <StarRating rating={avgFriendRating} readonly size="md" />
                        <p className="text-sm text-gray-400 mt-1">
                          Based on {contentReviews.length} friend{contentReviews.length > 1 ? 's' : ''}
                        </p>
                      </div>
                    </div>
                    <p className="text-sm text-gray-300">
                      {contentReviews.length} of your friends rated this highly
                    </p>
                  </div>
                )}
              </div>

              <div className="space-y-6">
                {/* Your Rating */}
                <div className="bg-zinc-900 rounded-lg p-6">
                  <h3 className="text-lg font-semibold mb-4">Your Rating</h3>
                  
                  {!user ? (
                    <div className="text-center py-6">
                      <p className="text-gray-400 mb-4">Sign in to rate and review</p>
                      <Link to="/login">
                        <Button className="w-full bg-red-600 hover:bg-red-700">
                          Sign In to Rate
                        </Button>
                      </Link>
                    </div>
                  ) : !userOwnReview && !isEditingReview ? (
                    <div>
                      <StarRating rating={userRating} onChange={setUserRating} size="lg" />
                      {userRating > 0 && (
                        <div className="mt-4">
                          <Textarea
                            value={userReviewText}
                            onChange={(e) => setUserReviewText(e.target.value.slice(0, maxChars))}
                            placeholder="Share your thoughts (optional)..."
                            className="bg-zinc-800 border-zinc-700 text-white min-h-[80px] resize-none mb-2"
                            maxLength={maxChars}
                          />
                          <div className="text-xs text-gray-400 mb-3 text-right">
                            {userReviewText.length}/{maxChars}
                          </div>
                          <Button
                            onClick={handleSubmitReview}
                            className="w-full bg-red-600 hover:bg-red-700"
                          >
                            Submit Rating
                          </Button>
                        </div>
                      )}
                    </div>
                  ) : userOwnReview && !isEditingReview ? (
                    <div>
                      <StarRating rating={userOwnReview.rating} readonly size="md" />
                      {userOwnReview.text && (
                        <p className="text-gray-300 mt-3 mb-4">{userOwnReview.text}</p>
                      )}
                      <div className="flex gap-2">
                        <Button
                          onClick={() => setIsEditingReview(true)}
                          variant="outline"
                          size="sm"
                          className="flex-1 border-gray-600 text-white hover:bg-zinc-800"
                        >
                          <Edit3 className="w-4 h-4 mr-1" />
                          Edit
                        </Button>
                        <Button
                          onClick={handleDeleteReview}
                          variant="outline"
                          size="sm"
                          className="flex-1 border-gray-600 text-red-400 hover:bg-zinc-800 hover:text-red-300"
                        >
                          <Trash2 className="w-4 h-4 mr-1" />
                          Delete
                        </Button>
                      </div>
                    </div>
                  ) : null}
                </div>
              </div>
            </div>
          </TabsContent>

          <TabsContent value="reviews" className="mt-6">
            <div className="space-y-4">
              {contentReviews.length === 0 ? (
                <div className="text-center py-12 text-gray-400">
                  <p>No reviews from friends yet. Be the first to share your thoughts!</p>
                </div>
              ) : (
                <>
                  {avgFriendRating && (
                    <div className="bg-zinc-900 rounded-lg p-6 mb-6">
                      <div className="flex items-center justify-between">
                        <div>
                          <h3 className="text-xl font-semibold mb-2">Friend Reviews</h3>
                          <p className="text-gray-400">See what your friends think</p>
                        </div>
                        <div className="text-right">
                          <div className="text-3xl font-bold">{avgFriendRating.toFixed(1)}</div>
                          <StarRating rating={avgFriendRating} readonly size="sm" />
                        </div>
                      </div>
                    </div>
                  )}
                  
                  {contentReviews.map((review) => {
                    const user = allUsers.find(u => u.id === review.userId);
                    if (!user) return null;
                    
                    return (
                      <ReviewCard
                        key={review.id}
                        review={review}
                        user={user}
                        onLike={handleLike}
                        isLiked={likedReviews.has(review.id)}
                        currentUserId={currentUser.id}
                      />
                    );
                  })}
                </>
              )}
            </div>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
}