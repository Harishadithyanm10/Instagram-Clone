// Small WebSocket manager for ws://{REACT_APP_WS}/ws/{user_id}
// - Connects once per user id
// - Automatically reconnects (with backoff) if the connection drops
// - Lets any number of components subscribe to incoming events by type:
//     "message" | "like" | "comment" | "follow"

let socket = null;
let currentUserId = null;
let reconnectTimer = null;
let reconnectAttempts = 0;
const listeners = new Set();

const notify = (data) => {
  listeners.forEach((cb) => {
    try {
      cb(data);
    } catch (e) {
      // swallow listener errors so one bad subscriber doesn't break others
    }
  });
};

const scheduleReconnect = () => {
  if (reconnectTimer) return;
  const delay = Math.min(1000 * 2 ** reconnectAttempts, 15000);
  reconnectTimer = setTimeout(() => {
    reconnectTimer = null;
    reconnectAttempts += 1;
    if (currentUserId) connectSocket(currentUserId);
  }, delay);
};

export const connectSocket = (userId) => {
  if (!userId) return;
  currentUserId = userId;

  if (socket && socket.readyState === WebSocket.OPEN) return;

  const wsBase = process.env.REACT_APP_WS;
  socket = new WebSocket(`${wsBase}/ws/${userId}`);

  socket.onopen = () => {
    reconnectAttempts = 0;
  };

  socket.onmessage = (event) => {
    try {
      const data = JSON.parse(event.data);
      notify(data);
    } catch (e) {
      // ignore malformed payloads
    }
  };

  socket.onclose = () => {
    scheduleReconnect();
  };

  socket.onerror = () => {
    socket.close();
  };
};

export const disconnectSocket = () => {
  currentUserId = null;
  if (reconnectTimer) {
    clearTimeout(reconnectTimer);
    reconnectTimer = null;
  }
  if (socket) {
    socket.onclose = null; // prevent auto-reconnect on manual close
    socket.close();
    socket = null;
  }
};

export const subscribeSocket = (callback) => {
  listeners.add(callback);
  return () => listeners.delete(callback);
};

export const sendSocketMessage = (payload) => {
  if (socket && socket.readyState === WebSocket.OPEN) {
    socket.send(JSON.stringify(payload));
  }
};
