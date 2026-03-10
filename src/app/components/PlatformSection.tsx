import { motion } from 'motion/react';
import { Badge } from './ui/badge';
import { TrendingUp, Zap, BarChart3, Layers } from 'lucide-react';

export function PlatformSection() {
  const features = [
    {
      icon: TrendingUp,
      title: 'Real-time Execution',
      description: 'Lightning-fast order execution with minimal latency',
    },
    {
      icon: Zap,
      title: 'Up to 5x Leverage',
      description: 'Amplify your trading potential with professional leverage',
    },
    {
      icon: BarChart3,
      title: 'TradingView Charts',
      description: 'Advanced charting with TradingView integration',
    },
    {
      icon: Layers,
      title: '50+ Crypto Pairs',
      description: 'Trade all major cryptocurrencies and altcoins',
    },
  ];

  const cryptoPairs = [
    'BTC/USDT',
    'ETH/USDT',
    'BNB/USDT',
    'SOL/USDT',
    'XRP/USDT',
    'ADA/USDT',
    'AVAX/USDT',
    'MATIC/USDT',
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
            Professional Trading Platform
          </h2>
          <p className="text-lg text-gray-400 max-w-2xl mx-auto">
            Trade with institutional-grade tools and technology
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center mb-16">
          {/* Platform Image */}
          <motion.div
            className="relative"
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <div className="relative rounded-2xl overflow-hidden border border-gray-700/50 shadow-2xl shadow-green-500/10">
              <img
                src="https://images.unsplash.com/photo-1651129526361-d31cd025e662?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxmaW5hbmNpYWwlMjBkYXNoYm9hcmQlMjBpbnRlcmZhY2V8ZW58MXx8fHwxNzczMDgyMzI2fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
                alt="Trading Platform"
                className="w-full h-auto"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" />
              <div className="absolute bottom-6 left-6">
                <div className="bg-gradient-to-r from-green-500 to-emerald-600 text-white px-4 py-2 rounded-lg font-bold">
                  A-Trader Platform
                </div>
              </div>
            </div>
          </motion.div>

          {/* Features */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <div className="space-y-6">
              {features.map((feature, index) => (
                <div
                  key={index}
                  className="flex items-start gap-4 bg-gradient-to-br from-gray-900/80 to-gray-800/40 backdrop-blur-sm border border-gray-700/50 rounded-xl p-4 hover:border-green-500/50 transition-all duration-300"
                >
                  <div className="w-12 h-12 bg-gradient-to-br from-green-500/20 to-emerald-500/20 rounded-lg flex items-center justify-center flex-shrink-0 border border-green-500/30">
                    <feature.icon className="w-6 h-6 text-green-500" />
                  </div>
                  <div>
                    <h4 className="text-lg font-bold text-white mb-1">
                      {feature.title}
                    </h4>
                    <p className="text-gray-400 text-sm">
                      {feature.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </motion.div>
        </div>

        {/* Crypto Pairs */}
        <motion.div
          className="bg-gradient-to-br from-gray-900/80 to-gray-800/40 backdrop-blur-sm border border-gray-700/50 rounded-2xl p-8"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <h3 className="text-2xl font-bold text-white mb-6 text-center">
            Supported Crypto Pairs
          </h3>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mb-6">
            {cryptoPairs.map((pair, index) => (
              <div
                key={index}
                className="bg-gray-800/50 rounded-lg px-4 py-3 text-center border border-gray-700/30 hover:border-green-500/50 transition-colors duration-300"
              >
                <span className="text-white font-semibold">{pair}</span>
              </div>
            ))}
          </div>
          <p className="text-center text-gray-400">
            And 40+ more trading pairs available
          </p>
        </motion.div>

        {/* Bybit Integration - Coming Soon */}
        <motion.div
          className="mt-12 text-center"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <div className="inline-flex items-center gap-3 bg-gradient-to-br from-gray-900/80 to-gray-800/40 backdrop-blur-sm border border-gray-700/50 rounded-xl px-6 py-4">
            <span className="text-lg text-white font-semibold">Bybit Integration</span>
            <Badge className="bg-gradient-to-r from-amber-500 to-orange-600 text-white border-0">
              Coming Soon
            </Badge>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
