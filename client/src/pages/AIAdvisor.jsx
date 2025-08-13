import React, { useState } from 'react';
import styled from 'styled-components';
import { FaRobot, FaPaperPlane, FaSpinner, FaInfoCircle } from 'react-icons/fa';
import axios from 'axios';

const PageContainer = styled.div`
  padding: 2rem;
`;

const PageHeader = styled.div`
  margin-bottom: 2rem;
`;

const PageTitle = styled.h1`
  font-size: 2rem;
  font-weight: 700;
  color: var(--gray-900);
  margin-bottom: 0.5rem;
`;

const PageDescription = styled.p`
  color: var(--gray-600);
  max-width: 800px;
`;

const AdvisorCard = styled.div`
  background-color: white;
  border-radius: var(--border-radius);
  box-shadow: var(--box-shadow);
  padding: 2rem;
  margin-bottom: 2rem;
`;

const ChatContainer = styled.div`
  display: flex;
  flex-direction: column;
  height: 500px;
  max-height: 60vh;
`;

const MessagesContainer = styled.div`
  flex: 1;
  overflow-y: auto;
  padding: 1rem;
  display: flex;
  flex-direction: column;
  gap: 1rem;
  background-color: var(--gray-50);
  border-radius: var(--border-radius);
  margin-bottom: 1rem;
`;

const MessageBubble = styled.div`
  padding: 1rem;
  border-radius: var(--border-radius-sm);
  max-width: 80%;
  line-height: 1.5;
  position: relative;
  
  ${props => props.isUser ? `
    align-self: flex-end;
    background-color: var(--primary-color);
    color: white;
  ` : `
    align-self: flex-start;
    background-color: white;
    border: 1px solid var(--gray-200);
    color: var(--gray-800);
  `}
`;

const MessageTime = styled.div`
  font-size: 0.75rem;
  color: ${props => props.isUser ? 'rgba(255, 255, 255, 0.7)' : 'var(--gray-500)'};
  margin-top: 0.5rem;
`;

const InputContainer = styled.form`
  display: flex;
  gap: 1rem;
`;

const Input = styled.input`
  flex: 1;
  padding: 0.75rem 1rem;
  border: 1px solid var(--gray-300);
  border-radius: var(--border-radius);
  font-size: 1rem;
  
  &:focus {
    outline: none;
    border-color: var(--primary-color);
    box-shadow: 0 0 0 2px var(--primary-color-light);
  }
`;

const SendButton = styled.button`
  background-color: var(--primary-color);
  color: white;
  border: none;
  border-radius: var(--border-radius);
  padding: 0 1.5rem;
  font-size: 1rem;
  font-weight: 500;
  cursor: pointer;
  display: flex;
  align-items: center;
  gap: 0.5rem;
  transition: background-color 0.2s;
  
  &:hover {
    background-color: var(--primary-color-dark);
  }
  
  &:disabled {
    background-color: var(--gray-400);
    cursor: not-allowed;
  }
`;

const SuggestedQuestions = styled.div`
  margin-top: 2rem;
`;

const SuggestedTitle = styled.h3`
  font-size: 1rem;
  font-weight: 600;
  color: var(--gray-700);
  margin-bottom: 1rem;
  display: flex;
  align-items: center;
  gap: 0.5rem;
`;

const QuestionGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(250px, 1fr));
  gap: 1rem;
`;

const QuestionButton = styled.button`
  background-color: var(--gray-50);
  border: 1px solid var(--gray-200);
  border-radius: var(--border-radius-sm);
  padding: 1rem;
  text-align: left;
  font-size: 0.875rem;
  color: var(--gray-800);
  cursor: pointer;
  transition: all 0.2s;
  
  &:hover {
    background-color: var(--primary-color-light);
    border-color: var(--primary-color);
  }
`;

const LoadingSpinner = styled.div`
  display: flex;
  align-items: center;
  gap: 0.5rem;
  color: var(--gray-600);
  font-size: 0.875rem;
  
  svg {
    animation: spin 1s linear infinite;
  }
  
  @keyframes spin {
    0% { transform: rotate(0deg); }
    100% { transform: rotate(360deg); }
  }
`;

const ApiKeyNotice = styled.div`
  background-color: var(--warning-color-light);
  border-left: 4px solid var(--warning-color);
  padding: 1rem;
  margin-bottom: 2rem;
  border-radius: var(--border-radius-sm);
  display: flex;
  align-items: flex-start;
  gap: 1rem;
`;

const NoticeIcon = styled.div`
  color: var(--warning-color);
  font-size: 1.5rem;
  margin-top: 0.25rem;
`;

const NoticeContent = styled.div`
  flex: 1;
`;

const NoticeTitle = styled.h3`
  font-size: 1rem;
  font-weight: 600;
  color: var(--gray-900);
  margin: 0 0 0.5rem 0;
