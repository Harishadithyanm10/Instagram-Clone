import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Heart, MessageCircle, Send, Bookmark } from 'lucide-react';
import { toggleLike } from '../api/likes';
import { createComment, getComments } from '../api/comments';
import { isVideoUrl, timeAgo, DEFAULT_AVATAR } from '../utils/helpers';

function PostCard({ post }) {
  const navigate = useNavigate();
  const [isLiked, setIsLiked] = useState(!!post.is_liked);
  const [likeCount, setLikeCount] = useState(post.likes || 0);
  const [liking, setLiking] = useState(false);
  const [showComments, setShowComments] = useState(false);
  const [comments, setComments] = useState([]);
  const [loadingComments, setLoadingComments] = useState(false);
  const [commentText, setCommentText] = useState('');
  const [posting, setPosting] = useState(false);

  const handleLike = async () => {
    if (liking) return;
    setLiking(true);
    // Optimistic update
    const nextLiked = !isLiked;
    setIsLiked(nextLiked);
    setLikeCount((c) => (nextLiked ? c + 1 : Math.max(0, c - 1)));
    try {
      await toggleLike(post.id);
    } catch (err) {
      console.error('Failed to toggle like:', err);
      // Revert on failure
      setIsLiked(!nextLiked);
      setLikeCount((c) => (nextLiked ? Math.max(0, c - 1) : c + 1));
    } finally {
      setLiking(false);
    }
  };

  const openComments = async () => {
    setShowComments((v) => !v);
    if (!showComments && comments.length === 0) {
      setLoadingComments(true);
      try {
        const res = await getComments(post.id);
        setComments(res.data || []);
      } catch (err) {
        console.error('Failed to load comments:', err);
      } finally {
        setLoadingComments(false);
      }
    }
  };

  const submitComment = async () => {
    const text = commentText.trim();
    if (!text || posting) return;
    setPosting(true);
    try {
      const res = await createComment(post.id, text);
      setComments((prev) => [...prev, res.data]);
      setCommentText('');
    } catch (err) {
      console.error('Failed to post comment:', err);
      alert('Failed to post comment.');
    } finally {
      setPosting(false);
    }
  };

  const video = isVideoUrl(post.image_url);

  return (
    <article className="bg-ig-bg border-b border-ig-border sm:border sm:border-ig-border sm:rounded-xl sm:my-6 overflow-hidden">
      {/* header */}
      <div className="flex items-center gap-3 px-4 py-3">
        <img
          src={post.owner_avatar || DEFAULT_AVATAR}
          alt={post.owner_name}
          onClick={() => navigate(`/profilefriend/${post.owner}`)}
          className="w-8 h-8 rounded-full object-cover border border-ig-border cursor-pointer"
        />
        <span
          className="font-semibold text-sm cursor-pointer"
          onClick={() => navigate(`/profilefriend/${post.owner}`)}
        >
          {post.owner_name}
        </span>
        <span className="text-ig-secondary text-xs">· {timeAgo(post.created_at)}</span>
      </div>

      {/* media */}
      <div className="bg-black flex items-center justify-center">
        {video ? (
          <video src={post.image_url} className="w-full max-h-[600px]" controls />
        ) : (
          <img src={post.image_url} alt={post.caption || 'post'} className="w-full max-h-[600px] object-cover" />
        )}
      </div>

      {/* actions */}
      <div className="flex items-center justify-between px-4 pt-3">
        <div className="flex items-center gap-4">
          <button onClick={handleLike} className="active:scale-90 transition-transform">
            <Heart
              size={26}
              className={isLiked ? 'fill-ig-danger text-ig-danger' : 'text-ig-text'}
            />
          </button>
          <button onClick={openComments} className="active:scale-90 transition-transform">
            <MessageCircle size={26} />
          </button>
          <button className="active:scale-90 transition-transform">
            <Send size={24} />
          </button>
        </div>
        <button className="active:scale-90 transition-transform">
          <Bookmark size={24} />
        </button>
      </div>

      <div className="px-4 pt-2">
        <p className="font-semibold text-sm">{likeCount} likes</p>
        {post.caption && (
          <p className="text-sm mt-1">
            <span className="font-semibold mr-2">{post.owner_name}</span>
            {post.caption}
          </p>
        )}
        {!showComments && (
          <button
            onClick={openComments}
            className="text-ig-secondary text-sm mt-1"
          >
            View comments
          </button>
        )}
      </div>

      {showComments && (
        <div className="px-4 pt-2 pb-3 border-t border-ig-border mt-2">
          {loadingComments ? (
            <p className="text-ig-secondary text-sm py-2">Loading comments...</p>
          ) : comments.length === 0 ? (
            <p className="text-ig-secondary text-sm py-2">No comments yet.</p>
          ) : (
            <div className="max-h-56 overflow-y-auto flex flex-col gap-2 py-2">
              {comments.map((c) => (
                <p key={c.id} className="text-sm">
                  <span className="font-semibold mr-2">{c.owner_name || c.user_name}</span>
                  {c.content}
                </p>
              ))}
            </div>
          )}
          <div className="flex items-center gap-2 mt-2">
            <input
              type="text"
              value={commentText}
              onChange={(e) => setCommentText(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && submitComment()}
              placeholder="Add a comment..."
              className="flex-1 bg-ig-elevated border border-ig-border rounded-full px-4 py-2 text-sm outline-none focus:border-ig-blue"
            />
            <button
              onClick={submitComment}
              disabled={posting || !commentText.trim()}
              className="text-ig-blue font-semibold text-sm disabled:opacity-40"
            >
              Post
            </button>
          </div>
        </div>
      )}
    </article>
  );
}

export default PostCard;
