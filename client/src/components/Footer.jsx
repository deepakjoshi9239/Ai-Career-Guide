import React from 'react';

// Clean SVG icons
const icons = {
  twitter: (
    <svg width="18" height="18" fill="currentColor" viewBox="0 0 24 24">
      <path d="M24 4.557a9.93 9.93 0 0 1-2.828.775A4.932 4.932 0 0 0 23.337 3.1a9.864 9.864 0 0 1-3.127 1.195A4.916 4.916 0 0 0 16.616 2c-2.72 0-4.924 2.206-4.924 4.924 0 .386.044.762.127 1.124C7.728 7.89 4.1 6.13 1.671 3.149c-.423.724-.666 1.562-.666 2.475 0 1.708.87 3.216 2.188 4.099a4.904 4.904 0 0 1-2.23-.616c-.054 2.281 1.581 4.415 3.949 4.89a4.936 4.936 0 0 1-2.224.084c.627 1.956 2.444 3.377 4.6 3.417A9.867 9.867 0 0 1 0 21.543a13.94 13.94 0 0 0 7.548 2.212c9.057 0 14.009-7.513 14.009-14.009 0-.213-.005-.425-.014-.636A10.012 10.012 0 0 0 24 4.557z"/>
    </svg>
  ),
  linkedin: (
    <svg width="18" height="18" fill="currentColor" viewBox="0 0 24 24">
      <path d="M19 0h-14c-2.76 0-5 2.24-5 5v14c0 2.76 2.24 5 5 5h14c2.76 0 5-2.24 5-5v-14c0-2.76-2.24-5-5-5zm-11 19h-3v-9h3v9zm-1.5-10.28c-.966 0-1.75-.784-1.75-1.75s.784-1.75 1.75-1.75 1.75.784 1.75 1.75-.784 1.75-1.75 1.75zm15.5 10.28h-3v-4.5c0-1.07-.02-2.44-1.5-2.44-1.5 0-1.73 1.17-1.73 2.36v4.58h-3v-9h2.89v1.23h.04c.4-.76 1.38-1.56 2.84-1.56 3.04 0 3.6 2 3.6 4.59v4.74z"/>
    </svg>
  ),
  github: (
    <svg width="18" height="18" fill="currentColor" viewBox="0 0 24 24">
      <path d="M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.387.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.416-4.042-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.084-.729.084-.729 1.205.084 1.84 1.236 1.84 1.236 1.07 1.834 2.809 1.304 3.495.997.108-.775.418-1.305.762-1.605-2.665-.305-5.466-1.334-5.466-5.931 0-1.31.469-2.381 1.236-3.221-.124-.303-.535-1.523.117-3.176 0 0 1.008-.322 3.301 1.23a11.52 11.52 0 0 1 3.003-.404c1.018.005 2.045.138 3.003.404 2.291-1.553 3.297-1.23 3.297-1.23.653 1.653.242 2.873.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.803 5.624-5.475 5.921.43.371.823 1.102.823 2.222 0 1.606-.014 2.898-.014 3.293 0 .322.216.694.825.576C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12"/>
    </svg>
  ),
  email: (
    <svg width="16" height="16" fill="currentColor" viewBox="0 0 24 24">
      <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/>
      <polyline points="22,6 12,13 2,6" stroke="currentColor" strokeWidth="2" fill="none"/>
    </svg>
  ),
  phone: (
    <svg width="16" height="16" fill="currentColor" viewBox="0 0 24 24">
      <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"/>
    </svg>
  ),
};

const navLinks = [
  { to: '/about', label: 'About' },
  { to: '/community', label: 'Community' },
  { to: '/learning-path', label: 'Learning Path' },
  { to: '/privacy', label: 'Privacy' },
  { to: '/terms', label: 'Terms' },
];

