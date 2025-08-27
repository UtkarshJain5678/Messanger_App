import { useState, useEffect } from 'react';
import { collection, query, orderBy, onSnapshot } from 'firebase/firestore';
import { auth, db } from './firebaseConfig';
import { getUserId } from './utils';
import Header from './Header';
import MessageList from './MessageList';
import MessageSendField from './MessageSendField';

// Main App component
export default function App() {
  const [messages, setMessages] = useState([]);
  const [userId, setUserId] = useState('');
  const [isAuthReady, setIsAuthReady] = useState(false);

  // Effect for authentication and initial data fetching
  useEffect(() => {
    // Authenticate the user
    getUserId(auth).then(() => {
      setIsAuthReady(true);
    });

    // Listen for auth state changes to get the user's UID
    const unsubscribeAuth = auth.onAuthStateChanged(user => {
      if (user) {
        setUserId(user.uid);
      } else {
        // Fallback for a new user if anonymous sign-in fails
        setUserId(crypto.randomUUID());
      }
    });

    return () => unsubscribeAuth();
  }, []);

  // Effect for fetching messages
  useEffect(() => {
    if (isAuthReady) {
      // We are now pointing to a simple 'messages' collection
      const messagesCollection = collection(db, 'messages');
      const q = query(messagesCollection, orderBy('createdAt', 'asc'));

      // Listen for real-time updates
      const unsubscribe = onSnapshot(q, (snapshot) => {
        const newMessages = snapshot.docs.map(doc => ({
          id: doc.id,
          ...doc.data()
        }));
        setMessages(newMessages);
      }, (error) => {
        console.error("Error fetching messages: ", error);
      });

      // Clean up the listener on component unmount
      return () => unsubscribe();
    }
  }, [isAuthReady]);

  return (
    <div className="flex flex-col h-screen bg-gray-100 dark:bg-gray-900 text-gray-900 dark:text-gray-100">
      {/* Header */}
      <Header userId={userId} />

      {/* Message List */}
      <MessageList messages={messages} userId={userId} />

      {/* Send field */}
      <MessageSendField collection={collection} userId={userId} db={db} />
    </div>
  );
}
