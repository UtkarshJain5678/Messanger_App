import { addDoc, serverTimestamp } from "firebase/firestore";
import { useState } from "react";

export default function MessageSendField(props) {
    const { db, userId, collection } = props;
    const [newMessage, setNewMessage] = useState('');

    // Handle form submission
    const handleSendMessage = async (e) => {
        e.preventDefault();
        if (newMessage.trim() === '') return;

        try {
            // Add a new message to the 'messages' collection
            await addDoc(collection(db, 'messages'), {
                text: newMessage,
                createdAt: serverTimestamp(),
                userId: userId,
            });
            setNewMessage('');
        } catch (e) {
            console.error("Error adding document: ", e);
        }
    };
    return (
        <form onSubmit={handleSendMessage} className="p-4 bg-white dark:bg-gray-800 shadow-inner flex items-center space-x-2 sticky bottom-0">
            <input
                type="text"
                value={newMessage}
                onChange={(e) => setNewMessage(e.target.value)}
                placeholder="Type your message..."
                className="flex-1 p-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500 dark:bg-gray-700 dark:border-gray-600 dark:text-white"
            />
            <button
                type="submit"
                className="bg-indigo-500 text-white px-4 py-2 rounded-lg hover:bg-indigo-600 focus:outline-none focus:ring-2 focus:ring-indigo-500"
            >
                Send
            </button>
        </form>
    );
}