import { Shield, Zap, Users, TrendingUp } from 'lucide-react';

export function TrustBar() {
  const trustItems = [
    { icon: Shield, text: 'Secure platform' },
    { icon: Zap, text: 'Fast payouts' },
    { icon: Users, text: 'Professional traders' },
    { icon: TrendingUp, text: 'Crypto-only prop firm' },
  ];

  return (
    <section className="bg-[#0a0a0f] border-y border-gray-800/50 py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          {trustItems.map((item, index) => (
            <div 
              key={index}
              className="flex items-center justify-center gap-3 text-gray-300 hover:text-green-500 transition-colors duration-300"
            >
              <item.icon className="w-6 h-6" />
              <span className="text-sm md:text-base">{item.text}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
