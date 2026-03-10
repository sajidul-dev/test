import { motion } from 'motion/react';
import { Button } from './ui/button';
import { Check } from 'lucide-react';

export function PricingCards() {
  const accountSizes = [
    {
      size: '$10,000',
      profitTarget: '10%',
      maxDailyLoss: '3%',
      maxLoss: '6%',
      minTradingDays: '5',
      leverage: '5x',
      price: '$189',
      popular: false,
    },
    {
      size: '$25,000',
      profitTarget: '10%',
      maxDailyLoss: '3%',
      maxLoss: '6%',
      minTradingDays: '5',
      leverage: '5x',
      price: '$389',
      popular: false,
    },
    {
      size: '$50,000',
      profitTarget: '10%',
      maxDailyLoss: '3%',
      maxLoss: '6%',
      minTradingDays: '5',
      leverage: '5x',
      price: '$589',
      popular: true,
    },
    {
      size: '$100,000',
      profitTarget: '10%',
      maxDailyLoss: '3%',
      maxLoss: '6%',
      minTradingDays: '5',
      leverage: '5x',
      price: '$989',
      popular: false,
    },
    {
      size: '$200,000',
      profitTarget: '10%',
      maxDailyLoss: '3%',
      maxLoss: '6%',
      minTradingDays: '5',
      leverage: '5x',
      price: '$1,589',
      popular: false,
    },
  ];

  return (
    <section className="bg-gradient-to-b from-[#0f1419] to-[#0a0a0f] py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-white mb-4">
            Choose Your Account Size
          </h2>
          <p className="text-lg text-gray-400 max-w-2xl mx-auto">
            All challenges include the same trading rules and profit split
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-6">
          {accountSizes.map((account, index) => (
            <motion.div
              key={index}
              className={`relative bg-gradient-to-br from-gray-900/80 to-gray-800/40 backdrop-blur-sm border ${
                account.popular ? 'border-green-500/80 ring-2 ring-green-500/20' : 'border-gray-700/50'
              } rounded-2xl p-6 hover:border-green-500/50 transition-all duration-300 ${
                account.popular ? 'shadow-lg shadow-green-500/20' : ''
              }`}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              whileHover={{ y: -5 }}
            >
              {account.popular && (
                <div className="absolute -top-3 left-1/2 -translate-x-1/2 bg-gradient-to-r from-green-500 to-emerald-600 text-white text-xs font-bold px-3 py-1 rounded-full">
                  POPULAR
                </div>
              )}

              <div className="text-center mb-6">
                <div className="text-3xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-green-400 to-emerald-500 mb-2">
                  {account.size}
                </div>
                <div className="text-sm text-gray-400">Challenge</div>
              </div>

              <div className="space-y-3 mb-6">
                <div className="flex items-start gap-2">
                  <Check className="w-4 h-4 text-green-500 mt-0.5 flex-shrink-0" />
                  <div className="text-sm">
                    <span className="text-gray-400">Profit Target: </span>
                    <span className="text-white font-semibold">{account.profitTarget}</span>
                  </div>
                </div>
                <div className="flex items-start gap-2">
                  <Check className="w-4 h-4 text-green-500 mt-0.5 flex-shrink-0" />
                  <div className="text-sm">
                    <span className="text-gray-400">Max Daily Loss: </span>
                    <span className="text-white font-semibold">{account.maxDailyLoss}</span>
                  </div>
                </div>
                <div className="flex items-start gap-2">
                  <Check className="w-4 h-4 text-green-500 mt-0.5 flex-shrink-0" />
                  <div className="text-sm">
                    <span className="text-gray-400">Max Loss: </span>
                    <span className="text-white font-semibold">{account.maxLoss}</span>
                  </div>
                </div>
                <div className="flex items-start gap-2">
                  <Check className="w-4 h-4 text-green-500 mt-0.5 flex-shrink-0" />
                  <div className="text-sm">
                    <span className="text-gray-400">Min Days: </span>
                    <span className="text-white font-semibold">{account.minTradingDays}</span>
                  </div>
                </div>
                <div className="flex items-start gap-2">
                  <Check className="w-4 h-4 text-green-500 mt-0.5 flex-shrink-0" />
                  <div className="text-sm">
                    <span className="text-gray-400">Leverage: </span>
                    <span className="text-white font-semibold">{account.leverage}</span>
                  </div>
                </div>
              </div>

              <div className="border-t border-gray-700/50 pt-6 mb-6">
                <div className="text-center">
                  <div className="text-sm text-gray-400 mb-1">Price</div>
                  <div className="text-2xl font-bold text-white">{account.price}</div>
                </div>
              </div>

              <Button
                className={`w-full ${
                  account.popular
                    ? 'bg-gradient-to-r from-green-500 to-emerald-600 hover:from-green-600 hover:to-emerald-700 text-white border-0 shadow-lg shadow-green-500/25'
                    : 'bg-transparent border-2 border-gray-700 hover:border-green-500 text-white hover:bg-green-500/10'
                } transition-all duration-300`}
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
