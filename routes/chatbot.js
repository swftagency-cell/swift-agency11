const express = require('express');
const { database } = require('../database/db');
const { v4: uuidv4 } = require('uuid');

const router = express.Router();

// Simple AI-like responses for the chatbot
const chatbotResponses = {
  greetings: [
    "Hello! Welcome to Swift Agency! 👋 How can I help you today?",
    "Hi there! I'm here to assist you with any questions about our services. What would you like to know?",
    "Welcome to Swift Agency! I'm your virtual assistant. How may I help you?"
  ],
  services: {
    "web design": "We create stunning, responsive websites that reflect your brand identity. Our designs are user-friendly and optimized for conversions. Would you like to book a consultation?",
    "web development": "Our development team builds robust, scalable web applications using the latest technologies. We ensure your website is fast, secure, and mobile-friendly.",
    "digital marketing": "We offer comprehensive digital marketing services including SEO, social media marketing, PPC advertising, and content marketing to boost your online presence.",
    "graphic design": "Our creative team designs eye-catching logos, brochures, business cards, and marketing materials that make your brand stand out.",
    "seo": "Our SEO experts help improve your website's visibility on search engines, driving more organic traffic and potential customers to your business.",
    "app development": "We develop custom mobile applications for iOS and Android platforms, creating seamless user experiences that engage your customers.",
    "ux/ui design": "We design intuitive user interfaces and experiences that make your digital products easy to use and visually appealing.",
    "email marketing": "Our email marketing campaigns help you stay connected with your customers and drive conversions through targeted, personalized messages."
  },
  booking: [
    "I'd be happy to help you book an appointment! You can use our booking system to schedule a consultation. Would you like me to guide you through the process?",
    "To book an appointment, simply click on the 'Book Appointment' button on our website. You can select your preferred date and time, and we'll confirm it shortly.",
    "Great! You can book an appointment directly through our online booking system. Just fill in your details and choose a convenient time slot."
  ],
  pricing: [
    "Our pricing varies depending on the scope and complexity of your project. I'd recommend booking a free consultation where we can discuss your specific needs and provide a detailed quote.",
    "We offer competitive pricing tailored to your project requirements. For accurate pricing, please book a consultation or contact us directly with your project details.",
    "Each project is unique, so we provide customized quotes. Would you like to schedule a free consultation to discuss your project and get a personalized quote?"
  ],
  contact: [
    "You can reach us at contact@swiftagency.com or call us at +234-916-281-0211. We're also available on WhatsApp and social media!",
    "Feel free to contact us via email at contact@swiftagency.com, or you can book an appointment for a direct consultation.",
    "Our team is available through multiple channels: email, phone, WhatsApp, and social media. What's the best way for us to reach you?"
  ],
  portfolio: [
    "We've worked with clients across various industries, creating websites, mobile apps, and digital marketing campaigns. Would you like to see examples of our work in a specific area?",
    "Our portfolio showcases successful projects in web design, development, and digital marketing. I can arrange for our team to show you relevant case studies during a consultation.",
    "We're proud of our diverse portfolio! Each project is tailored to our client's unique needs. Would you like to schedule a meeting to see examples relevant to your industry?"
  ],
  timeline: [
    "Project timelines vary based on complexity and scope. Typically, websites take 2-6 weeks, while larger applications may take 2-4 months. We'll provide a detailed timeline during consultation.",
    "We work efficiently while maintaining quality. Simple websites usually take 2-3 weeks, while complex projects may take several months. Let's discuss your specific timeline needs!",
    "Timeline depends on your project requirements. We always provide realistic estimates and keep you updated throughout the development process."
  ],
  default: [
    "That's a great question! I'd recommend speaking with one of our specialists who can provide detailed information. Would you like to book a consultation?",
    "I'd be happy to connect you with our team for more specific information. You can book an appointment or contact us directly.",
    "For detailed information about that topic, our experts would be the best to help you. Shall I help you schedule a consultation?"
  ]
};

