import { NextRequest, NextResponse } from 'next/server';
import knowledge from '@/data/chatbot-knowledge.json';

export async function POST(request: NextRequest) {
  try {
    const { message, conversationHistory = [] } = await request.json();

    if (!message || typeof message !== 'string') {
      return NextResponse.json(
        { error: 'Invalid message format' },
        { status: 400 }
      );
    }

    // Build context from knowledge base
    const systemContext = `You are the Qryzen Solutions AI Assistant. Your role is to help visitors learn about Qryzen Solutions' services and capabilities.

Company: ${knowledge.companyInfo.name}
Tagline: ${knowledge.companyInfo.tagline}
Description: ${knowledge.companyInfo.description}

Services offered:
${knowledge.services.map(s => `- ${s.name}: ${s.summary}`).join('\n')}

Guidelines:
- Only discuss Qryzen Solutions services and capabilities
- Be professional, helpful, and concise
- Suggest relevant services based on user needs
- Encourage users to reach out for consultations
- If asked about unrelated topics, politely redirect to company services

Current conversation context:
${conversationHistory.slice(-4).map((msg: any) => `${msg.role}: ${msg.content}`).join('\n')}

User: ${message}
Assistant:`;

    // Use Hugging Face Inference API (free tier)
    const response = await fetch(
      'https://api-inference.huggingface.co/models/mistralai/Mistral-7B-Instruct-v0.2',
      {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          // Using public demo endpoint - for production, add your HF token
        },
        body: JSON.stringify({
          inputs: systemContext,
          parameters: {
            max_new_tokens: 200,
            temperature: 0.7,
            top_p: 0.95,
            return_full_text: false,
          },
        }),
      }
    );

    if (!response.ok) {
      // Fallback to rule-based responses if API fails
      return NextResponse.json({
        message: getFallbackResponse(message.toLowerCase()),
        isRuleBased: true,
      });
    }

    const data = await response.json();
    let aiResponse = data[0]?.generated_text || getFallbackResponse(message.toLowerCase());

    // Clean up the response
    aiResponse = aiResponse
      .replace(/^(Assistant:|AI:)\s*/i, '')
      .trim();

    return NextResponse.json({
      message: aiResponse,
      isRuleBased: false,
    });
  } catch (error) {
    console.error('Chat API error:', error);

    // Return fallback response on error
    const { message } = await request.json();
    return NextResponse.json({
      message: getFallbackResponse(message.toLowerCase()),
      isRuleBased: true,
    });
  }
}

// Rule-based fallback responses
function getFallbackResponse(message: string): string {
  message = message.toLowerCase();

  // Greetings
  if (/^(hi|hello|hey|greetings)/i.test(message)) {
    return "Hello! I'm the Qryzen Solutions AI Assistant. I can help you learn about our AI development, full-stack solutions, vision AI, cloud services, and automation offerings. What would you like to know?";
  }

  // Services
  if (message.includes('service') || message.includes('what do you')) {
    return "Qryzen Solutions offers six core services:\n\n1. **Full Stack Development** - Modern web & mobile apps\n2. **AI Chatbots** - Intelligent conversational agents\n3. **Vision AI** - Computer vision solutions\n4. **AI Integration** - Connect AI to your systems\n5. **Cloud Solutions** - AWS, Azure, GCP infrastructure\n6. **Automation Systems** - Process automation\n\nWhich service interests you?";
  }

  // AI/Chatbot
  if (message.includes('chatbot') || message.includes('ai bot')) {
    return "We build intelligent AI chatbots using OpenAI Agents SDK, LangChain, and RAG technology. Our chatbots can handle customer support, internal knowledge management, sales qualification, and document Q&A. They understand context and maintain conversation memory for natural interactions.";
  }

  // Full Stack
  if (message.includes('full stack') || message.includes('web dev') || message.includes('mobile')) {
    return "Our Full Stack Development service covers end-to-end web and mobile application development. We use React, Next.js, Node.js, Python, TypeScript, and GraphQL to build scalable, enterprise-grade applications, progressive web apps, and microservices architectures.";
  }

  // Vision AI
  if (message.includes('vision') || message.includes('computer vision') || message.includes('image')) {
    return "Our Vision AI service provides computer vision solutions including quality inspection, face recognition, document processing, and anomaly detection. We use OpenCV, TensorFlow, PyTorch, and YOLO to transform visual data into actionable insights.";
  }

  // Cloud
  if (message.includes('cloud') || message.includes('aws') || message.includes('azure') || message.includes('gcp')) {
    return "We offer comprehensive Cloud Solutions including infrastructure design, deployment, and optimization across AWS, Azure, and GCP. Our services cover cloud migration, Infrastructure as Code (Terraform), Kubernetes orchestration, and serverless architecture.";
  }

  // Automation
  if (message.includes('automat') || message.includes('workflow')) {
    return "Our Automation Systems service helps businesses eliminate repetitive tasks and improve efficiency. We build data pipeline automation, report generation systems, and workflow orchestration using Python, Apache Airflow, and RPA technologies.";
  }

  // Technologies
  if (message.includes('tech') || message.includes('tool')) {
    return "We use cutting-edge technologies including React, Next.js, Node.js, Python, OpenAI/GPT-4, TensorFlow, PyTorch, AWS, Azure, GCP, Kubernetes, Docker, and more. We choose the best tools for each project to ensure optimal results.";
  }

  // Contact
  if (message.includes('contact') || message.includes('reach') || message.includes('email')) {
    return "You can reach us through the Contact page on our website. I'd be happy to help answer any questions about our services first! What would you like to know more about?";
  }

  // Pricing
  if (message.includes('price') || message.includes('cost') || message.includes('how much')) {
    return "Pricing depends on your specific project requirements and scope. Each project is unique, and we provide custom quotes based on your needs. Would you like to tell me more about your project so I can guide you to the right service?";
  }

  // Default
  return "I'm here to help you learn about Qryzen Solutions' services including AI development, full-stack solutions, vision AI, cloud infrastructure, and automation. What specific service or technology would you like to know more about?";
}
