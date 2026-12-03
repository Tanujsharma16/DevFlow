
import { useState } from 'react'

function AIAssistant() {
    const [message, setMessage] = useState('')
    const [messages, setMessages] = useState([])

    function handleSend() {
        if (!message.trim()) return

        const userMessage = message.trim()

        setMessages((current) => [
            ...current,
            { role: 'user', text: userMessage },
            {
                role: 'assistant',
                text: 'This is a demo response. AI backend integration is pending.',
            },
        ])

        setMessage('')
    }

    return (
        <section>
            <div className="page-heading">
                <div>
                    <div className="eyebrow">DEVFLOW AI</div>
                    <h1>AI Code Assistant</h1>
                    <p>Ask questions about your project and codebase.</p>
                </div>
            </div>

            <div className="projects-panel">
                <div className="panel-heading">
                    <div>
                        <h2>Conversation</h2>
                        <p>Explore your code with AI assistance.</p>
                    </div>
                </div>

                <div style={{ minHeight: '250px', padding: '20px' }}>
                    {messages.length === 0 ? (
                        <p>Start by asking a question about your code.</p>
                    ) : (
                        messages.map((item, index) => (
                            <div key={index} style={{ marginBottom: '18px' }}>
                                <strong>
                                    {item.role === 'user' ? 'You' : 'DevFlow AI'}
                                </strong>
                                <p>{item.text}</p>
                            </div>
                        ))
                    )}
                </div>

                <div style={{ display: 'flex', gap: '10px', padding: '20px' }}>
                    <input
                        style={{ flex: 1, padding: '12px' }}
                        value={message}
                        onChange={(event) => setMessage(event.target.value)}
                        onKeyDown={(event) => {
                            if (event.key === 'Enter') handleSend()
                        }}
                        placeholder="Ask something about your code..."
                    />

                    <button className="primary-button" onClick={handleSend}>
                        Send
                    </button>
                </div>
            </div>
        </section>
    )
}

export default AIAssistant
