import { useState, useEffect, useRef } from 'react';

interface Message {

    text: string;
}

interface ChatProps {
    agentId: string;
    chatContext?: string;
}

const Chat = ({ agentId, chatContext }: ChatProps) => {
    const [messages, setMessages] = useState<Message[]>([]);
    const [inputMessage, setInputMessage] = useState('');
    const [isLoading, setIsLoading] = useState(false);
    const [sessionId] = useState(() => `session-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`);
    const messagesEndRef = useRef<HTMLDivElement>(null);

    // Agent API endpoint
    const AGENT_API_URL = 'http://localhost:5000/api/agent/chat'; // or whatever port your backend runs on
    // const AGENT_API_URL = 'https://cmfy9so1f663u2py5v2lkqba8.agent.pa.smyth.ai/'

    const scrollToBottom = () => {
        messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
    };

    const sendContextToAgent = async (context: string) => {
        try {
            setIsLoading(true);
            const contextResponse = await sendMessageToAgent(`Context: ${context}`);

            const contextMessage: Message = {
                text: contextResponse,
            };

            setMessages(prev => [...prev, contextMessage]);
        } catch (error) {
            console.error('Error sending context to agent:', error);
        } finally {
            setIsLoading(false);
        }
    };

    useEffect(() => {
        scrollToBottom();
    }, [messages]);

    useEffect(() => {
        // Initialize chat with context if provided
        if (chatContext) {
            const initialMessage: Message = {
                text: "Hello! I'm ready to assist you with your project. What can I help you with today?",
            };
            setMessages([initialMessage]);

            // Send context to agent immediately
            sendContextToAgent(chatContext);
        }
    }, [chatContext]);

    

    const sendMessageToAgent = async (message: string): Promise<string> => {
        try {
            const response = await fetch(AGENT_API_URL, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                    'Accept': 'application/json',
                },
                body: JSON.stringify({
                    message: message,

                })
            });

            if (!response.ok) {
                throw new Error(`HTTP error! status: ${response.status}`);
            }

            const data = await response.json();
            return data.response || data.message || 'I apologize, but I received an empty response. Could you please try again?';
        } catch (error) {
            console.error('Error communicating with agent:', error);

            // Fallback response for network errors
            if (error instanceof TypeError && error.message.includes('fetch')) {
                return "I'm having trouble connecting to the server right now. Please check your internet connection and try again.";
            }

            return "I encountered an error while processing your request. Please try again in a moment.";
        }
    };

    const handleSendMessage = async (e: React.FormEvent) => {
        e.preventDefault();
        if (!inputMessage.trim() || isLoading) return;

        const userMessage: Message = {
            text: inputMessage
        };

        setMessages(prev => [...prev, userMessage]);
        const currentMessage = inputMessage;
        setInputMessage('');
        setIsLoading(true);

        try {
            const agentResponse = await sendMessageToAgent(currentMessage);

            const agentMessage: Message = {
                text: agentResponse
            };

            setMessages(prev => [...prev, agentMessage]);
        } catch (error) {
            console.error('Error in handleSendMessage:', error);

            const errorMessage: Message = {
                text: "I'm sorry, there was an error processing your message. Please try again.",

            };

            setMessages(prev => [...prev, errorMessage]);
        } finally {
            setIsLoading(false);
        }
    };


    return (
        <div className="flex flex-col bg-gray-50 text-black" style={{ height: 'calc(100vh - 140px)' }}>
            {/* Header */}
            <div className="bg-white border-b px-6 py-4 shadow-sm">
                <div className="flex items-center justify-between">
                    <div>
                        <h2 className="text-xl font-semibold text-gray-800">AI Agent Chat</h2>
                        <p className="text-sm text-gray-500">Agent ID: {agentId}</p>
                        <p className="text-xs text-gray-400">Session: {sessionId}</p>
                    </div>
                    <div className="flex items-center space-x-2">
                        <div className={`w-3 h-3 rounded-full ${isLoading ? 'bg-yellow-500' : 'bg-green-500'}`}></div>
                        <span className="text-sm text-gray-600">{isLoading ? 'Processing...' : 'Online'}</span>
                    </div>
                </div>
            </div>

            {/* Messages Container */}
            <div className="flex-1 overflow-y-auto px-6 py-4 space-y-4">
                {messages.map((message) => (
                    <div
                        className={`flex justify-end`}
                    >
                        <div
                            className={"max-w-xs lg:max-w-md px-4 py-2 rounded-lg, bg-indigo-600 text-white" }
                        >
                            <p className="text-sm whitespace-pre-wrap">{message.text}</p>
                            <p
                                className={`text-xs mt-1, text-indigo-200 `}
                            >
                            </p>
                        </div>
                    </div>
                ))}

                {isLoading && (
                    <div className="flex justify-start">
                        <div className="bg-white text-gray-800 border border-gray-200 px-4 py-2 rounded-lg">
                            <div className="flex items-center space-x-2">
                                <div className="flex space-x-1">
                                    <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce"></div>
                                    <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '0.1s' }}></div>
                                    <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '0.2s' }}></div>
                                </div>
                                <span className="text-sm text-gray-500">Agent is thinking...</span>
                            </div>
                        </div>
                    </div>
                )}
                <div ref={messagesEndRef} />
            </div>

            {/* Input Form */}
            <div className="bg-white border-t px-6 py-4">
                <form onSubmit={handleSendMessage} className="flex space-x-3">
                    <input
                        type="text"
                        value={inputMessage}
                        onChange={(e) => setInputMessage(e.target.value)}
                        placeholder="Type your message..."
                        className="flex-1 border border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:border-indigo-500"
                        disabled={isLoading}
                    />
                    <button
                        type="submit"
                        disabled={!inputMessage.trim() || isLoading}
                        className="bg-indigo-600 text-white px-6 py-2 rounded-lg hover:bg-indigo-700 disabled:opacity-50 disabled:cursor-not-allowed"
                    >
                        Send
                    </button>
                </form>
            </div>
        </div>
    );
};

export default Chat;
