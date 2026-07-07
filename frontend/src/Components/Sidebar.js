import React, { useRef, useState } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import {
  Home,
  Search,
  Film,
  MessageCircle,
  PlusSquare,
  Camera,
  LogOut,
} from 'lucide-react';
import useAuth from '../hooks/useAuth';
import { createPost } from '../api/posts';
import { DEFAULT_AVATAR } from '../utils/helpers';

function Sidebar() {
  const navigate = useNavigate();
  const location = useLocation();
  const { user, logout } = useAuth();
  const fileInputRef = useRef(null);
  const [uploading, setUploading] = useState(false);

  const isActive = (path) => location.pathname === path;

  const handleFileSelect = async (file) => {
    if (!file) return;
    try {
      setUploading(true);
      const formData = new FormData();
      formData.append('image', file);
      formData.append('caption', '');
      await createPost(formData);
      navigate('/', { replace: true });
      window.location.reload();
    } catch (err) {
      console.error(err);
      alert('Failed to upload post.');
    } finally {
      setUploading(false);
    }
  };

  const navItem = (path, Icon, label, onClick) => (
    <li
      onClick={onClick || (() => navigate(path))}
      className={`flex items-center gap-4 px-3 py-3 rounded-xl cursor-pointer transition-colors hover:bg-ig-elevated ${
        isActive(path) ? 'bg-ig-elevated font-semibold' : ''
      }`}
    >
      <Icon size={24} strokeWidth={isActive(path) ? 2.5 : 2} />
      <span className="hidden xl:inline text-[15px]">{label}</span>
    </li>
  );

  return (
    <nav className="hidden md:flex flex-col fixed left-0 top-0 h-screen w-[72px] xl:w-[245px] border-r border-ig-border bg-ig-bg px-2 xl:px-4 py-6 z-20">
      <div
        className="mb-8 px-3 flex items-center gap-2 cursor-pointer"
        onClick={() => navigate('/')}
      >
        <Camera className="xl:hidden" size={28} />
        <span className="hidden xl:block text-2xl italic font-bold bg-ig-gradient bg-clip-text text-transparent">
          Instagram
        </span>
      </div>

      <ul className="flex flex-col gap-1 flex-1">
        {navItem('/', Home, 'Home')}
        {navItem('/search', Search, 'Search')}
        {navItem('/Reels', Film, 'Reels')}
        {navItem('/Message', MessageCircle, 'Messages')}
        <li
          onClick={() => fileInputRef.current?.click()}
          className="flex items-center gap-4 px-3 py-3 rounded-xl cursor-pointer transition-colors hover:bg-ig-elevated"
        >
          <PlusSquare size={24} />
          <span className="hidden xl:inline text-[15px]">
            {uploading ? 'Uploading...' : 'Create'}
          </span>
        </li>
        <input
          ref={fileInputRef}
          type="file"
          accept="image/*,video/*"
          className="hidden"
          onChange={(e) => {
            handleFileSelect(e.target.files[0]);
            e.target.value = '';
          }}
        />
        <li
          onClick={() => navigate('/profile')}
          className={`flex items-center gap-4 px-3 py-3 rounded-xl cursor-pointer transition-colors hover:bg-ig-elevated ${
            isActive('/profile') ? 'bg-ig-elevated font-semibold' : ''
          }`}
        >
          <img
            src={user?.profile_pic || user?.profile || DEFAULT_AVATAR}
            alt="profile"
            className="w-6 h-6 rounded-full object-cover border border-ig-border"
          />
          <span className="hidden xl:inline text-[15px]">Profile</span>
        </li>
      </ul>

      <div
        onClick={() => {
          logout();
          navigate('/login');
        }}
        className="flex items-center gap-4 px-3 py-3 rounded-xl cursor-pointer transition-colors hover:bg-ig-elevated text-ig-secondary"
      >
        <LogOut size={22} />
        <span className="hidden xl:inline text-[15px]">Logout</span>
      </div>
    </nav>
  );
}

export default Sidebar;