const Footer = () => {
  return (
    <footer className="relative bg-gradient-to-br from-indigo-900 via-purple-900 to-pink-900 text-white overflow-hidden">
      {/* Subtle background elements */}
      <div className="absolute inset-0 overflow-hidden opacity-30">
        <div className="absolute -top-20 -right-20 w-40 h-40 bg-gradient-to-br from-purple-400/30 to-pink-400/30 rounded-full blur-2xl animate-pulse"></div>
        <div className="absolute -bottom-20 -left-20 w-40 h-40 bg-gradient-to-br from-blue-400/30 to-purple-400/30 rounded-full blur-2xl animate-pulse" style={{animationDelay: '1s'}}></div>
      </div>

      <div className="relative z-10 max-w-6xl mx-auto px-6 py-8">
        {/* Main Footer Content */}
        <div className="flex flex-col md:flex-row items-center justify-between gap-8 mb-6">
          
          {/* Brand */}
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-gradient-to-br from-purple-500 to-pink-500 rounded-xl flex items-center justify-center shadow-lg">
              <span className="text-xl">🚀</span>
            </div>
            <div>
              <h2 className="text-xl font-bold bg-gradient-to-r from-purple-200 to-pink-200 bg-clip-text text-transparent">
                AI Career Guide
              </h2>
              <p className="text-purple-300 text-sm">Transform Your Future</p>
            </div>
          </div>

          {/* Navigation */}
          <nav className="flex flex-wrap gap-6 justify-center">
            {navLinks.map((link) => (
              <button
                key={link.to}
                className="text-purple-200 hover:text-white transition-colors duration-300 text-sm font-medium hover:scale-105 transform transition-transform"
              >
                {link.label}
              </button>
            ))}
          </nav>

          {/* Contact */}
          <div className="flex items-center gap-4">
            <a 
              href="mailto:info@aicareerguide.com"
              className="flex items-center gap-2 text-purple-200 hover:text-white transition-all duration-300 hover:scale-105 text-sm"
            >
              {icons.email}
              <span>Contact</span>
            </a>
            <a 
              href="tel:+1234567890"
              className="flex items-center gap-2 text-purple-200 hover:text-white transition-all duration-300 hover:scale-105 text-sm"
            >
              {icons.phone}
              <span>Support</span>
            </a>
          </div>
        </div>

        {/* Social Media */}
        <div className="flex items-center justify-center gap-4 mb-6">
          {[
            { name: 'Twitter', icon: icons.twitter, href: 'https://twitter.com/', color: 'hover:text-blue-400' },
            { name: 'LinkedIn', icon: icons.linkedin, href: 'https://linkedin.com/', color: 'hover:text-blue-300' },
            { name: 'GitHub', icon: icons.github, href: 'https://github.com/', color: 'hover:text-gray-300' },
          ].map((social) => (
            <a
              key={social.name}
              href={social.href}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={social.name}
              className={`p-2 rounded-lg bg-white/5 border border-white/20 text-purple-200 ${social.color} transition-all duration-300 hover:scale-110 hover:bg-white/10`}
            >
              {social.icon}
            </a>
          ))}
        </div>

        {/* Divider */}
        <div className="w-full h-px bg-gradient-to-r from-transparent via-white/20 to-transparent mb-6"></div>

        {/* Bottom */}
        <div className="flex flex-col md:flex-row items-center justify-between gap-4 text-sm">
          <p className="text-purple-200">
            © 2025 AI Career Guide. All rights reserved.
          </p>
          <div className="flex items-center gap-6 text-purple-300">
            <span className="hover:text-white cursor-pointer transition-colors duration-300">Privacy Policy</span>
            <span className="hover:text-white cursor-pointer transition-colors duration-300">Terms of Service</span>
          </div>
          <div className="flex items-center gap-2">
            <span className="text-purple-300">Made with</span>
            <span className="text-pink-400 animate-pulse">💜</span>
            <span className="text-purple-300">for AI learners</span>
          </div>
        </div>
      </div>

      <style>{`
        .backdrop-blur-sm {
          backdrop-filter: blur(4px);
        }
      `}</style>
    </footer>
  );
};

export default Footer;