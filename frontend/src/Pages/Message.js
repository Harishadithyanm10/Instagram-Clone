import React, { useEffect, useState, useCallback, useMemo, useRef } from 'react';
import { useLocation } from 'react-router-dom';
import { Send, MessageCircle } from 'lucide-react';
import Layout from '../Components/Layout';
import useAuth from '../hooks/useAuth';
import useSocket from '../hooks/useSocket';
import { getMessages, sendMessage } from '../api/messages';
import { DEFAULT_AVATAR } from '../utils/helpers';

function Message() {
  const { user } = useAuth();
  const location = useLocation();
  const [selectedUser, setSelectedUser] = useState(null);
  const [messages, setMessages] = useState([]);
  const [text, setText] = useState('');
  const [loadingMessages, setLoadingMessages] = useState(false);
  const [sending, setSending] = useState(false);
  const [search, setSearch] = useState('');
  const scrollRef = useRef(null);

  // Build the conversation list from who you follow / who follows you.
  const contacts = useMemo(() => {
    const map = new Map();
    (user?.following || []).forEach((u) => map.set(u.id, u));
    (user?.followers || []).forEach((u) => map.set(u.id, u));
    return Array.from(map.values()).filter((u) =>
      u.user_name?.toLowerCase().includes(search.toLowerCase())
    );
  }, [user, search]);

  const loadConversation = useCallback(async (otherUser) => {
    setSelectedUser(otherUser);
    setLoadingMessages(true);
    try {
      const res = await getMessages(otherUser.id);
      setMessages(res.data || []);
    } catch (err) {
      console.error('Failed to load conversation:', err);
      setMessages([]);
    } finally {
      setLoadingMessages(false);
    }
  }, []);

  // Auto-select a user if we arrived here via "Message" on their profile.
  useEffect(() => {
    const targetId = location.state?.userId;
    if (targetId && user) {
      const map = new Map();
      (user.following || []).forEach((u) => map.set(u.id, u));
      (user.followers || []).forEach((u) => map.set(u.id, u));
      const target = map.get(targetId) || { id: targetId, user_name: 'User', profile_pic: null };
      loadConversation(target);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [location.state, user]);

  // Live incoming messages over the websocket.
  useSocket((data) => {
    if (data?.type !== 'message') return;
    if (selectedUser && data.from_user_id === selectedUser.id) {
      setMessages((prev) => [
        ...prev,
        {
          id: `live-${Date.now()}`,
          sender_id: data.from_user_id,
          receiver_id: user?.id,
          content: data.message,
          timestamp: new Date().toISOString(),
        },
      ]);
    }
  });

  useEffect(() => {
    scrollRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  const handleSend = async () => {
    const content = text.trim();
    if (!content || !selectedUser || sending) return;
    setSending(true);
    setText('');
    // optimistic
    const tempId = `temp-${Date.now()}`;
    setMessages((prev) => [
      ...prev,
      {
        id: tempId,
        sender_id: user.id,
        receiver_id: selectedUser.id,
        content,
        timestamp: new Date().toISOString(),
      },
    ]);
    try {
      const res = await sendMessage(selectedUser.id, content);
      setMessages((prev) => prev.map((m) => (m.id === tempId ? res.data : m)));
    } catch (err) {
      console.error('Failed to send message:', err);
      setMessages((prev) => prev.filter((m) => m.id !== tempId));
      alert('Failed to send message.');
    } finally {
      setSending(false);
    }
  };

  return (
    <Layout maxWidth="max-w-[935px]">
      <div className="flex h-screen md:h-screen">
        {/* contact list */}
        <div className={`w-full md:w-[350px] border-r border-ig-border flex flex-col ${selectedUser ? 'hidden md:flex' : 'flex'}`}>
          <div className="p-4 border-b border-ig-border">
            <h2 className="font-semibold text-lg mb-3">{user?.user_name}</h2>
            <input
              type="text"
              placeholder="Search"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full bg-ig-elevated border border-ig-border rounded-lg px-3 py-2 text-sm outline-none focus:border-ig-blue"
            />
          </div>
          <div className="flex-1 overflow-y-auto">
            {contacts.length === 0 ? (
              <p className="text-ig-secondary text-sm text-center py-8 px-4">
                Follow people to start messaging them.
              </p>
            ) : (
              contacts.map((c) => (
                <div
                  key={c.id}
                  onClick={() => loadConversation(c)}
                  className={`flex items-center gap-3 px-4 py-3 cursor-pointer hover:bg-ig-elevated transition-colors ${
                    selectedUser?.id === c.id ? 'bg-ig-elevated' : ''
                  }`}
                >
                  <img
                    src={c.profile_pic || DEFAULT_AVATAR}
                    alt={c.user_name}
                    className="w-12 h-12 rounded-full object-cover"
                  />
                  <div>
                    <p className="text-sm font-medium">{c.user_name}</p>
                    <p className="text-xs text-ig-secondary">{c.full_name}</p>
                  </div>
                </div>
              ))
            )}
          </div>
        </div>

        {/* conversation */}
        <div className={`flex-1 flex-col ${selectedUser ? 'flex' : 'hidden md:flex'}`}>
          {!selectedUser ? (
            <div className="flex-1 flex flex-col items-center justify-center text-ig-secondary gap-3">
              <MessageCircle size={64} strokeWidth={1} />
              <p className="text-lg">Your messages</p>
              <p className="text-sm">Select a conversation to start chatting.</p>
            </div>
          ) : (
            <>
              <div className="flex items-center gap-3 px-4 py-3 border-b border-ig-border">
                <button className="md:hidden text-sm" onClick={() => setSelectedUser(null)}>
                  ←
                </button>
                <img
                  src={selectedUser.profile_pic || DEFAULT_AVATAR}
                  alt={selectedUser.user_name}
                  className="w-9 h-9 rounded-full object-cover"
                />
                <span className="font-semibold text-sm">{selectedUser.user_name}</span>
              </div>

              <div className="flex-1 overflow-y-auto px-4 py-4 flex flex-col gap-2">
                {loadingMessages ? (
                  <p className="text-center text-ig-secondary text-sm">Loading...</p>
                ) : messages.length === 0 ? (
                  <p className="text-center text-ig-secondary text-sm">
                    Say hi to {selectedUser.user_name} 👋
                  </p>
                ) : (
                  messages.map((m) => (
                    <div
                      key={m.id}
                      className={`max-w-[70%] px-4 py-2 rounded-2xl text-sm ${
                        m.sender_id === user?.id
                          ? 'bg-ig-blue self-end text-white'
                          : 'bg-ig-elevated self-start'
                      }`}
                    >
                      {m.content}
                    </div>
                  ))
                )}
                <div ref={scrollRef} />
              </div>

              <div className="flex items-center gap-2 px-4 py-3 border-t border-ig-border">
                <input
                  type="text"
                  value={text}
                  onChange={(e) => setText(e.target.value)}
                  onKeyDown={(e) => e.key === 'Enter' && handleSend()}
                  placeholder="Message..."
                  className="flex-1 bg-ig-elevated border border-ig-border rounded-full px-4 py-2.5 text-sm outline-none focus:border-ig-blue"
                />
                <button
                  onClick={handleSend}
                  disabled={!text.trim() || sending}
                  className="text-ig-blue disabled:opacity-40"
                >
                  <Send size={22} />
                </button>
              </div>
            </>
          )}
        </div>
      </div>
    </Layout>
  );
}

export default Message;
