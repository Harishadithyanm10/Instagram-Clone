import React, { useEffect, useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Search as SearchIcon } from 'lucide-react';
import Layout from '../Components/Layout';
import { searchAll } from '../api/search';
import { DEFAULT_AVATAR, isVideoUrl } from '../utils/helpers';

function Search() {
  const [term, setTerm] = useState('');
  const [users, setUsers] = useState([]);
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(false);
  const debounceRef = useRef(null);
  const navigate = useNavigate();

  useEffect(() => {
    if (debounceRef.current) clearTimeout(debounceRef.current);
    if (!term.trim()) {
      setUsers([]);
      setPosts([]);
      return;
    }
    setLoading(true);
    debounceRef.current = setTimeout(async () => {
      try {
        const res = await searchAll(term.trim());
        setUsers(res.data?.users || []);
        setPosts(res.data?.posts || []);
      } catch (err) {
        console.error('Search failed:', err);
        setUsers([]);
        setPosts([]);
      } finally {
        setLoading(false);
      }
    }, 350);
    return () => clearTimeout(debounceRef.current);
  }, [term]);

  return (
    <Layout maxWidth="max-w-[600px]">
      <div className="px-4 py-6">
        <div className="relative mb-6">
          <SearchIcon size={18} className="absolute left-3 top-1/2 -translate-y-1/2 text-ig-secondary" />
          <input
            autoFocus
            type="search"
            value={term}
            onChange={(e) => setTerm(e.target.value)}
            placeholder="Search users or captions..."
            className="w-full bg-ig-elevated border border-ig-border rounded-xl pl-10 pr-4 py-2.5 text-sm outline-none focus:border-ig-blue"
          />
        </div>

        {!term.trim() && (
          <p className="text-ig-secondary text-sm">Search for people or posts by caption.</p>
        )}
        {loading && <p className="text-ig-secondary text-sm">Searching...</p>}

        {term.trim() && !loading && (
          <>
            {users.length > 0 && (
              <div className="mb-8">
                <h4 className="text-xs uppercase tracking-wide text-ig-secondary mb-2">Accounts</h4>
                <div className="flex flex-col gap-1">
                  {users.map((u) => (
                    <div
                      key={u.id}
                      onClick={() => navigate(`/profilefriend/${u.id}`)}
                      className="flex items-center gap-3 px-2 py-2 rounded-lg cursor-pointer hover:bg-ig-elevated transition-colors"
                    >
                      <img src={u.profile_pic || DEFAULT_AVATAR} alt={u.user_name} className="w-11 h-11 rounded-full object-cover" />
                      <div>
                        <p className="text-sm font-semibold">{u.user_name}</p>
                        <p className="text-xs text-ig-secondary">{u.full_name}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {posts.length > 0 && (
              <div>
                <h4 className="text-xs uppercase tracking-wide text-ig-secondary mb-2">Posts</h4>
                <div className="grid grid-cols-3 gap-1">
                  {posts.map((p) => {
                    const video = isVideoUrl(p.image_url);
                    return (
                      <div
                        key={p.id}
                        onClick={() => navigate(`/profilefriend/${p.owner}`)}
                        className="aspect-square bg-ig-card overflow-hidden cursor-pointer"
                      >
                        {video ? (
                          <video src={p.image_url} className="w-full h-full object-cover" muted />
                        ) : (
                          <img src={p.image_url} alt={p.caption || 'post'} className="w-full h-full object-cover" />
                        )}
                      </div>
                    );
                  })}
                </div>
              </div>
            )}

            {users.length === 0 && posts.length === 0 && (
              <p className="text-ig-secondary text-sm">No results for "{term}"</p>
            )}
          </>
        )}
      </div>
    </Layout>
  );
}

export default Search;
