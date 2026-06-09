'use client';

import { useState, useRef, useEffect } from 'react';

const QUICK_CHIPS = [
  '강사 퇴직금 기준이 뭔가요?',
  '주 15시간 미만 알바 4대보험?',
  '수습 기간 급여 삭감 가능한가요?',
  '연차 계산법이 궁금해요',
  '강사 계약직 vs 정규직 차이',
  '야간수당 발생 기준',
  '해고 예고 기간 규정',
  '프리랜서 강사 세금 처리',
];

function formatText(text) {
  // **bold**
  text = text.replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>');
  // 줄바꿈
  text = text.replace(/\n/g, '<br/>');
  return text;
}

export default function Home() {
  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const [showWelcome, setShowWelcome] = useState(true);
  const chatRef = useRef(null);
  const textareaRef = useRef(null);

  useEffect(() => {
    if (chatRef.current) {
      chatRef.current.scrollTop = chatRef.current.scrollHeight;
    }
  }, [messages, loading]);

  const send = async (text) => {
    const q = (text || input).trim();
    if (!q || loading) return;

    setShowWelcome(false);
    setInput('');
    if (textareaRef.current) textareaRef.current.style.height = 'auto';

    const newMessages = [...messages, { role: 'user', content: q }];
    setMessages(newMessages);
    setLoading(true);

    try {
      const res = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ messages: newMessages }),
      });
      const data = await res.json();
      if (data.content) {
        setMessages([...newMessages, { role: 'assistant', content: data.content }]);
      } else {
        setMessages([...newMessages, { role: 'assistant', content: data.error || '오류가 발생했습니다.' }]);
      }
    } catch {
      setMessages([...newMessages, { role: 'assistant', content: '서버 연결에 실패했습니다.' }]);
    }
    setLoading(false);
  };

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Noto+Sans+KR:wght@300;400;500;700&family=Noto+Serif+KR:wght@400;700&display=swap');
        :root {
          --bg:#0f1419; --surface:#1a2030; --surface2:#212b3d;
          --border:#2d3a50; --accent:#4f8ef7; --accent-dim:rgba(79,142,247,0.12);
          --accent-glow:rgba(79,142,247,0.25); --text:#e8edf5;
          --text-muted:#7a8ba0; --text-dim:#4a5a70;
          --warn:#f7c24f; --success:#52d9a0;
        }
        *{box-sizing:border-box;margin:0;padding:0;}
        body{background:var(--bg);color:var(--text);font-family:'Noto Sans KR',sans-serif;min-height:100vh;}
        strong{color:var(--accent);font-weight:600;}

        /* Header */
        .header{border-bottom:1px solid var(--border);padding:16px 24px;display:flex;align-items:center;gap:12px;background:var(--surface);position:sticky;top:0;z-index:100;}
        .logo{width:36px;height:36px;background:var(--accent);border-radius:10px;display:flex;align-items:center;justify-content:center;font-size:18px;flex-shrink:0;}
        .header-title{font-family:'Noto Serif KR',serif;font-size:16px;font-weight:700;}
        .header-sub{font-size:11px;color:var(--text-muted);margin-top:1px;}
        .header-badge{margin-left:auto;font-size:10px;background:var(--accent-dim);border:1px solid var(--accent);color:var(--accent);padding:3px 10px;border-radius:20px;}

        /* Layout */
        .main{max-width:820px;margin:0 auto;padding:0 16px 130px;display:flex;flex-direction:column;}

        /* Chips */
        .chips-section{padding:20px 0 8px;}
        .chips-label{font-size:11px;color:var(--text-dim);text-transform:uppercase;letter-spacing:1px;margin-bottom:10px;}
        .chips{display:flex;flex-wrap:wrap;gap:7px;}
        .chip{background:var(--surface2);border:1px solid var(--border);color:var(--text-muted);font-size:12px;padding:6px 13px;border-radius:20px;cursor:pointer;transition:all 0.15s;font-family:'Noto Sans KR',sans-serif;}
        .chip:hover{background:var(--accent-dim);border-color:var(--accent);color:var(--accent);}

        /* Chat */
        .chat{min-height:200px;padding:12px 0;display:flex;flex-direction:column;gap:14px;}

        /* Welcome */
        .welcome{background:var(--surface);border:1px solid var(--border);border-radius:16px;padding:28px;text-align:center;margin-top:4px;}
        .welcome-icon{font-size:34px;margin-bottom:12px;}
        .welcome h2{font-family:'Noto Serif KR',serif;font-size:19px;font-weight:700;margin-bottom:10px;}
        .welcome p{font-size:13px;color:var(--text-muted);line-height:1.8;}
        .disclaimer{margin-top:16px;padding:10px 16px;background:rgba(247,194,79,0.07);border:1px solid rgba(247,194,79,0.2);border-radius:8px;font-size:11.5px;color:var(--warn);line-height:1.6;}

        /* Messages */
        .msg{display:flex;gap:10px;animation:fadeUp 0.22s ease;}
        .msg.user{flex-direction:row-reverse;}
        @keyframes fadeUp{from{opacity:0;transform:translateY(7px);}to{opacity:1;transform:translateY(0);}}
        .avatar{width:32px;height:32px;border-radius:50%;display:flex;align-items:center;justify-content:center;font-size:13px;flex-shrink:0;margin-top:2px;}
        .msg.user .avatar{background:var(--accent);color:#fff;font-weight:700;font-size:11px;}
        .msg.ai .avatar{background:var(--surface2);border:1px solid var(--border);font-size:16px;}
        .bubble{max-width:84%;padding:13px 17px;border-radius:14px;font-size:13.5px;line-height:1.85;}
        .msg.user .bubble{background:var(--accent);color:#fff;border-bottom-right-radius:4px;}
        .msg.ai .bubble{background:var(--surface);border:1px solid var(--border);color:var(--text);border-bottom-left-radius:4px;}

        /* Typing */
        .typing{display:flex;gap:10px;animation:fadeUp 0.2s ease;}
        .typing-dots{background:var(--surface);border:1px solid var(--border);border-radius:14px;border-bottom-left-radius:4px;padding:13px 18px;display:flex;gap:5px;align-items:center;}
        .dot{width:6px;height:6px;background:var(--text-dim);border-radius:50%;animation:bounce 1.2s infinite;}
        .dot:nth-child(2){animation-delay:.2s;}
        .dot:nth-child(3){animation-delay:.4s;}
        @keyframes bounce{0%,60%,100%{transform:translateY(0);opacity:.4;}30%{transform:translateY(-6px);opacity:1;}}

        /* Input */
        .input-area{position:fixed;bottom:0;left:0;right:0;background:linear-gradient(transparent,var(--bg) 28%);padding:14px 16px;}
        .input-inner{max-width:820px;margin:0 auto;}
        .input-box{display:flex;gap:8px;background:var(--surface);border:1px solid var(--border);border-radius:14px;padding:9px 9px 9px 15px;transition:border-color 0.2s;}
        .input-box:focus-within{border-color:var(--accent);box-shadow:0 0 0 3px var(--accent-glow);}
        textarea{flex:1;background:none;border:none;outline:none;color:var(--text);font-family:'Noto Sans KR',sans-serif;font-size:14px;line-height:1.5;resize:none;max-height:110px;min-height:34px;}
        textarea::placeholder{color:var(--text-dim);}
        .send-btn{width:36px;height:36px;background:var(--accent);border:none;border-radius:9px;cursor:pointer;display:flex;align-items:center;justify-content:center;flex-shrink:0;transition:all 0.15s;align-self:flex-end;}
        .send-btn:hover{background:#6fa3f9;transform:scale(1.05);}
        .send-btn:disabled{opacity:.4;cursor:not-allowed;transform:none;}
        .input-hint{text-align:center;font-size:10.5px;color:var(--text-dim);margin-top:7px;}

        @media(max-width:480px){
          .header{padding:12px 14px;}
          .bubble{max-width:95%;font-size:13px;}
          .welcome{padding:20px 14px;}
        }
      `}</style>

      <div className="header">
        <div className="logo">⚖️</div>
        <div>
          <div className="header-title">학원 노동법 Q&A</div>
          <div className="header-sub">학원 운영자를 위한 노동법 안내 도우미</div>
        </div>
        <span className="header-badge">AI 기반</span>
      </div>

      <div className="main">
        <div className="chips-section">
          <div className="chips-label">자주 묻는 질문</div>
          <div className="chips">
            {QUICK_CHIPS.map((c) => (
              <button key={c} className="chip" onClick={() => send(c)}>{c}</button>
            ))}
          </div>
        </div>

        <div className="chat" ref={chatRef}>
          {showWelcome && (
            <div className="welcome">
              <div className="welcome-icon">📋</div>
              <h2>학원 노동법, 이제 바로 확인하세요</h2>
              <p>강사 고용, 퇴직금, 4대보험, 연차, 해고 절차 등<br/>학원 운영 중 마주치는 노동법 궁금증을 빠르게 해소해 드립니다.</p>
              <div className="disclaimer">⚠️ 이 서비스는 일반적인 정보 안내 목적입니다. 구체적인 분쟁·처벌 위험이 있는 사안은 반드시 노무사 또는 고용노동부에 확인하세요.</div>
            </div>
          )}

          {messages.map((m, i) => (
            <div key={i} className={`msg ${m.role === 'user' ? 'user' : 'ai'}`}>
              <div className="avatar">{m.role === 'user' ? '원장' : '⚖️'}</div>
              <div
                className="bubble"
                dangerouslySetInnerHTML={{ __html: formatText(m.content) }}
              />
            </div>
          ))}

          {loading && (
            <div className="typing">
              <div className="avatar" style={{ background: 'var(--surface2)', border: '1px solid var(--border)', fontSize: 16 }}>⚖️</div>
              <div className="typing-dots">
                <div className="dot" /><div className="dot" /><div className="dot" />
              </div>
            </div>
          )}
        </div>
      </div>

      <div className="input-area">
        <div className="input-inner">
          <div className="input-box">
            <textarea
              ref={textareaRef}
              value={input}
              placeholder="예) 계약직 강사 1년 후 퇴직금 줘야 하나요?"
              onChange={(e) => {
                setInput(e.target.value);
                e.target.style.height = 'auto';
                e.target.style.height = Math.min(e.target.scrollHeight, 110) + 'px';
              }}
              onKeyDown={(e) => {
                if (e.key === 'Enter' && !e.shiftKey) {
                  e.preventDefault();
                  send();
                }
              }}
            />
            <button className="send-btn" onClick={() => send()} disabled={loading || !input.trim()}>
              <svg width="16" height="16" viewBox="0 0 24 24" fill="white">
                <path d="M2.01 21L23 12 2.01 3 2 10l15 2-15 2z"/>
              </svg>
            </button>
          </div>
          <div className="input-hint">Enter로 전송 · Shift+Enter 줄바꿈</div>
        </div>
      </div>
    </>
  );
}
