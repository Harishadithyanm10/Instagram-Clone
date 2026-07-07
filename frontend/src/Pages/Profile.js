import React, { useEffect, useState, useCallback } from 'react';
import { useNavigate } from 'react-router-dom';
import { Grid, Settings, X } from 'lucide-react';
import Layout from '../Components/Layout';
import useAuth from '../hooks/useAuth';
import { createPost, getUserPosts } from '../api/posts';
import { updateProfile } from '../api/users';
import { DEFAULT_AVATAR, isVideoUrl } from '../utils/helpers';

function Profile() {
  const [posts, setPosts] = useState([]);
  const [loadingPosts, setLoadingPosts] = useState(true);
  const [showEdit, setShowEdit] = useState(false);
  const [editName, setEditName] = useState('');
  const [editAvatarFile, setEditAvatarFile] = useState(null);
  const [editAvatarPreview, setEditAvatarPreview] = useState(null);
  const [saving, setSaving] = useState(false);
  const navigate = useNavigate();
  const { user, loading, refreshUser } = useAuth();

  const loadPosts = useCallback(async () => {
    if (!user?.id) return;
    try {
      const res = await getUserPosts(user.id);
      setPosts(res.data || []);
    } catch (err) {
      console.error(err);
    } finally {
      setLoadingPosts(false);
    }
  }, [user]);

  useEffect(() => {
    loadPosts();
  }, [loadPosts]);

  const handleFileSelect = async (file) => {
    if (!file) return;
    try {
      const formData = new FormData();
      formData.append('image', file);
      formData.append('caption', '');
      const response = await createPost(formData);
      setPosts((prev) => [response.data, ...prev]);
    } catch (err) {
      console.error(err);
      alert('Failed to upload.');
    }
  };

  const openEdit = () => {
    setEditName(user?.full_name || '');
    setEditAvatarFile(null);
    setEditAvatarPreview(null);
    setShowEdit(true);
  };

  const handleAvatarChange = (file) => {
    if (!file) return;
    setEditAvatarFile(file);
    setEditAvatarPreview(URL.createObjectURL(file));
  };

  const saveProfile = async () => {
    try {
      setSaving(true);
      const formData = new FormData();
      if (editName.trim()) formData.append('full_name', editName.trim());
      if (editAvatarFile) formData.append('image', editAvatarFile);
      await updateProfile(formData);
      await refreshUser();
      setShowEdit(false);
    } catch (err) {
      console.error('Failed to update profile:', err);
      alert('Failed to update profile.');
    } finally {
      setSaving(false);
    }
  };

  if (loading || loadingPosts) {
    return (
      <Layout maxWidth="max-w-[935px]">
        <p className="text-center text-ig-secondary py-16">Loading...</p>
      </Layout>
    );
  }
  if (!user) {
    navigate('/login');
    return null;
  }

  const followerCount = user.followers?.length ?? user.followers ?? 0;
  const followingCount = user.following?.length ?? user.following ?? 0;

  return (
    <Layout maxWidth="max-w-[935px]">
      <div className="px-4 sm:px-8 py-8">
        {/* header */}
        <div className="flex flex-col sm:flex-row items-center sm:items-start gap-8">
          <img
            src={user.profile_pic || user.profile || DEFAULT_AVATAR}
            alt="profile"
            className="w-24 h-24 sm:w-36 sm:h-36 rounded-full object-cover border border-ig-border"
          />
          <div className="flex-1 w-full">
            <div className="flex flex-col sm:flex-row items-center gap-4 mb-4">
              <h2 className="text-xl">{user.user_name}</h2>
              <div className="flex gap-2">
                <button
                  onClick={openEdit}
                  className="bg-ig-elevated border border-ig-border rounded-lg px-4 py-1.5 text-sm font-semibold hover:bg-[#222] transition-colors"
                >
                  Edit profile
                </button>
                <button className="bg-ig-elevated border border-ig-border rounded-lg px-2 py-1.5 hover:bg-[#222] transition-colors">
                  <Settings size={18} />
                </button>
              </div>
            </div>

            <div className="flex justify-center sm:justify-start gap-8 mb-4 text-sm">
              <span><b>{posts.length}</b> posts</span>
              <span><b>{followerCount}</b> followers</span>
              <span><b>{followingCount}</b> following</span>
            </div>

            <div className="text-center sm:text-left">
              <p className="font-semibold text-sm">{user.full_name}</p>
            </div>
          </div>
        </div>

        {/* grid tabs */}
        <div className="flex justify-center gap-16 border-t border-ig-border mt-8 pt-3 text-xs tracking-wide uppercase text-ig-secondary">
          <div className="flex items-center gap-1.5 border-t-2 border-white text-white pt-3 -mt-3.5">
            <Grid size={14} /> Posts
          </div>
        </div>

        {posts.length === 0 ? (
          <div className="text-center py-16">
            <p className="text-lg font-semibold mb-2">Share your photos</p>
            <p className="text-ig-secondary mb-4">
              When you share photos, they'll appear on your profile.
            </p>
            <label
              htmlFor="postuser"
              className="text-ig-blue font-semibold cursor-pointer"
            >
              Share your first photo
            </label>
            <input
              id="postuser"
              type="file"
              accept="image/*,video/*"
              className="hidden"
              onChange={(e) => handleFileSelect(e.target.files[0])}
            />
          </div>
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

      {showEdit && (
        <div
          className="fixed inset-0 bg-black/75 flex items-center justify-center z-50 animate-fadeIn"
          onClick={() => setShowEdit(false)}
        >
          <div
            className="bg-ig-card border border-ig-border rounded-2xl p-6 w-[90%] max-w-md animate-popIn"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between mb-5">
              <h3 className="text-lg font-semibold">Edit profile</h3>
              <button onClick={() => setShowEdit(false)}>
                <X size={20} />
              </button>
            </div>

            <div className="flex items-center gap-4 mb-5">
              <img
                src={editAvatarPreview || user.profile_pic || user.profile || DEFAULT_AVATAR}
                alt="preview"
                className="w-16 h-16 rounded-full object-cover border border-ig-border"
              />
              <label
                htmlFor="editAvatarInput"
                className="bg-ig-elevated border border-ig-border rounded-lg px-4 py-2 text-sm font-semibold cursor-pointer hover:bg-[#222]"
              >
                Change photo
              </label>
              <input
                id="editAvatarInput"
                type="file"
                accept="image/*"
                className="hidden"
                onChange={(e) => handleAvatarChange(e.target.files[0])}
              />
            </div>

            <label className="text-xs uppercase tracking-wide text-ig-secondary block mb-1.5">
              Full name
            </label>
            <input
              type="text"
              value={editName}
              onChange={(e) => setEditName(e.target.value)}
              placeholder="Your name"
              className="w-full bg-ig-elevated border border-ig-border rounded-lg px-3 py-2.5 mb-5 outline-none focus:border-ig-blue text-sm"
            />

            <div className="flex justify-end gap-2">
              <button
                onClick={() => setShowEdit(false)}
                disabled={saving}
                className="bg-ig-elevated border border-ig-border rounded-lg px-4 py-2 text-sm font-semibold hover:bg-[#222]"
              >
                Cancel
              </button>
              <button
                onClick={saveProfile}
                disabled={saving}
                className="bg-ig-blue rounded-lg px-4 py-2 text-sm font-semibold hover:bg-ig-bluehover disabled:opacity-50"
              >
                {saving ? 'Saving...' : 'Save'}
              </button>
            </div>
          </div>
        </div>
      )}
    </Layout>
  );
}

export default Profile;
