import { useState, useEffect } from 'react';
import { collection, query, orderBy, onSnapshot } from 'firebase/firestore';
import { auth, db } from './firebaseConfig';
import { onAuthStateChanged } from 'firebase/auth';
import Header from './Header';
import MessageList from './MessageList';
import MessageSendField from './MessageSendField';
import Auth from './Auth';

// Main App component
export default function App() {
  const [messages, setMessages] = useState([]);
  const [user, setUser] = useState(null);
  const [isAuthReady, setIsAuthReady] = useState(false);

  // Effect for authentication
  useEffect(() => {
    // Listen for auth state changes
    const unsubscribeAuth = onAuthStateChanged(auth, (authUser) => {
      console.log("authhh", authUser);
      setUser(authUser);
      setIsAuthReady(true);
    });

    return () => unsubscribeAuth();
  }, []);

  // Effect for fetching messages (only runs if a user is logged in)
  useEffect(() => {
    if (user) {
      const messagesCollection = collection(db, 'messages');
      const q = query(messagesCollection, orderBy('createdAt', 'asc'));

      const unsubscribe = onSnapshot(q, (snapshot) => {
        const newMessages = snapshot.docs.map(doc => ({
          id: doc.id,
          ...doc.data()
        }));
        setMessages(newMessages);
      }, (error) => {
        console.error("Error fetching messages: ", error);
      });

      return () => unsubscribe();
    }
  }, [user]);

  // If authentication is not ready, show a loading message
  if (!isAuthReady) {
    return <div>Loading...</div>;
  }

  if (!user) {
    return (
      <div className="flex flex-col h-screen bg-gray-100 dark:bg-gray-900 text-gray-900 dark:text-gray-100 items-center justify-center">
        <Auth />
      </div>
    );
  }

  // If a user is logged in, show the chat app
  return (
    <div className="flex flex-col h-screen bg-gray-100 dark:bg-gray-900 text-gray-900 dark:text-gray-100">
      <Header userId={user.uid} />
      <MessageList messages={messages} user={user} />
      <MessageSendField collection={collection} user={user} db={db} />
    </div>
  );
}