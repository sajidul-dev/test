import { motion } from 'motion/react';
import { Button } from './ui/button';
import { Badge } from './ui/badge';

export function ChallengeTypes() {
  const challenges = [
    {
      name: 'One Phase Challenge',
      badge: 'Fastest',
      profitTarget: '10%',
      maxDailyLoss: '3%',
      maxDrawdown: '6%',
      minTradingDays: '5 days',
      leverage: '5x',
      price: '$189',
      popular: false,
    },
    {
      name: 'Two Phase Challenge',
      badge: 'Most Popular',
      profitTarget: '8% + 5%',
      maxDailyLoss: '4%',
      maxDrawdown: '8%',
      minTradingDays: '3 days per phase',
      leverage: '5x',
      price: '$149',
      popular: true,
    },
    {
      name: 'Three Phase Challenge',
      badge: 'Safest',
      profitTarget: '6% + 5% + 4%',
      maxDailyLoss: '5%',
      maxDrawdown: '10%',
      minTradingDays: '2 days per phase',
      leverage: '5x',
      price: '$119',
      popular: false,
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
            Challenge Types
          </h2>
          <p className="text-lg text-gray-400 max-w-2xl mx-auto">
            Choose the challenge structure that best fits your trading style
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {challenges.map((challenge, index) => (
            <motion.div
              key={index}
              className={`relative bg-gradient-to-br from-gray-900/80 to-gray-800/40 backdrop-blur-sm border ${
                challenge.popular ? 'border-green-500/80' : 'border-gray-700/50'
              } rounded-2xl p-8 hover:border-green-500/50 transition-all duration-300 ${
                challenge.popular ? 'shadow-lg shadow-green-500/20' : ''
              }`}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              whileHover={{ y: -8, scale: 1.02 }}
            >
              {challenge.popular && (
                <div className="absolute -top-4 left-1/2 -translate-x-1/2">
                  <Badge className="bg-gradient-to-r from-green-500 to-emerald-600 text-white border-0 px-4 py-1">
                    {challenge.badge}
                  </Badge>
                </div>
              )}

              <div className="text-center mb-6">
                <h3 className="text-2xl font-bold text-white mb-2">
                  {challenge.name}
                </h3>
                {!challenge.popular && (
                  <span className="text-sm text-green-500">{challenge.badge}</span>
                )}
              </div>

              <div className="space-y-4 mb-8">
                <div className="flex justify-between items-center pb-3 border-b border-gray-700/50">
                  <span className="text-gray-400">Profit Target</span>
                  <span className="text-white font-semibold">{challenge.profitTarget}</span>
                </div>
                <div className="flex justify-between items-center pb-3 border-b border-gray-700/50">
                  <span className="text-gray-400">Max Daily Loss</span>
                  <span className="text-white font-semibold">{challenge.maxDailyLoss}</span>
                </div>
                <div className="flex justify-between items-center pb-3 border-b border-gray-700/50">
                  <span className="text-gray-400">Max Drawdown</span>
                  <span className="text-white font-semibold">{challenge.maxDrawdown}</span>
                </div>
                <div className="flex justify-between items-center pb-3 border-b border-gray-700/50">
                  <span className="text-gray-400">Min Trading Days</span>
                  <span className="text-white font-semibold">{challenge.minTradingDays}</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-gray-400">Leverage</span>
                  <span className="text-white font-semibold">{challenge.leverage}</span>
                </div>
              </div>

              <div className="text-center mb-6">
                <div className="text-sm text-gray-400 mb-1">Starting at</div>
                <div className="text-3xl font-bold text-white">{challenge.price}</div>
              </div>

              <Button
                className={`w-full ${
                  challenge.popular
                    ? 'bg-gradient-to-r from-green-500 to-emerald-600 hover:from-green-600 hover:to-emerald-700 text-white border-0'
                    : 'bg-transparent border-2 border-gray-700 hover:border-green-500 text-white hover:bg-green-500/10'
                }`}
              >
                Start Challenge
              </Button>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
