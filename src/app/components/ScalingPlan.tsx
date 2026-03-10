import { motion } from 'motion/react';
import { ArrowRight, TrendingUp } from 'lucide-react';

export function ScalingPlan() {
  const scalingSteps = [
    { amount: '$10,000', level: 'Start' },
    { amount: '$25,000', level: 'Level 1' },
    { amount: '$50,000', level: 'Level 2' },
    { amount: '$100,000', level: 'Level 3' },
    { amount: '$200,000+', level: 'Max Scale' },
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
            Scale Your Account
          </h2>
          <p className="text-lg text-gray-400 max-w-2xl mx-auto">
            Grow your trading capital as you demonstrate consistent profitability
          </p>
        </motion.div>

        {/* Desktop View */}
        <motion.div
          className="hidden md:block"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <div className="relative bg-gradient-to-br from-gray-900/80 to-gray-800/40 backdrop-blur-sm border border-gray-700/50 rounded-2xl p-12">
            {/* Connection Line */}
            <div className="absolute top-1/2 left-0 right-0 h-1 bg-gradient-to-r from-green-500/20 via-green-500/50 to-green-500/20 -translate-y-1/2" />

            <div className="relative grid grid-cols-5 gap-4">
              {scalingSteps.map((step, index) => (
                <div key={index} className="relative">
                  <motion.div
                    className="relative z-10 flex flex-col items-center"
                    initial={{ opacity: 0, scale: 0.8 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5, delay: index * 0.1 }}
                  >
                    {/* Node */}
                    <div className={`w-20 h-20 rounded-full flex items-center justify-center mb-4 ${
                      index === 0
                        ? 'bg-gradient-to-br from-green-500 to-emerald-600 shadow-lg shadow-green-500/50'
                        : index === scalingSteps.length - 1
                        ? 'bg-gradient-to-br from-green-600 to-emerald-700 shadow-lg shadow-green-600/50'
                        : 'bg-gradient-to-br from-gray-800 to-gray-700 border-2 border-green-500/30'
                    }`}>
                      <TrendingUp className="w-8 h-8 text-white" />
                    </div>

                    {/* Content */}
                    <div className="text-center">
                      <div className="text-xl font-bold text-white mb-1">
                        {step.amount}
                      </div>
                      <div className="text-sm text-gray-400">
                        {step.level}
                      </div>
                    </div>
                  </motion.div>

                  {/* Arrow */}
                  {index < scalingSteps.length - 1 && (
                    <div className="absolute top-10 left-[calc(50%+2.5rem)] z-0">
                      <ArrowRight className="w-6 h-6 text-green-500/50" />
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>
        </motion.div>

        {/* Mobile View */}
        <motion.div
          className="md:hidden space-y-6"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          {scalingSteps.map((step, index) => (
            <div key={index} className="relative">
              <motion.div
                className="bg-gradient-to-br from-gray-900/80 to-gray-800/40 backdrop-blur-sm border border-gray-700/50 rounded-xl p-6 flex items-center gap-4"
                initial={{ opacity: 0, x: -30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
              >
                <div className={`w-16 h-16 rounded-full flex items-center justify-center flex-shrink-0 ${
                  index === 0
                    ? 'bg-gradient-to-br from-green-500 to-emerald-600 shadow-lg shadow-green-500/50'
                    : index === scalingSteps.length - 1
                    ? 'bg-gradient-to-br from-green-600 to-emerald-700 shadow-lg shadow-green-600/50'
                    : 'bg-gradient-to-br from-gray-800 to-gray-700 border-2 border-green-500/30'
                }`}>
                  <TrendingUp className="w-7 h-7 text-white" />
                </div>

                <div>
                  <div className="text-2xl font-bold text-white mb-1">
                    {step.amount}
                  </div>
                  <div className="text-sm text-gray-400">
                    {step.level}
                  </div>
                </div>
              </motion.div>

              {index < scalingSteps.length - 1 && (
                <div className="flex justify-center my-2">
                  <ArrowRight className="w-6 h-6 text-green-500/50 rotate-90" />
                </div>
              )}
            </div>
          ))}
        </motion.div>

        {/* Additional Info */}
        <motion.div
          className="mt-12 text-center bg-gradient-to-br from-green-500/10 to-emerald-500/10 border border-green-500/30 rounded-xl p-6"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.5 }}
        >
          <p className="text-white text-lg">
            <span className="font-bold">Scaling Requirements:</span> Maintain consistent profitability for 3 months to qualify for account scaling
          </p>
        </motion.div>
      </div>
    </section>
  );
}