// Function to generate chatbot response
function generateResponse(userMessage, sessionId) {
  const message = userMessage.toLowerCase();
  
  // Greeting detection
  if (message.includes('hello') || message.includes('hi') || message.includes('hey') || message.includes('good morning') || message.includes('good afternoon')) {
    return getRandomResponse(chatbotResponses.greetings);
  }
  
  // Service-related queries
  for (const [service, response] of Object.entries(chatbotResponses.services)) {
    if (message.includes(service) || message.includes(service.replace(' ', ''))) {
      return response;
    }
  }
  
  // Booking queries
  if (message.includes('book') || message.includes('appointment') || message.includes('schedule') || message.includes('meeting')) {
    return getRandomResponse(chatbotResponses.booking);
  }
  
  // Pricing queries
  if (message.includes('price') || message.includes('cost') || message.includes('quote') || message.includes('budget')) {
    return getRandomResponse(chatbotResponses.pricing);
  }
  
  // Contact queries
  if (message.includes('contact') || message.includes('phone') || message.includes('email') || message.includes('reach')) {
    return getRandomResponse(chatbotResponses.contact);
  }
  
  // Portfolio queries
  if (message.includes('portfolio') || message.includes('work') || message.includes('examples') || message.includes('case study')) {
    return getRandomResponse(chatbotResponses.portfolio);
  }
  
  // Timeline queries
  if (message.includes('time') || message.includes('duration') || message.includes('how long') || message.includes('timeline')) {
    return getRandomResponse(chatbotResponses.timeline);
  }
  
  // Default response
  return getRandomResponse(chatbotResponses.default);
}

function getRandomResponse(responses) {
  return responses[Math.floor(Math.random() * responses.length)];
}

// POST /api/chatbot/message - Send message to chatbot
router.post('/message', async (req, res) => {
  try {
    const { message, sessionId } = req.body;
    
    if (!message || !sessionId) {
      return res.status(400).json({
        success: false,
        error: 'Message and sessionId are required'
      });
    }
    
    // Generate bot response
    const botResponse = generateResponse(message, sessionId);
    
    // Save chat log to database
    await database.saveChatLog(sessionId, message, botResponse);
    
    res.json({
      success: true,
      response: botResponse,
      sessionId,
      timestamp: new Date().toISOString()
    });
    
  } catch (error) {
    console.error('Error processing chatbot message:', error);
    res.status(500).json({
      success: false,
      error: 'Failed to process message',
      response: "I'm sorry, I'm experiencing some technical difficulties. Please try again or contact our support team directly."
    });
  }
});

// GET /api/chatbot/history/:sessionId - Get chat history
router.get('/history/:sessionId', async (req, res) => {
  try {
    const { sessionId } = req.params;
    const limit = parseInt(req.query.limit) || 10;
    
    const chatHistory = await database.getChatHistory(sessionId, limit);
    
    res.json({
      success: true,
      sessionId,
      history: chatHistory,
      count: chatHistory.length
    });
    
  } catch (error) {
    console.error('Error fetching chat history:', error);
    res.status(500).json({
      success: false,
      error: 'Failed to fetch chat history'
    });
  }
});

// POST /api/chatbot/session - Create new chat session
router.post('/session', (req, res) => {
  try {
    const sessionId = uuidv4();
    const welcomeMessage = getRandomResponse(chatbotResponses.greetings);
    
    res.json({
      success: true,
      sessionId,
      welcomeMessage,
      timestamp: new Date().toISOString()
    });
    
  } catch (error) {
    console.error('Error creating chat session:', error);
    res.status(500).json({
      success: false,
      error: 'Failed to create chat session'
    });
  }
});

// GET /api/chatbot/suggestions - Get suggested questions
router.get('/suggestions', (req, res) => {
  try {
    const suggestions = [
      "What services do you offer?",
      "How much does a website cost?",
      "Can I book a consultation?",
      "How long does a project take?",
      "Do you offer SEO services?",
      "Can you show me your portfolio?",
      "What's included in web development?",
      "Do you provide ongoing support?"
    ];
    
    // Return random 4 suggestions
    const randomSuggestions = suggestions
      .sort(() => 0.5 - Math.random())
      .slice(0, 4);
    
    res.json({
      success: true,
      suggestions: randomSuggestions
    });
    
  } catch (error) {
    console.error('Error fetching suggestions:', error);
    res.status(500).json({
      success: false,
      error: 'Failed to fetch suggestions'
    });
  }
});

module.exports = router;