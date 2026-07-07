import React, { useEffect, useState, useCallback, useRef } from 'react';
import { Film, Plus } from 'lucide-react';
import Layout from '../Components/Layout';
import { getReels, uploadReel } from '../api/reels';

function Reels() {
  const [reels, setReels] = useState([]);
  const [loading, setLoading] = useState(true);
  const [uploading, setUploading] = useState(false);
  const fileInputRef = useRef(null);

  const loadReels = useCallback(async () => {
    try {
      const res = await getReels();
      setReels(res.data || []);
    } catch (err) {
      console.error('Failed to load reels:', err);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadReels();
  }, [loadReels]);

  const handleFileSelect = async (file) => {
    if (!file) return;
    try {
      setUploading(true);
      const formData = new FormData();
      formData.append('video', file);
      formData.append('caption', '');
      await uploadReel(formData);
      await loadReels();
    } catch (err) {
      console.error('Failed to upload reel:', err);
      alert('Failed to upload reel.');
    } finally {
      setUploading(false);
    }
  };

  return (
    <Layout maxWidth="max-w-[935px]">
      <div className="px-4 py-6">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-xl font-semibold flex items-center gap-2">
            <Film size={22} /> Reels
          </h2>
          <button
            onClick={() => fileInputRef.current?.click()}
            disabled={uploading}
            className="flex items-center gap-1.5 bg-ig-blue hover:bg-ig-bluehover rounded-lg px-4 py-2 text-sm font-semibold disabled:opacity-50"
          >
            <Plus size={16} /> {uploading ? 'Uploading...' : 'New Reel'}
          </button>
          <input
            ref={fileInputRef}
            type="file"
            accept="video/*"
            className="hidden"
            onChange={(e) => {
              handleFileSelect(e.target.files[0]);
              e.target.value = '';
            }}
          />
        </div>

        {loading ? (
          <p className="text-center text-ig-secondary py-16">Loading reels...</p>
        ) : reels.length === 0 ? (
          <p className="text-center text-ig-secondary py-16">
            No reels yet. Be the first to share one!
          </p>
        ) : (
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-2">
            {reels.map((reel) => (
              <div
                key={reel.id}
                className="relative aspect-[9/16] bg-ig-card rounded-lg overflow-hidden border border-ig-border group"
              >
                <video
                  src={reel.video_url}
                  className="w-full h-full object-cover"
                  muted
                  loop
                  playsInline
                  controls
                  onMouseEnter={(e) => e.currentTarget.play()}
                  onMouseLeave={(e) => e.currentTarget.pause()}
                />
                <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/85 to-transparent px-3 py-2 pointer-events-none">
                  <p className="text-xs font-semibold">@{reel.owner_name}</p>
                  {reel.caption && <p className="text-xs text-ig-secondary truncate">{reel.caption}</p>}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </Layout>
  );
}

export default Reels;
