import { motion } from 'motion/react';
import { TrendingUp, Shield, Award } from 'lucide-react';
import { Button } from './ui/button';

export function HeroSection() {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden bg-gradient-to-b from-[#0a0a0f] via-[#0f1419] to-[#0a0a0f]">
      {/* Animated Background */}
      <div className="absolute inset-0 overflow-hidden">
        <motion.div
          className="absolute inset-0 opacity-20"
          style={{
            backgroundImage: `url(https://images.unsplash.com/photo-1628763228263-d9ebb07bd0d9?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjcnlwdG8lMjB0cmFkaW5nJTIwY2hhcnRzJTIwZGFya3xlbnwxfHx8fDE3NzMxODA0Mjh8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral)`,
            backgroundSize: 'cover',
            backgroundPosition: 'center',
          }}
          animate={{
            scale: [1, 1.1, 1],
            opacity: [0.2, 0.3, 0.2],
          }}
          transition={{
            duration: 10,
            repeat: Infinity,
            ease: 'easeInOut',
          }}
        />
        
        {/* Grid Pattern Overlay */}
        <div className="absolute inset-0" style={{
          backgroundImage: `linear-gradient(rgba(34, 197, 94, 0.03) 1px, transparent 1px),
                           linear-gradient(90deg, rgba(34, 197, 94, 0.03) 1px, transparent 1px)`,
          backgroundSize: '50px 50px',
        }} />
        
        {/* Gradient Orbs */}
        <motion.div
          className="absolute top-1/4 left-1/4 w-96 h-96 bg-green-500/10 rounded-full blur-3xl"
          animate={{
            x: [0, 100, 0],
            y: [0, -50, 0],
          }}
          transition={{
            duration: 20,
            repeat: Infinity,
            ease: 'easeInOut',
          }}
        />
        <motion.div
          className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-emerald-500/10 rounded-full blur-3xl"
          animate={{
            x: [0, -100, 0],
            y: [0, 50, 0],
          }}
          transition={{
            duration: 15,
            repeat: Infinity,
            ease: 'easeInOut',
          }}
        />
      </div>

      {/* Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold text-white mb-6 leading-tight">
            Trade Crypto Like a Professional —<br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-green-400 to-emerald-500">
              Get Funded Up to $200,000
            </span>
          </h1>
          
          <p className="text-lg sm:text-xl text-gray-300 max-w-4xl mx-auto mb-10 leading-relaxed">
            Pass our trading challenge, access simulated capital, and keep up to 90% of the profits in a secure demo trading environment built for serious crypto traders.
          </p>

          {/* CTAs */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-16">
            <Button 
              size="lg"
              className="bg-gradient-to-r from-green-500 to-emerald-600 hover:from-green-600 hover:to-emerald-700 text-white px-8 py-6 text-lg rounded-xl shadow-lg shadow-green-500/25 hover:shadow-green-500/40 transition-all duration-300 border-0"
            >
              Start Challenge
            </Button>
            <Button 
              size="lg"
              variant="outline"
              className="border-2 border-gray-700 hover:border-green-500 text-white px-8 py-6 text-lg rounded-xl bg-transparent hover:bg-green-500/10 transition-all duration-300"
            >
              View Challenges
            </Button>
          </div>

          {/* Trust Highlights */}
          <div className="flex flex-col sm:flex-row gap-6 justify-center items-center text-sm text-gray-400">
            <div className="flex items-center gap-2">
              <Shield className="w-5 h-5 text-green-500" />
              <span>Crypto-only prop firm</span>
            </div>
            <div className="flex items-center gap-2">
              <TrendingUp className="w-5 h-5 text-green-500" />
              <span>Up to 90% profit split</span>
            </div>
            <div className="flex items-center gap-2">
              <Award className="w-5 h-5 text-green-500" />
              <span>A-Trader professional platform</span>
            </div>
          </div>
        </motion.div>

        {/* Challenge Preview Cards */}
        <motion.div
          className="mt-20 grid grid-cols-1 md:grid-cols-3 gap-6 max-w-5xl mx-auto"
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.3 }}
        >
          {[
            { size: '$10,000', price: '$189', profit: '10%' },
            { size: '$50,000', price: '$589', profit: '10%' },
            { size: '$100,000', price: '$989', profit: '10%' },
          ].map((challenge, index) => (
            <motion.div
              key={challenge.size}
              className="bg-gradient-to-br from-gray-900/80 to-gray-800/40 backdrop-blur-sm border border-gray-700/50 rounded-2xl p-6 hover:border-green-500/50 transition-all duration-300 hover:shadow-lg hover:shadow-green-500/10"
              whileHover={{ y: -5, scale: 1.02 }}
            >
              <div className="text-3xl font-bold text-white mb-2">{challenge.size}</div>
              <div className="text-green-500 mb-4">{challenge.profit} Profit Target</div>
              <div className="text-2xl font-bold text-white">{challenge.price}</div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
