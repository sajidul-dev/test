import { motion } from 'motion/react';
import { MessageCircle, Users, Trophy, TrendingUp } from 'lucide-react';
import { Button } from './ui/button';

export function Community() {
  const stats = [
    { value: '5,000+', label: 'Active Traders', icon: Users },
    { value: '$2.5M+', label: 'Profits Paid', icon: TrendingUp },
    { value: '92%', label: 'Success Rate', icon: Trophy },
    { value: '24/7', label: 'Community Support', icon: MessageCircle },
  ];

  const testimonials = [
    {
      name: 'Alex Thompson',
      role: 'Funded Trader',
      amount: '$50,000',
      image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400',
      quote: 'CapitalMint gave me the opportunity to prove my trading skills. Within 2 months, I scaled from $10k to $50k.',
    },
    {
      name: 'Sarah Chen',
      role: 'Funded Trader',
      amount: '$100,000',
      image: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=400',
      quote: 'The transparent rules and fast payouts make CapitalMint the best crypto prop firm I\'ve worked with.',
    },
    {
      name: 'Marcus Williams',
      role: 'Funded Trader',
      amount: '$25,000',
      image: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=400',
      quote: 'Professional platform, great community, and the best profit split in the industry. Highly recommended!',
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
            Join CapitalMint's Community
          </h2>
          <p className="text-lg text-gray-400 max-w-2xl mx-auto">
            Trade alongside thousands of successful crypto traders worldwide
          </p>
        </motion.div>

        {/* Stats */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
          {stats.map((stat, index) => (
            <motion.div
              key={index}
              className="bg-gradient-to-br from-gray-900/80 to-gray-800/40 backdrop-blur-sm border border-gray-700/50 rounded-2xl p-6 text-center hover:border-green-500/50 transition-all duration-300"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              whileHover={{ y: -5 }}
            >
              <div className="w-12 h-12 bg-gradient-to-br from-green-500/20 to-emerald-500/20 rounded-xl flex items-center justify-center mx-auto mb-4 border border-green-500/30">
                <stat.icon className="w-6 h-6 text-green-500" />
              </div>
              <div className="text-3xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-green-400 to-emerald-500 mb-1">
                {stat.value}
              </div>
              <div className="text-sm text-gray-400">
                {stat.label}
              </div>
            </motion.div>
          ))}
        </div>

        {/* Testimonials */}
        <motion.div
          className="mb-12"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <h3 className="text-2xl font-bold text-white text-center mb-8">
            Trader Success Stories
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {testimonials.map((testimonial, index) => (
              <motion.div
                key={index}
                className="bg-gradient-to-br from-gray-900/80 to-gray-800/40 backdrop-blur-sm border border-gray-700/50 rounded-2xl p-6 hover:border-green-500/50 transition-all duration-300"
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                whileHover={{ y: -5 }}
              >
                <div className="flex items-center gap-4 mb-4">
                  <img
                    src={testimonial.image}
                    alt={testimonial.name}
                    className="w-14 h-14 rounded-full object-cover border-2 border-green-500/50"
                  />
                  <div>
                    <div className="text-white font-bold">{testimonial.name}</div>
                    <div className="text-sm text-gray-400">{testimonial.role}</div>
                  </div>
                </div>
                <div className="mb-4">
                  <span className="inline-block bg-gradient-to-r from-green-500/20 to-emerald-500/20 border border-green-500/30 text-green-500 px-3 py-1 rounded-lg text-sm font-semibold">
                    Funded: {testimonial.amount}
                  </span>
                </div>
                <p className="text-gray-300 leading-relaxed italic">
                  "{testimonial.quote}"
                </p>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Discord CTA */}
        <motion.div
          className="bg-gradient-to-br from-gray-900/80 to-gray-800/40 backdrop-blur-sm border border-gray-700/50 rounded-2xl p-8 text-center"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <MessageCircle className="w-16 h-16 text-green-500 mx-auto mb-4" />
          <h3 className="text-2xl font-bold text-white mb-3">
            Join Our Discord Community
          </h3>
          <p className="text-gray-400 mb-6 max-w-2xl mx-auto">
            Connect with fellow traders, share strategies, and get real-time support from our team
          </p>
          <Button className="bg-gradient-to-r from-green-500 to-emerald-600 hover:from-green-600 hover:to-emerald-700 text-white px-8 py-6 text-lg rounded-xl shadow-lg shadow-green-500/25 hover:shadow-green-500/40 transition-all duration-300 border-0">
            Join Discord
          </Button>
        </motion.div>
      </div>
    </section>
  );
}
