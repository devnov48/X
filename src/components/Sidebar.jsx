import React from 'react';
import { Home, Search, Bell, Mail, Bookmark, User, MoreHorizontal, Feather } from 'lucide-react';

const Sidebar = () => {
  const navItems = [
    { icon: <Home size={28} />, label: 'Home', active: true },
    { icon: <Search size={28} />, label: 'Explore' },
    { icon: <Bell size={28} />, label: 'Notifications' },
    { icon: <Mail size={28} />, label: 'Messages' },
    { icon: <Bookmark size={28} />, label: 'Bookmarks' },
    { icon: <User size={28} />, label: 'Profile' },
    { icon: <MoreHorizontal size={28} />, label: 'More' },
  ];

  return (
    <div className="sidebar">
      <div className="logo">
        <svg viewBox="0 0 24 24" aria-hidden="true" fill="currentColor" width="30" height="30">
          <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 22.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"></path>
        </svg>
      </div>

      <nav className="nav-links">
        {navItems.map((item, index) => (
          <a href="#" key={index} className={`nav-item ${item.active ? 'active' : ''}`}>
            {item.icon}
            <span>{item.label}</span>
          </a>
        ))}
      </nav>

      <button className="post-button">
        <span className="post-button-text">Post</span>
        <Feather className="post-button-icon" size={24} />
      </button>
    </div>
  );
};

export default Sidebar;
