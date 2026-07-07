import React, { useEffect, useState, useCallback } from 'react';
import { useNavigate } from 'react-router-dom';
import { Heart, MessageCircle } from 'lucide-react';
import Layout from '../Components/Layout';
import PostCard from '../Components/PostCard';
import useAuth from '../hooks/useAuth';
import { getFeed } from '../api/posts';
import { DEFAULT_AVATAR } from '../utils/helpers';

function Home() {
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);
  const { user } = useAuth();
  const navigate = useNavigate();

  const loadFeed = useCallback(async () => {
    try {
      const res = await getFeed();
      setPosts(res.data || []);
    } catch (err) {
      console.error('Failed to load feed:', err);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadFeed();
  }, [loadFeed]);

  return (
    <Layout>
      {/* mobile top bar */}
      <div className="md:hidden flex items-center justify-between px-4 py-3 border-b border-ig-border sticky top-0 bg-ig-bg z-10">
        <span className="text-xl italic font-bold bg-ig-gradient bg-clip-text text-transparent">
          Instagram
        </span>
        <div className="flex items-center gap-4">
          <Heart size={24} />
          <MessageCircle size={24} onClick={() => navigate('/Message')} />
        </div>
      </div>

      {/* story rail */}
      <div className="flex gap-4 overflow-x-auto px-4 py-4 border-b border-ig-border no-scrollbar">
        <div className="flex flex-col items-center gap-1 shrink-0">
          <div className="w-16 h-16 rounded-full p-[2px] border-2 border-dashed border-ig-border flex items-center justify-center">
            <img
              src={user?.profile_pic || user?.profile || DEFAULT_AVATAR}
              alt="you"
              className="w-full h-full rounded-full object-cover"
            />
          </div>
          <span className="text-xs text-ig-secondary">Your story</span>
        </div>
        {(user?.following || []).slice(0, 12).map((f) => (
          <div
            key={f.id}
            className="flex flex-col items-center gap-1 shrink-0 cursor-pointer"
            onClick={() => navigate(`/profilefriend/${f.id}`)}
          >
            <div className="w-16 h-16 rounded-full p-[2px] bg-ig-gradient">
              <img
                src={f.profile_pic || DEFAULT_AVATAR}
                alt={f.user_name}
                className="w-full h-full rounded-full object-cover border-2 border-ig-bg"
              />
            </div>
            <span className="text-xs text-ig-secondary max-w-[64px] truncate">
              {f.user_name}
            </span>
          </div>
        ))}
      </div>

      {/* feed */}
      <div className="px-0 sm:px-4">
        {loading ? (
          <p className="text-center text-ig-secondary py-16">Loading feed...</p>
        ) : posts.length === 0 ? (
          <div className="text-center text-ig-secondary py-24 px-6">
            <p className="text-lg font-semibold mb-2">No posts yet</p>
            <p>Follow people to see their posts here, or share your first photo.</p>
          </div>
        ) : (
          posts.map((post) => <PostCard key={post.id} post={post} />)
        )}
      </div>
    </Layout>
  );
}

export default Home;
