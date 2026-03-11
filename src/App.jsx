import { useState } from 'react';
import Header from './components/Header';
import ChatContainer from './components/Chat/ChatContainer';
import './App.css';

function App() {
  const [resetKey, setResetKey] = useState(0);

  const handleReset = () => {
    setResetKey(prev => prev + 1);
  };

  return (
    <>
      <div className="pro-bg"></div>
      <main className="app-main">
        <Header onReset={handleReset} />
        <div className="content-wrapper">
          <ChatContainer key={resetKey} />
        </div>
      </main>
    </>
  );
}

export default App;
