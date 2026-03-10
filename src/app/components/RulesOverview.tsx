import { motion } from 'motion/react';
import { Button } from './ui/button';
import { Target, TrendingDown, AlertTriangle, Calendar, CheckCircle2 } from 'lucide-react';

export function RulesOverview() {
  const rules = [
    {
      icon: Target,
      title: 'Profit Target',
      description: 'Achieve the specified profit target for your challenge phase. Targets range from 4-10% depending on the challenge type.',
    },
    {
      icon: TrendingDown,
      title: 'Maximum Daily Drawdown',
      description: 'Never exceed 3-5% loss in a single trading day. This protects capital and ensures responsible risk management.',
    },
    {
      icon: AlertTriangle,
      title: 'Maximum Overall Drawdown',
      description: 'Stay within 6-10% total drawdown from your initial balance or highest achieved equity.',
    },
    {
      icon: Calendar,
      title: 'Minimum Trading Days',
      description: 'Trade for at least 2-5 days per phase to demonstrate consistency and avoid over-trading or gambling behavior.',
    },
    {
      icon: CheckCircle2,
      title: 'Allowed Strategies',
      description: 'All trading strategies are permitted including scalping, day trading, and swing trading. Use proper risk management.',
    },
  ];

  return (
    <section className="bg-[#0a0a0f] py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-white mb-4">
            Trading Rules Overview
          </h2>
          <p className="text-lg text-gray-400 max-w-2xl mx-auto">
            Simple, transparent rules designed to promote consistent and professional trading
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-12">
          {rules.map((rule, index) => (
            <motion.div
              key={index}
              className="bg-gradient-to-br from-gray-900/80 to-gray-800/40 backdrop-blur-sm border border-gray-700/50 rounded-2xl p-6 hover:border-green-500/50 transition-all duration-300"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
            >
              <div className="w-12 h-12 bg-gradient-to-br from-green-500/20 to-emerald-500/20 rounded-xl flex items-center justify-center mb-4 border border-green-500/30">
                <rule.icon className="w-6 h-6 text-green-500" />
              </div>
              <h3 className="text-xl font-bold text-white mb-3">
                {rule.title}
              </h3>
              <p className="text-gray-400 leading-relaxed">
                {rule.description}
              </p>
            </motion.div>
          ))}
        </div>

        <motion.div
          className="text-center"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.5 }}
        >
          <Button
            variant="outline"
            className="border-2 border-gray-700 hover:border-green-500 text-white px-8 py-6 text-lg rounded-xl bg-transparent hover:bg-green-500/10 transition-all duration-300"
          >
            View Full Rules
          </Button>
        </motion.div>
      </div>
    </section>
  );
}
