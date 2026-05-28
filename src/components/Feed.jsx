import React, { useState } from 'react';
import { Image, List, Smile, Calendar, MapPin, MessageCircle, Repeat2, Heart, Share, BarChart2 } from 'lucide-react';

const formatNumber = (num) => {
  if (num >= 1000000) {
    return (num / 1000000).toFixed(1) + 'M';
  }
  if (num >= 1000) {
    return (num / 1000).toFixed(1) + 'K';
  }
  return num;
};

const Feed = ({ posts, onNewPost, onLike, onRetweet }) => {
  const [tweetText, setTweetText] = useState('');

  const handleSubmit = () => {
    if (tweetText.trim()) {
      onNewPost(tweetText);
      setTweetText('');
    }
  };

  return (
    <div className="feed">
      <div className="feed-header">
        <div className="feed-header-tab active">For you</div>
        <div className="feed-header-tab">Following</div>
      </div>

      <div className="compose-box">
        <div className="avatar">
          <svg viewBox="0 0 24 24" width="24" height="24" fill="currentColor">
            <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm0 3c1.66 0 3 1.34 3 3s-1.34 3-3 3-3-1.34-3-3 1.34-3 3-3zm0 14.2c-2.5 0-4.71-1.28-6-3.22.03-1.99 4-3.08 6-3.08 1.99 0 5.97 1.09 6 3.08-1.29 1.94-3.5 3.22-6 3.22z"></path>
          </svg>
        </div>
        <div className="compose-content">
          <textarea
            className="compose-input"
            placeholder="What is happening?!"
            value={tweetText}
            onChange={(e) => setTweetText(e.target.value)}
          />
          <div className="compose-actions">
            <div className="action-icons">
              <Image size={20} />
              <List size={20} />
              <Smile size={20} />
              <Calendar size={20} />
              <MapPin size={20} />
            </div>
            <button 
              className="tweet-submit" 
              disabled={!tweetText.trim()}
              onClick={handleSubmit}
            >
              Post
            </button>
          </div>
        </div>
      </div>

      <div className="posts">
        {posts.map((post) => (
          <div className="post" key={post.id}>
            <div className="avatar">
               <svg viewBox="0 0 24 24" width="24" height="24" fill="currentColor">
                  <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm0 3c1.66 0 3 1.34 3 3s-1.34 3-3 3-3-1.34-3-3 1.34-3 3-3zm0 14.2c-2.5 0-4.71-1.28-6-3.22.03-1.99 4-3.08 6-3.08 1.99 0 5.97 1.09 6 3.08-1.29 1.94-3.5 3.22-6 3.22z"></path>
               </svg>
            </div>
            <div className="post-content">
              <div className="post-header">
                <span className="post-name">{post.name}</span>
                <span className="post-username">{post.username}</span>
                <span className="post-time">· {post.time}</span>
              </div>
              <div className="post-text">{post.text}</div>
              <div className="post-actions">
                <div className="post-action reply">
                  <div className="action-icon-wrapper">
                    <MessageCircle size={18} />
                  </div>
                  <span>{formatNumber(post.replies)}</span>
                </div>
                <div 
                  className={`post-action retweet ${post.isRetweeted ? 'retweeted' : ''}`}
                  onClick={(e) => { e.stopPropagation(); onRetweet(post.id); }}
                >
                  <div className="action-icon-wrapper">
                    <Repeat2 size={18} color={post.isRetweeted ? '#00ba7c' : 'currentColor'} />
                  </div>
                  <span style={{color: post.isRetweeted ? '#00ba7c' : 'inherit'}}>{formatNumber(post.retweets)}</span>
                </div>
                <div 
                  className={`post-action like ${post.isLiked ? 'liked' : ''}`}
                  onClick={(e) => { e.stopPropagation(); onLike(post.id); }}
                >
                  <div className="action-icon-wrapper">
                    <Heart size={18} fill={post.isLiked ? '#f91880' : 'none'} color={post.isLiked ? '#f91880' : 'currentColor'} />
                  </div>
                  <span>{formatNumber(post.likes)}</span>
                </div>
                <div className="post-action view">
                  <div className="action-icon-wrapper">
                    <BarChart2 size={18} />
                  </div>
                  <span>{formatNumber(Math.floor(post.likes * 12.5))}</span>
                </div>
                <div className="post-action share">
                  <div className="action-icon-wrapper">
                    <Share size={18} />
                  </div>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Feed;
