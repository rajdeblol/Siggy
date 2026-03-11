import './Header.css';

export default function Header({ onReset }) {
    return (
        <header className="header-container">
            <div className="header-left">
                <img src="/siggy_avatar.jpg" alt="Siggy" className="header-avatar" />
                <div className="header-title">
                    <span style={{ fontSize: '1.25rem', fontWeight: 'bold', color: 'var(--text-primary)', lineHeight: '1' }}>Siggy</span>
                    <span style={{ fontSize: '0.65rem', color: '#10b981', marginTop: '4px', letterSpacing: '0.05em', fontWeight: '500', textTransform: 'uppercase' }}>24/7 online</span>
                </div>
            </div>

            <div className="header-right">
                <button className="reset-chat-btn" onClick={onReset} title="Restart Chat" aria-label="Restart Conversation">
                    <svg xmlns="http://www.w3.org/20w/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M21.5 2v6h-6M2.13 15.57a10 10 0 1 0 1.25-10.87M21.5 8l-6.52 6.52" />
                    </svg>
                </button>
            </div>
        </header>
    );
}
