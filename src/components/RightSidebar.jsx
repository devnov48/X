import React from 'react';
import { Search, MoreHorizontal } from 'lucide-react';

const RightSidebar = () => {
  const trends = [
    { category: 'Technology · Trending', title: '#React19', stats: '125K posts' },
    { category: 'Sports · Trending', title: 'Champions League', stats: '2.1M posts' },
    { category: 'Trending in World', title: 'AI Revolution', stats: '542K posts' },
    { category: 'Entertainment · Trending', title: 'Dune: Part Two', stats: '89K posts' },
    { category: 'Finance · Trending', title: 'Bitcoin', stats: '310K posts' },
  ];

  return (
    <div className="right-sidebar">
      <div className="search-bar">
        <Search size={20} />
        <input type="text" placeholder="Search" />
      </div>

      <div className="trending-box">
        <h2 className="trending-header">What's happening</h2>
        {trends.map((trend, index) => (
          <div className="trending-item" key={index}>
            <div className="trending-category">
              <span>{trend.category}</span>
              <MoreHorizontal size={16} />
            </div>
            <div className="trending-title">{trend.title}</div>
            <div className="trending-stats">{trend.stats}</div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default RightSidebar;
