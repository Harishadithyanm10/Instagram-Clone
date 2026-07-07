import React, { useRef, useState } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { Home, Search, Film, PlusSquare, User } from 'lucide-react';
import { createPost } from '../api/posts';

function BottomNav() {
  const navigate = useNavigate();
  const location = useLocation();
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
      alert('Failed to upload.');
    } finally {
      setUploading(false);
    }
  };

  const item = (path, Icon, onClick) => (
    <button
      onClick={onClick || (() => navigate(path))}
      className={`flex-1 flex items-center justify-center py-3 ${
        isActive(path) ? 'text-white' : 'text-ig-secondary'
      }`}
    >
      <Icon size={24} />
    </button>
  );

  return (
    <nav className="md:hidden fixed bottom-0 left-0 w-full bg-ig-bg border-t border-ig-border flex z-30">
      {item('/', Home)}
      {item('/search', Search)}
      <button
        onClick={() => fileInputRef.current?.click()}
        className="flex-1 flex items-center justify-center py-3 text-ig-secondary"
      >
        <PlusSquare size={24} className={uploading ? 'animate-pulse' : ''} />
      </button>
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
      {item('/Reels', Film)}
      {item('/profile', User)}
    </nav>
  );
}

export default BottomNav;