`;

const NoticeText = styled.p`
  font-size: 0.875rem;
  color: var(--gray-700);
  margin: 0;
`;

const AIAdvisor = () => {
  const [messages, setMessages] = useState([{
    id: 1,
    text: 'Hello! I\'m your AI financial advisor. How can I help you today?',
    isUser: false,
    timestamp: new Date()
  }]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const [apiKeyMissing, setApiKeyMissing] = useState(false);
  
  const suggestedQuestions = [
    'How can I start investing with a small amount?',
    'What are the best tax-saving investment options?',
    'How should I plan for retirement?',
    'How to create an emergency fund?',
    'What is the difference between mutual funds and stocks?',
    'How to reduce my debt efficiently?',
    'Should I invest in gold or real estate?',
    'How to balance my investment portfolio?'
  ];
  
  const handleSendMessage = async (e) => {
    e?.preventDefault();
    
    if (!input.trim() && !e?.currentTarget?.textContent) return;
    
    const userMessage = e?.currentTarget?.textContent || input.trim();
    
    // Add user message to chat
    const userMessageObj = {
      id: messages.length + 1,
      text: userMessage,
      isUser: true,
      timestamp: new Date()
    };
    
    setMessages(prev => [...prev, userMessageObj]);
    setInput('');
    setLoading(true);
    
    try {
      const response = await axios.post('/api/ai/advice', { query: userMessage });
      
      // Add AI response to chat
      const aiMessageObj = {
        id: messages.length + 2,
        text: response.data.advice || response.data.fallbackAdvice,
        isUser: false,
        timestamp: new Date()
      };
      
      setMessages(prev => [...prev, aiMessageObj]);
      
      // Check if API key is missing from response
      if (response.data.apiKeyMissing) {
        setApiKeyMissing(true);
      }
    } catch (error) {
      console.error('Error getting AI advice:', error);
      
      // Add error message to chat
      const errorMessageObj = {
        id: messages.length + 2,
        text: 'Sorry, I encountered an error while processing your request. Please try again later.',
        isUser: false,
        timestamp: new Date()
      };
      
      setMessages(prev => [...prev, errorMessageObj]);
      alert('Error getting AI advice: ' + (error.response?.data?.message || error.message));
    } finally {
      setLoading(false);
    }
  };
  
  const handleQuestionClick = (question) => {
    setInput(question);
    handleSendMessage({ preventDefault: () => {}, currentTarget: { textContent: question } });
  };
  
  const formatTime = (date) => {
    return date.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
  };
  
  return (
    <PageContainer>
      <PageHeader>
        <PageTitle>AI Financial Advisor</PageTitle>
        <PageDescription>
          Get personalized financial advice, investment suggestions, and answers to your financial questions.
        </PageDescription>
      </PageHeader>
      
      {apiKeyMissing && (
        <ApiKeyNotice>
          <NoticeIcon>
            <FaInfoCircle />
          </NoticeIcon>
          <NoticeContent>
            <NoticeTitle>OpenAI API Key Required</NoticeTitle>
            <NoticeText>
              To use the AI advisor with personalized responses, please add your OpenAI API key in the server's .env file.
              Without an API key, the advisor will provide generic responses.
            </NoticeText>
          </NoticeContent>
        </ApiKeyNotice>
      )}
      
      <AdvisorCard>
        <ChatContainer>
          <MessagesContainer>
            {messages.map(message => (
              <MessageBubble key={message.id} isUser={message.isUser}>
                {message.text}
                <MessageTime isUser={message.isUser}>
                  {formatTime(message.timestamp)}
                </MessageTime>
              </MessageBubble>
            ))}
            {loading && (
              <LoadingSpinner>
                <FaSpinner />
                Thinking...
              </LoadingSpinner>
            )}
          </MessagesContainer>
          
          <InputContainer onSubmit={handleSendMessage}>
            <Input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Type your financial question here..."
              disabled={loading}
            />
            <SendButton type="submit" disabled={!input.trim() || loading}>
              {loading ? (
                <FaSpinner />
              ) : (
                <>
                  <FaPaperPlane />
                  Send
                </>
              )}
            </SendButton>
          </InputContainer>
        </ChatContainer>
        
        <SuggestedQuestions>
          <SuggestedTitle>
            <FaRobot />
            Suggested Questions
          </SuggestedTitle>
          <QuestionGrid>
            {suggestedQuestions.map((question, index) => (
              <QuestionButton
                key={index}
                onClick={() => handleQuestionClick(question)}
                disabled={loading}
              >
                {question}
              </QuestionButton>
            ))}
          </QuestionGrid>
        </SuggestedQuestions>
      </AdvisorCard>
    </PageContainer>
  );
};

export default AIAdvisor;