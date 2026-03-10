import { Twitter, MessageCircle, Mail } from 'lucide-react';

export function Footer() {
  const footerLinks = {
    product: [
      { name: 'Challenges', href: '#challenges' },
      { name: 'Platform', href: '#platform' },
      { name: 'Pricing', href: '#pricing' },
      { name: 'Rules', href: '#rules' },
    ],
    company: [
      { name: 'About', href: '#about' },
      { name: 'Community', href: '#community' },
      { name: 'Blog', href: '#blog' },
      { name: 'Careers', href: '#careers' },
    ],
    support: [
      { name: 'Help Center', href: '#help' },
      { name: 'FAQ', href: '#faq' },
      { name: 'Contact', href: '#contact' },
      { name: 'Status', href: '#status' },
    ],
    legal: [
      { name: 'Privacy Policy', href: '#privacy' },
      { name: 'Terms of Service', href: '#terms' },
      { name: 'Risk Disclosure', href: '#risk' },
      { name: 'Refund Policy', href: '#refund' },
    ],
  };

  return (
    <footer className="bg-[#0a0a0f] border-t border-gray-800/50 py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-8 mb-12">
          {/* Brand Column */}
          <div className="col-span-2 md:col-span-4 lg:col-span-1">
            <div className="text-2xl font-bold mb-4">
              <span className="text-white">Capital</span>
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-green-400 to-emerald-500">Mint</span>
            </div>
            <p className="text-gray-400 text-sm mb-4 leading-relaxed">
              The leading crypto prop trading firm. Get funded and trade with simulated capital.
            </p>
            <div className="flex gap-4">
              <a
                href="#"
                className="w-10 h-10 bg-gray-800 hover:bg-green-500/20 border border-gray-700 hover:border-green-500/50 rounded-lg flex items-center justify-center text-gray-400 hover:text-green-500 transition-all duration-300"
              >
                <Twitter className="w-5 h-5" />
              </a>
              <a
                href="#"
                className="w-10 h-10 bg-gray-800 hover:bg-green-500/20 border border-gray-700 hover:border-green-500/50 rounded-lg flex items-center justify-center text-gray-400 hover:text-green-500 transition-all duration-300"
              >
                <MessageCircle className="w-5 h-5" />
              </a>
              <a
                href="#"
                className="w-10 h-10 bg-gray-800 hover:bg-green-500/20 border border-gray-700 hover:border-green-500/50 rounded-lg flex items-center justify-center text-gray-400 hover:text-green-500 transition-all duration-300"
              >
                <Mail className="w-5 h-5" />
              </a>
            </div>
          </div>

          {/* Product Links */}
          <div>
            <h4 className="text-white font-semibold mb-4">Product</h4>
            <ul className="space-y-3">
              {footerLinks.product.map((link) => (
                <li key={link.name}>
                  <a
                    href={link.href}
                    className="text-gray-400 hover:text-green-500 text-sm transition-colors duration-200"
                  >
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Company Links */}
          <div>
            <h4 className="text-white font-semibold mb-4">Company</h4>
            <ul className="space-y-3">
              {footerLinks.company.map((link) => (
                <li key={link.name}>
                  <a
                    href={link.href}
                    className="text-gray-400 hover:text-green-500 text-sm transition-colors duration-200"
                  >
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Support Links */}
          <div>
            <h4 className="text-white font-semibold mb-4">Support</h4>
            <ul className="space-y-3">
              {footerLinks.support.map((link) => (
                <li key={link.name}>
                  <a
                    href={link.href}
                    className="text-gray-400 hover:text-green-500 text-sm transition-colors duration-200"
                  >
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Legal Links */}
          <div>
            <h4 className="text-white font-semibold mb-4">Legal</h4>
            <ul className="space-y-3">
              {footerLinks.legal.map((link) => (
                <li key={link.name}>
                  <a
                    href={link.href}
                    className="text-gray-400 hover:text-green-500 text-sm transition-colors duration-200"
                  >
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-gray-800/50 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-gray-400 text-sm">
              © 2026 CapitalMint. All rights reserved.
            </p>
            <p className="text-gray-500 text-xs max-w-2xl text-center md:text-right">
              Risk Warning: Trading cryptocurrency involves significant risk and may not be suitable for all investors. This is a simulated trading environment. Past performance does not guarantee future results.
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
