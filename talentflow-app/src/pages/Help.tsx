import { HelpCircle, Book, MessageCircle, Mail, Video, FileText } from 'lucide-react';

const Help = () => {
  const faqs = [
    {
      question: 'How do I run a workforce forecast?',
      answer: 'Navigate to the Demand Forecasting page and click "Run New Forecast". The AI will analyze your historical data and generate predictions.',
    },
    {
      question: 'What is forecast accuracy?',
      answer: 'Forecast accuracy measures how close our predictions are to actual outcomes. TalentFlow typically achieves 90-95% accuracy.',
    },
    {
      question: 'How do I export reports?',
      answer: 'Go to the Reports page, select the report you want, and click the download icon. You can export in PDF, Excel, or Word format.',
    },
    {
      question: 'Can I customize the dashboard?',
      answer: 'Yes! Go to Settings > Appearance to customize your dashboard layout and preferred metrics.',
    },
  ];

  return (
    <div className="space-y-6 animate-fade-in">
      {/* Page Header */}
      <div>
        <h1 className="text-3xl font-bold text-slate-900 font-display">Help & Support</h1>
        <p className="text-slate-600 mt-1">
          Get help with TalentFlow features and contact our support team
        </p>
      </div>

      {/* Quick Help Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="card p-6 hover:shadow-lg transition-all cursor-pointer">
          <div className="flex items-center gap-4 mb-4">
            <div className="p-3 bg-blue-100 text-primary rounded-lg">
              <Book className="h-6 w-6" />
            </div>
            <h3 className="font-semibold text-slate-900">Documentation</h3>
          </div>
          <p className="text-sm text-slate-600">
            Browse our comprehensive guides and tutorials
          </p>
        </div>

        <div className="card p-6 hover:shadow-lg transition-all cursor-pointer">
          <div className="flex items-center gap-4 mb-4">
            <div className="p-3 bg-green-100 text-secondary rounded-lg">
              <MessageCircle className="h-6 w-6" />
            </div>
            <h3 className="font-semibold text-slate-900">Live Chat</h3>
          </div>
          <p className="text-sm text-slate-600">
            Chat with our support team in real-time
          </p>
        </div>

        <div className="card p-6 hover:shadow-lg transition-all cursor-pointer">
          <div className="flex items-center gap-4 mb-4">
            <div className="p-3 bg-purple-100 text-purple-600 rounded-lg">
              <Video className="h-6 w-6" />
            </div>
            <h3 className="font-semibold text-slate-900">Video Tutorials</h3>
          </div>
          <p className="text-sm text-slate-600">
            Watch step-by-step video guides
          </p>
        </div>
      </div>

      {/* Search Help */}
      <div className="card p-6">
        <div className="max-w-2xl mx-auto text-center">
          <HelpCircle className="h-12 w-12 text-primary mx-auto mb-4" />
          <h3 className="text-xl font-bold text-slate-900 mb-4">How can we help you?</h3>
          <div className="relative">
            <input
              type="text"
              placeholder="Search for help articles, guides, or features..."
              className="w-full px-6 py-4 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary text-lg"
            />
          </div>
        </div>
      </div>

      {/* FAQs */}
      <div className="card p-6">
        <h3 className="text-lg font-bold text-slate-900 font-display mb-6">
          Frequently Asked Questions
        </h3>

        <div className="space-y-4">
          {faqs.map((faq, idx) => (
            <details
              key={idx}
              className="group border border-slate-200 rounded-lg overflow-hidden"
            >
              <summary className="p-4 cursor-pointer hover:bg-slate-50 transition-colors font-medium text-slate-900 flex items-center justify-between">
                {faq.question}
                <span className="text-primary group-open:rotate-180 transition-transform">
                  ▼
                </span>
              </summary>
              <div className="p-4 bg-slate-50 text-slate-700 text-sm border-t border-slate-200">
                {faq.answer}
              </div>
            </details>
          ))}
        </div>
      </div>

      {/* Contact Support */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="card p-6">
          <div className="flex items-center gap-3 mb-4">
            <Mail className="h-6 w-6 text-primary" />
            <h3 className="font-semibold text-slate-900">Email Support</h3>
          </div>
          <p className="text-sm text-slate-600 mb-4">
            Send us an email and we'll respond within 24 hours
          </p>
          <a
            href="mailto:support@talentflow.com"
            className="text-primary font-medium hover:underline"
          >
            support@talentflow.com
          </a>
        </div>

        <div className="card p-6">
          <div className="flex items-center gap-3 mb-4">
            <FileText className="h-6 w-6 text-primary" />
            <h3 className="font-semibold text-slate-900">Knowledge Base</h3>
          </div>
          <p className="text-sm text-slate-600 mb-4">
            Browse articles and detailed documentation
          </p>
          <button className="text-primary font-medium hover:underline">
            Visit Knowledge Base →
          </button>
        </div>
      </div>

      {/* Getting Started */}
      <div className="card p-6 bg-blue-50 border-blue-200">
        <h3 className="text-lg font-bold text-slate-900 font-display mb-4">
          New to TalentFlow?
        </h3>
        <p className="text-slate-700 mb-4">
          Check out our getting started guide to learn the basics and start planning your workforce effectively.
        </p>
        <button className="btn-primary">Start Tutorial</button>
      </div>

      {/* System Status */}
      <div className="card p-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="h-3 w-3 bg-green-500 rounded-full animate-pulse"></div>
            <span className="text-sm font-medium text-slate-900">All Systems Operational</span>
          </div>
          <button className="text-sm text-primary hover:underline">View Status Page</button>
        </div>
      </div>
    </div>
  );
};

export default Help;
