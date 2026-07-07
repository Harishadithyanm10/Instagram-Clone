import { useEffect } from 'react';
import { subscribeSocket } from '../utils/socket';

// Subscribe a callback to incoming websocket events for the lifetime
// of the component. Usage:
//   useSocket((data) => { if (data.type === 'message') { ... } });
export default function useSocket(callback) {
  useEffect(() => {
    const unsubscribe = subscribeSocket(callback);
    return unsubscribe;
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);
}
