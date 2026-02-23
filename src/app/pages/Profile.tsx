import { NavBar } from '../components/NavBar';
import { StarRating } from '../components/StarRating';
import { currentUser, userReviews, contentLibrary, friends, allUsers } from '../data/mockData';
import { Settings, Users, Bell } from 'lucide-react';
import { Button } from '../components/ui/button';
import { Switch } from '../components/ui/switch';
import { Link, useNavigate } from 'react-router';
import { useAuth } from '../context/AuthContext';
import { useEffect } from 'react';

export default function Profile() {
  const { user, loading } = useAuth();
  const navigate = useNavigate();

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

  const userReviewWithContent = userReviews.map(review => ({
    review,
    content: contentLibrary.find(c => c.id === review.contentId)!,
  }));

  return (
    <div className="min-h-screen bg-black text-white pb-20 md:pb-8">
      <NavBar activeTab="profile" />
      
      <div className="container mx-auto px-4 pt-24">
        {/* Profile Header */}
        <div className="bg-gradient-to-r from-red-600/20 to-purple-600/20 rounded-lg p-8 mb-8">
          <div className="flex items-start justify-between">
            <div className="flex items-center gap-6">
              <div className="w-24 h-24 rounded-full bg-gradient-to-br from-red-600 to-purple-600 flex items-center justify-center text-3xl font-bold border-4 border-white/10">
                {user.name.charAt(0).toUpperCase()}
              </div>
              <div>
                <h1 className="text-3xl font-bold mb-2">{user.name}</h1>
                <p className="text-sm text-gray-400 mb-2">{user.email}</p>
                <div className="flex items-center gap-6 text-sm text-gray-300">
                  <div>
                    <span className="font-semibold text-white">{friends.length}</span> Friends
                  </div>
                  <div>
                    <span className="font-semibold text-white">{userReviews.length}</span> Reviews
                  </div>
                  <div>
                    <span className="font-semibold text-white">15</span> Ratings
                  </div>
                </div>
              </div>
            </div>
            <Button variant="outline" className="border-gray-600 text-white hover:bg-zinc-800">
              <Settings className="w-4 h-4 mr-2" />
              Edit Profile
            </Button>
          </div>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {/* Main Content */}
          <div className="md:col-span-2 space-y-8">
            {/* Your Reviews */}
            <section>
              <h2 className="text-2xl font-semibold mb-4">Your Reviews</h2>
              {userReviewWithContent.length === 0 ? (
                <div className="bg-zinc-900 rounded-lg p-12 text-center">
                  <p className="text-gray-400 mb-4">You haven't written any reviews yet</p>
                  <Link to="/">
                    <Button className="bg-red-600 hover:bg-red-700">
                      Start Watching
                    </Button>
                  </Link>
                </div>
              ) : (
                <div className="space-y-4">
                  {userReviewWithContent.map(({ review, content }) => (
                    <Link
                      key={review.id}
                      to={`/title/${content.id}`}
                      className="block bg-zinc-900 rounded-lg p-6 hover:bg-zinc-850 transition-colors"
                    >
                      <div className="flex gap-4">
                        <img
                          src={content.thumbnail}
                          alt={content.title}
                          className="w-24 h-36 object-cover rounded"
                        />
                        <div className="flex-1">
                          <h3 className="text-xl font-semibold mb-2">{content.title}</h3>
                          <StarRating rating={review.rating} readonly size="sm" />
                          {review.text && (
                            <p className="text-gray-300 mt-3 leading-relaxed">{review.text}</p>
                          )}
                          <div className="mt-3 text-sm text-gray-400">
                            {review.likes.length} friend{review.likes.length !== 1 ? 's' : ''} liked this
                          </div>
                        </div>
                      </div>
                    </Link>
                  ))}
                </div>
              )}
            </section>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Settings */}
            <div className="bg-zinc-900 rounded-lg p-6">
              <h3 className="text-lg font-semibold mb-4 flex items-center gap-2">
                <Bell className="w-5 h-5" />
                Notification Preferences
              </h3>
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-medium">Friend Reviews</p>
                    <p className="text-xs text-gray-400">Get notified when friends review content</p>
                  </div>
                  <Switch defaultChecked />
                </div>
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-medium">New Connections</p>
                    <p className="text-xs text-gray-400">Suggestions based on shared interests</p>
                  </div>
                  <Switch defaultChecked />
                </div>
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-medium">Review Likes</p>
                    <p className="text-xs text-gray-400">When someone likes your review</p>
                  </div>
                  <Switch defaultChecked />
                </div>
              </div>
            </div>

            {/* Recommendation Settings */}
            <div className="bg-zinc-900 rounded-lg p-6">
              <h3 className="text-lg font-semibold mb-4">Recommendation Preferences</h3>
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-medium">Friend-Based Recommendations</p>
                    <p className="text-xs text-gray-400">Show content your friends loved</p>
                  </div>
                  <Switch defaultChecked />
                </div>
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-medium">Show Recommendation Reasons</p>
                    <p className="text-xs text-gray-400">Display why content is recommended</p>
                  </div>
                  <Switch defaultChecked />
                </div>
              </div>
            </div>

            {/* Friends List */}
            <div className="bg-zinc-900 rounded-lg p-6">
              <h3 className="text-lg font-semibold mb-4 flex items-center gap-2">
                <Users className="w-5 h-5" />
                Your Friends ({friends.length})
              </h3>
              <div className="space-y-3">
                {friends.slice(0, 5).map((friend) => (
                  <div key={friend.id} className="flex items-center gap-3">
                    <img
                      src={friend.avatar}
                      alt={friend.name}
                      className="w-10 h-10 rounded-full object-cover"
                    />
                    <span className="text-sm">{friend.name}</span>
                  </div>
                ))}
                {friends.length > 5 && (
                  <button className="text-sm text-blue-400 hover:underline">
                    View all {friends.length} friends
                  </button>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}