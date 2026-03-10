import { motion } from 'motion/react';
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from './ui/accordion';

export function FAQSection() {
  const faqs = [
    {
      question: 'What is a trading challenge?',
      answer: 'A trading challenge is an evaluation process where you demonstrate your trading skills and risk management in a simulated environment. Once you pass the challenge by meeting the profit targets and following our rules, you get access to simulated capital to trade with.',
    },
    {
      question: 'How long does the evaluation take?',
      answer: 'The evaluation period depends on your chosen challenge type and how quickly you meet the profit targets. There is no maximum time limit. Most traders complete a single-phase challenge in 2-4 weeks, while two-phase challenges typically take 4-8 weeks.',
    },
    {
      question: 'When do traders get paid?',
      answer: 'Funded traders can request payouts every 14 days. Payments are processed within 1-3 business days via cryptocurrency or bank transfer. You keep up to 90% of the profits you generate.',
    },
    {
      question: 'What platforms are supported?',
      answer: 'We currently support the A-Trader platform with full TradingView integration. Bybit integration is coming soon. All platforms offer real-time data, advanced charting, and professional trading tools.',
    },
    {
      question: 'Can I trade any cryptocurrency?',
      answer: 'Yes! We support 50+ cryptocurrency pairs including all major coins (BTC, ETH, BNB, SOL) and popular altcoins. You can trade any available pair on the platform.',
    },
    {
      question: 'What happens if I fail the challenge?',
      answer: 'If you don\'t meet the profit targets or violate any trading rules, the challenge ends. However, you can purchase a new challenge at any time with a 20% discount on your next attempt.',
    },
    {
      question: 'Is there a minimum or maximum trading time?',
      answer: 'Yes, you must trade for a minimum number of days (varies by challenge type: 2-5 days) to demonstrate consistency. There is no maximum time limit - trade at your own pace.',
    },
    {
      question: 'Can I use Expert Advisors (EAs) or trading bots?',
      answer: 'Yes, all trading strategies are allowed including manual trading, EAs, and bots. We only require that you follow the drawdown and profit target rules.',
    },
  ];

  return (
    <section className="bg-[#0a0a0f] py-20">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-white mb-4">
            Frequently Asked Questions
          </h2>
          <p className="text-lg text-gray-400">
            Everything you need to know about getting funded
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <Accordion type="single" collapsible className="space-y-4">
            {faqs.map((faq, index) => (
              <AccordionItem
                key={index}
                value={`item-${index}`}
                className="bg-gradient-to-br from-gray-900/80 to-gray-800/40 backdrop-blur-sm border border-gray-700/50 rounded-xl px-6 hover:border-green-500/50 transition-all duration-300 data-[state=open]:border-green-500/50"
              >
                <AccordionTrigger className="text-white hover:text-green-500 text-left py-6">
                  {faq.question}
                </AccordionTrigger>
                <AccordionContent className="text-gray-400 pb-6 leading-relaxed">
                  {faq.answer}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </motion.div>
      </div>
    </section>
  );
}
