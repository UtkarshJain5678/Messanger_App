import { useEffect, useRef } from "react";
import { isMyMessage } from "./utils";

export default function MessageList(props) {
    const { messages, userId } = props;
    const messagesEndRef = useRef(null);
    
    // Effect to scroll to the bottom of the message list
    useEffect(() => {
        messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
    }, [messages]);

    return (
        <div className="flex-1 p-4 overflow-y-auto space-y-4">
        {messages.map((msg, index) => (
          <div
            key={msg.id}
            className={`flex ${isMyMessage(msg.userId, userId) ? 'justify-end' : 'justify-start'}`}
          >
            <div
              className={`max-w-xs md:max-w-md lg:max-w-lg p-3 rounded-xl shadow-md ${
                isMyMessage(msg.userId, userId)
                  ? 'bg-indigo-500 text-white rounded-br-none'
                  : 'bg-white dark:bg-gray-700 text-gray-800 dark:text-gray-200 rounded-bl-none'
              }`}
            >
              <div className="text-xs font-semibold text-gray-300 dark:text-gray-400 mb-1">
                {isMyMessage(msg.userId, userId) ? 'You' : `User: ${msg.userId.substring(0, 8)}...`}
              </div>
              <p className="text-sm">{msg.text}</p>
            </div>
          </div>
        ))}
        <div ref={messagesEndRef} />
      </div>
    );
}