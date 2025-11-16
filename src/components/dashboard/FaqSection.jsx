import React, { useState } from 'react';

const faqs = [
  {
    question: "Why is my document analysis taking longer than expected?",
    answer: "Document processing typically takes under 5 seconds per page, but may take longer during peak usage or for complex documents. If analysis exceeds 2 minutes, please refresh and try again. We provide real-time status updates during processing, and you'll receive a notification when analysis is complete. Check our status page for any ongoing service issues.",
  },
  {
    question: "My chat responses seem generic - how do I get more personalized advice?",
    answer: "The AI becomes more personalized as you upload more health documents and interact with the system. The more context you provide about your conditions, medications, and goals, the more tailored the responses become. It typically takes 3-5 interactions for optimal personalization.",
  },
  {
    question: "What happens if WellnessCore is temporarily unavailable?",
    answer: "We maintain 99.9% uptime, but during rare outages, your data remains securely stored and no information is lost. Check our status page at status.wellnesscore.com for real-time updates. Critical features like document upload automatically retry when service resumes. We'll send email notifications for any planned maintenance.",
  },
  {
    question: "Why don't I see trends for my health metrics yet?",
    answer: "Trend analysis will be available in future releases.",
  },
  {
    question: "How does the credit system work and what costs credits?",
    answer: "WellnessCore uses a simple credit system for AI-powered features. Document uploads and analysis cost 3 credits each, while health questions and chat prompts cost 1 credit each. Free features include viewing your uploaded documents, accessing your health dashboard, managing your profile, and browsing educational content. New users receive 8 free credits to explore the platform - enough for 2 document analyses and 2 health questions, or 8 individual prompts.",
  },
  {
    question: "I'm running low on credits - how can I get more?",
    answer: "We will be introducing credit packages in the future but for now, enjoy unlimited credits when you sign up!",
  },
  {
    question: "What happens if I try to use a feature without enough credits?",
    answer: "The app will show you the credit cost before any action that requires credits. If you don't have enough credits, you'll see a prompt to purchase more or upgrade to unlimited. No credits are deducted unless the action completes successfully - if a document upload fails or a chat response doesn't generate properly, you won't be charged. Failed actions are automatically retried once at no additional cost.",
  },
  {
    question: "Are there ways to use WellnessCore more efficiently to save credits?",
    answer: `Yes! Here are some credit-saving tips:<br/><br/>
  &nbsp;&nbsp;&nbsp;●&nbsp;&nbsp;Batch your questions: Ask multiple related questions in one prompt instead of separate 1-credit prompts<br/>
  &nbsp;&nbsp;&nbsp;●&nbsp;&nbsp;Upload comprehensive documents: One detailed lab report (3 credits) provides more value than multiple partial documents<br/>
  &nbsp;&nbsp;&nbsp;●&nbsp;&nbsp;Plan your uploads: Organize documents before uploading to avoid duplicate analyses`,
  },
];

const FaqSection = ({theme}) => {
  const [activeIndex, setActiveIndex] = useState(null);

  const toggleFaq = (index) => {
    setActiveIndex(index === activeIndex ? null : index);
  };

  return (
    <>
      <h4 className="text-xl font-semibold mb-4 mt-4">Frequently Asked Questions</h4>
      <div className="max-w-7xl mt-4 mx-auto bg-white rounded-xl overflow-hidden space-y-4">
        {faqs.map((faq, index) => (
          <div key={index} className="px-4">
            <div
              className={`flex items-center my-4 justify-between w-full px-4 py-3 rounded-full border transition-all duration-300`}
            >
              <button
                onClick={() => toggleFaq(index)}
                className="flex justify-between items-center w-full text-left"
              >
                {faq.question}
                <div className={`text-white rounded-full p-2" ${
                activeIndex === index
                  ? 'bg-gray-400 p-1'
                  : 'bg-blue-400 p-1'
              }`}
                >
                <svg
                  className={`w-4 h-4 transform transition-transform duration-300 ${
                    activeIndex === index ? 'rotate-180' : ''
                  }`}
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  viewBox="0 0 24 24"
                >
                  <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
                </svg>
                </div>
              </button>
            </div>
            {activeIndex === index && faq.answer && (
              <div className="mt-2 mx-6 p-4 bg-gray-100 text-sm text-gray-700 rounded-lg shadow"
                   dangerouslySetInnerHTML={{ __html: faq.answer }}
              />
            )}
          </div>
        ))}
      </div>
      
    </>
  );
};

export default FaqSection;
