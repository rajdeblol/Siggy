import { useState } from 'react';
import { ArrowUp } from 'lucide-react';

export default function ChatInput({ onSendMessage, disabled }) {
    const [input, setInput] = useState('');

    const handleSubmit = (e) => {
        e.preventDefault();
        if (input.trim() && !disabled) {
            onSendMessage(input);
            setInput('');
        }
    };

    const handleKeyDown = (e) => {
        if (e.key === 'Enter' && !e.shiftKey) {
            e.preventDefault();
            handleSubmit(e);
        }
    };

    return (
        <div className="chat-input-area">
            <form onSubmit={handleSubmit} className="chat-input-form">
                <input
                    type="text"
                    value={input}
                    onChange={(e) => setInput(e.target.value)}
                    onKeyDown={handleKeyDown}
                    placeholder="Message Siggy..."
                    className="chat-input-field"
                    disabled={disabled}
                    autoComplete="off"
                />
                <button
                    type="submit"
                    className="chat-send-button"
                    disabled={!input.trim() || disabled}
                    aria-label="Send message"
                >
                    <ArrowUp size={20} strokeWidth={2.5} />
                </button>
            </form>
        </div>
    );
}
