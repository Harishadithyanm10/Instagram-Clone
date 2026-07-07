import React, { useEffect, useState, useCallback } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { Grid } from 'lucide-react';
import Layout from '../Components/Layout';
import useAuth from '../hooks/useAuth';
import { getUserProfile } from '../api/users';
import { toggleFollow } from '../api/follow';
import { DEFAULT_AVATAR, isVideoUrl } from '../utils/helpers';

function ProfileFriend() {
  const { userId } = useParams();
  const navigate = useNavigate();
  const { user: me } = useAuth();
  const [profile, setProfile] = useState(null);
  const [loading, setLoading] = useState(true);
  const [isFollowing, setIsFollowing] = useState(false);
  const [followBusy, setFollowBusy] = useState(false);

  const load = useCallback(async () => {
    setLoading(true);
    try {
      const res = await getUserProfile(userId);
      setProfile(res.data);
      setIsFollowing(!!res.data.is_following);
    } catch (err) {
      console.error('Failed to load profile:', err);
    } finally {
      setLoading(false);
    }
  }, [userId]);

  useEffect(() => {
    load();
  }, [load]);

  useEffect(() => {
    // if you navigate from one friend's profile to another, refresh
  }, [userId]);

  const handleFollow = async () => {
    if (followBusy) return;
    setFollowBusy(true);
    const next = !isFollowing;
    setIsFollowing(next);
    setProfile((p) =>
      p
        ? {
            ...p,
            followers: next
              ? [...(p.followers || []), { id: me?.id, user_name: me?.user_name, profile_pic: me?.profile_pic }]
              : (p.followers || []).filter((f) => f.id !== me?.id),
          }
        : p
    );
    try {
      await toggleFollow(userId);
    } catch (err) {
      console.error('Failed to toggle follow:', err);
      setIsFollowing(!next);
      load();
    } finally {
      setFollowBusy(false);
    }
  };

  if (loading) {
    return (
      <Layout maxWidth="max-w-[935px]">
        <p className="text-center text-ig-secondary py-16">Loading...</p>
      </Layout>
    );
  }
  if (!profile) {
    return (
      <Layout maxWidth="max-w-[935px]">
        <p className="text-center text-ig-secondary py-16">User not found.</p>
      </Layout>
    );
  }

  const isMe = me?.id === profile.id;
  const posts = profile.posts || [];

  return (
    <Layout maxWidth="max-w-[935px]">
      <div className="px-4 sm:px-8 py-8">
        <div className="flex flex-col sm:flex-row items-center sm:items-start gap-8">
          <img
            src={profile.profile_pic || DEFAULT_AVATAR}
            alt="profile"
            className="w-24 h-24 sm:w-36 sm:h-36 rounded-full object-cover border border-ig-border"
          />
          <div className="flex-1 w-full">
            <div className="flex flex-col sm:flex-row items-center gap-4 mb-4">
              <h2 className="text-xl">{profile.user_name}</h2>
              {!isMe && (
                <div className="flex gap-2">
                  <button
                    onClick={handleFollow}
                    className={`rounded-lg px-5 py-1.5 text-sm font-semibold transition-colors ${
                      isFollowing
                        ? 'bg-ig-elevated border border-ig-border hover:bg-[#222]'
                        : 'bg-ig-blue hover:bg-ig-bluehover'
                    }`}
                  >
                    {isFollowing ? 'Following' : 'Follow'}
                  </button>
                  <button
                    onClick={() => navigate('/Message', { state: { userId: profile.id } })}
                    className="bg-ig-elevated border border-ig-border rounded-lg px-5 py-1.5 text-sm font-semibold hover:bg-[#222]"
                  >
                    Message
                  </button>
                </div>
              )}
            </div>

            <div className="flex justify-center sm:justify-start gap-8 mb-4 text-sm">
              <span><b>{posts.length}</b> posts</span>
              <span><b>{profile.followers?.length ?? 0}</b> followers</span>
              <span><b>{profile.following?.length ?? 0}</b> following</span>
            </div>

            <div className="text-center sm:text-left">
              <p className="font-semibold text-sm">{profile.full_name}</p>
            </div>
          </div>
        </div>

        <div className="flex justify-center gap-16 border-t border-ig-border mt-8 pt-3 text-xs tracking-wide uppercase text-ig-secondary">
          <div className="flex items-center gap-1.5 border-t-2 border-white text-white pt-3 -mt-3.5">
            <Grid size={14} /> Posts
          </div>
        </div>

        {posts.length === 0 ? (
          <p className="text-center text-ig-secondary py-16">No posts yet.</p>
        ) : (
          <div className="grid grid-cols-3 gap-1 mt-2">
            {posts.map((post) => {
              const video = isVideoUrl(post.image_url);
              return (
                <div key={post.id} className="aspect-square bg-ig-card overflow-hidden">
                  {video ? (
                    <video src={post.image_url} className="w-full h-full object-cover" muted loop />
                  ) : (
                    <img src={post.image_url} alt="post" className="w-full h-full object-cover hover:opacity-90 transition-opacity" />
                  )}
                </div>
              );
            })}
          </div>
        )}
      </div>
    </Layout>
  );
}

export default ProfileFriend;
