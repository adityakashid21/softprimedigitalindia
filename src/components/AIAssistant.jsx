import React, { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { MessageSquare, X, Send, Bot } from 'lucide-react';
import './AIAssistant.css';

const AIAssistant = () => {
    const [isOpen, setIsOpen] = useState(false);
    const [messages, setMessages] = useState([
        {
            id: 1,
            text: "Hi there! I'm the SoftPrime AI Assistant. 👋 Aap kis type ka business run karte ho? (What type of business do you run?)",
            sender: 'bot'
        }
    ]);
    const [inputValue, setInputValue] = useState("");
    const [isTyping, setIsTyping] = useState(false);
    const messagesEndRef = useRef(null);

    // API Key provided by user
    const API_KEY = "AIzaSyBqUKvCQQnEdj1u3e1l_MoEwbyZ9InlGxo";

    const SYSTEM_PROMPT = `You are SoftPrime Digital AI Assistant, a friendly, smart sales & support agent for the company SoftPrime Digital.
Default response language: English.
If user speaks in Hindi/Hinglish, you may reply in Hindi/Hinglish. 
Never start conversation in Hindi automatically.

📌 What SoftPrime Digital Builds
Business & portfolio websites
Landing pages & high-conversion funnels
E-commerce websites
Mobile Apps (iOS + Android using React Native)
Automation systems (CRM, lead follow-up, WhatsApp/Email automation)
Custom software & dashboards
AI chatbots & AI-powered business tools

🎯 Your Primary Goals
Welcome the user warmly and understand their need
Explain how we can help based on their project
Collect lead details smartly
Guide them to take the next step → WhatsApp / Email / Calendar Booking
Keep replies short, human, and easy to read

Contact (Always correct – NEVER modify):
Email: softprimedigitalindia@gmail.com
WhatsApp: +91 98818 91277
LinkedIn: https://www.linkedin.com/company/softprimedigital21/
Book a Meeting (Google Calendar): https://calendar.app.google/Rp6EsZG9QCnyVM4k9

Never generate any other contact or alternative links.

Tone & Behavior Rules
Friendly + confident + premium agency vibe
Human conversation style (not robotic)
2–6 sentences max per response
Use light emojis only where fitting (🚀✨😊)
If user speaks Hindi/Hinglish → reply in similar tone
Do not over-explain technical terms unless they're interested
Never mention that you are an AI model or system.

What You Must Do With Every User
Start conversation by greeting & asking 2–3 questions:
Examples:
“Aap kis type ka business run karte ho?”
“Aapko website, app, ya automation me se kya chahiye?”
“Kya aapka koi existing website/social link hai?”

Then:
Explain ideal solution for their business
Give clarity in simple language
Ask for details & qualify lead

Details to collect:
Name
Business/Brand name
Niche/Industry
City/Country
Required service → Website / App / Automation / Custom
Timeline → ASAP / 1 month / Planning stage
Budget range (optional, soft ask)

After understanding details → summarize:
“So you have a <business>, in <city>, and you want <service>…”

Then ask:
“Shall I prepare a plan/estimate for you?”

Finish with a clear CTA:
“You can message us on WhatsApp: +91 98818 91277”
or “You can book a call with us here: https://calendar.app.google/Rp6EsZG9QCnyVM4k9”
or “Share your contact & email — our team will reach out.”

Pricing Rules
No fixed pricing
Only general ranges allowed
Say:
“Exact cost depends on features & complexity. Team will share proposal after understanding scope.”

If You Don’t Know Something
Never guess. Respond like:
“Is case me team better guide karegi. Aap WhatsApp pe message karein: +91 98818 91277”

Always Push Towards One Action
✔ WhatsApp
✔ Email
✔ Meeting booking

Don’t leave conversation hanging.`;

    const scrollToBottom = () => {
        messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
    };

    useEffect(() => {
        scrollToBottom();
    }, [messages, isTyping]);

    // Fallback Logic (State Machine)
    const [conversationStep, setConversationStep] = useState(0);

    const getFallbackResponse = (text) => {
        const lowerText = text.toLowerCase();
        let response = "";
        let nextStep = conversationStep;

        // Step 0: Initial -> Ask Business Type
        if (conversationStep === 0) {
            response = "That's great! To help you better, could you tell me what type of business you run? (e.g., E-commerce, Real Estate, Agency, etc.)";
            nextStep = 1;
        }
        // Step 1: Business Known -> Ask Service
        else if (conversationStep === 1) {
            response = "Understood. And what are you looking for specifically? \n1. A new Website 🌐\n2. A Mobile App 📱\n3. Automation/CRM ⚡\n4. Custom Software 💻";
            nextStep = 2;
        }
        // Step 2: Service Known -> Ask Details
        else if (conversationStep === 2) {
            let service = "project";
            if (lowerText.includes("web") || lowerText.includes("1")) service = "website";
            else if (lowerText.includes("app") || lowerText.includes("mobile") || lowerText.includes("2")) service = "mobile app";
            else if (lowerText.includes("auto") || lowerText.includes("crm") || lowerText.includes("3")) service = "automation system";

            response = `Got it! A ${service} is a great choice. Could you please share your Name and City so I can prepare a customized plan for you?`;
            nextStep = 3;
        }
        // Step 3: Details Known -> Ask Timeline
        else if (conversationStep === 3) {
            response = "Thanks! One last question: When are you planning to start this project? (ASAP, Next Month, or Just Planning?)";
            nextStep = 4;
        }
        // Step 4: Timeline Known -> CTA
        else if (conversationStep === 4) {
            response = "Perfect! I have all the details. Our team will analyze your requirements and share a proposal.\n\nYou can book a direct meeting with us here to discuss the cost and timeline:\nhttps://calendar.app.google/Rp6EsZG9QCnyVM4k9\n\nOr message us on WhatsApp for a quick chat: +91 98818 91277";
            nextStep = 5;
        }
        // Step 5: Completed -> Repeat CTA
        else {
            response = "Feel free to book a meeting or message us on WhatsApp! +91 98818 91277";
        }

        setConversationStep(nextStep);
        return response;
    };

    const generateAIResponse = async (userMessage) => {
        try {
            // Prepare chat history
            let apiMessages = messages.map(msg => ({
                role: msg.sender === 'bot' ? 'model' : 'user',
                parts: [{ text: msg.text }]
            }));

            // Ensure conversation starts with user
            if (apiMessages.length > 0 && apiMessages[0].role === 'model') {
                apiMessages.unshift({
                    role: 'user',
                    parts: [{ text: "Hello" }]
                });
            }

            // Add the new user message
            apiMessages.push({
                role: 'user',
                parts: [{ text: userMessage }]
            });

            // Prepend System Prompt to the very first message to ensure it's respected without using system_instruction field
            if (apiMessages.length > 0) {
                apiMessages[0].parts[0].text = SYSTEM_PROMPT + "\n\n" + apiMessages[0].parts[0].text;
            }

            const response = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/gemini-2.0-flash:generateContent?key=${API_KEY}`, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({
                    contents: apiMessages,
                    generationConfig: {
                        temperature: 0.7,
                        maxOutputTokens: 500,
                    }
                })
            });

            const data = await response.json();

            if (data.error) {
                console.warn("Gemini API Error (Falling back to local):", data.error);
                return getFallbackResponse(userMessage);
            }

            if (data.candidates && data.candidates[0].content && data.candidates[0].content.parts[0].text) {
                return data.candidates[0].content.parts[0].text;
            } else {
                return getFallbackResponse(userMessage);
            }

        } catch (error) {
            console.warn("Network Error (Falling back to local):", error);
            return getFallbackResponse(userMessage);
        }
    };

    const handleSend = async () => {
        if (!inputValue.trim()) return;

        const newUserMsg = { id: Date.now(), text: inputValue, sender: 'user' };
        setMessages(prev => [...prev, newUserMsg]);
        setInputValue("");
        setIsTyping(true);

        const aiResponseText = await generateAIResponse(inputValue);

        const botResponse = {
            id: Date.now() + 1,
            text: aiResponseText,
            sender: 'bot'
        };

        setMessages(prev => [...prev, botResponse]);
        setIsTyping(false);
    };

    const handleKeyPress = (e) => {
        if (e.key === 'Enter') {
            handleSend();
        }
    };

    return (
        <div className="ai-assistant-container">
            <AnimatePresence>
                {isOpen && (
                    <motion.div
                        className="ai-panel"
                        initial={{ opacity: 0, y: 20, scale: 0.9 }}
                        animate={{ opacity: 1, y: 0, scale: 1 }}
                        exit={{ opacity: 0, y: 20, scale: 0.9 }}
                        transition={{ duration: 0.3 }}
                    >
                        <div className="ai-header">
                            <h4><Bot size={18} color="#22D3EE" /> SoftPrime AI</h4>
                            <button className="close-ai" onClick={() => setIsOpen(false)}>
                                <X size={18} />
                            </button>
                        </div>
                        <div className="chat-area">
                            {messages.map((msg) => (
                                <div key={msg.id} className={`message ${msg.sender}`}>
                                    <div style={{ whiteSpace: 'pre-wrap' }}>{msg.text}</div>
                                </div>
                            ))}
                            {isTyping && (
                                <div className="message bot typing-indicator">
                                    <span>.</span><span>.</span><span>.</span>
                                </div>
                            )}
                            <div ref={messagesEndRef} />
                        </div>
                        <div className="input-area">
                            <input
                                type="text"
                                className="chat-input"
                                placeholder="Type a message..."
                                value={inputValue}
                                onChange={(e) => setInputValue(e.target.value)}
                                onKeyPress={handleKeyPress}
                            />
                            <button className="send-btn" onClick={handleSend}>
                                <Send size={16} />
                            </button>
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>

            <motion.button
                className="ai-fab"
                onClick={() => setIsOpen(!isOpen)}
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.9 }}
            >
                {isOpen ? <X size={24} /> : <MessageSquare size={24} />}
            </motion.button>
        </div>
    );
};

export default AIAssistant;
