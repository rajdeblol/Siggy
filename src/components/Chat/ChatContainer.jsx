import { useState } from 'react';
import MessageList from './MessageList';
import ChatInput from './ChatInput';
import { generateDynamicResponse } from '../../utils/llm';
import './Chat.css';

export default function ChatContainer() {
    const [messages, setMessages] = useState([
        {
            id: '1',
            sender: 'siggy',
            text: "### Hey, I'm Siggy\n#### Your personal AI assistant cum rekt trader advisor. Ask me anything.",
        }
    ]);
    const [isTyping, setIsTyping] = useState(false);

    const handleSendMessage = async (text) => {
        // Add user message
        const userMessage = {
            id: Date.now().toString(),
            sender: 'user',
            text,
        };

        // Optimistic update
        setMessages((prev) => [...prev, userMessage]);
        setIsTyping(true);

        try {
            // We pass the previous history excluding the newly added user message to the generator,
            // actually, let's just pass the whole history before this msg.
            const responseText = await generateDynamicResponse(text, messages);
            const siggyMessage = {
                id: (Date.now() + 1).toString(),
                sender: 'siggy',
                text: responseText,
            };

            setMessages((prev) => [...prev, siggyMessage]);
        } catch (error) {
            console.error(error);
            setMessages((prev) => [...prev, {
                id: (Date.now() + 1).toString(),
                sender: 'siggy',
                text: "The cosmic nexus failed. Check your API keys in the `.env` file, peasant.",
            }]);
        } finally {
            setIsTyping(false);
        }
    };

    return (
        <div className="chat-container">
            <MessageList messages={messages} isTyping={isTyping} />
            <ChatInput onSendMessage={handleSendMessage} disabled={isTyping} />
        </div>
    );
}
