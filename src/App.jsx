import React, { useState } from 'react';
import Sidebar from './components/Sidebar';
import Feed from './components/Feed';
import RightSidebar from './components/RightSidebar';
import './index.css';

function App() {
  const [posts, setPosts] = useState([
    {
      id: 1,
      name: 'Elon Musk',
      username: '@elonmusk',
      time: '2h',
      text: 'Just testing the new algorithm...',
      likes: 154230,
      retweets: 24100,
      replies: 12400,
      isLiked: false,
      isRetweeted: false
    },
    {
      id: 2,
      name: 'React',
      username: '@reactjs',
      time: '4h',
      text: 'React 19 is now available in Beta! 🚀',
      likes: 45000,
      retweets: 12000,
      replies: 1500,
      isLiked: true,
      isRetweeted: false
    }
  ]);

  const handleNewPost = (text) => {
    const newPost = {
      id: Date.now(),
      name: 'User',
      username: '@user',
      time: '1s',
      text: text,
      likes: 0,
      retweets: 0,
      replies: 0,
      isLiked: false,
      isRetweeted: false
    };
    setPosts([newPost, ...posts]);
  };

  const handleLike = (id) => {
    setPosts(posts.map(post => {
      if (post.id === id) {
        return {
          ...post,
          isLiked: !post.isLiked,
          likes: post.isLiked ? post.likes - 1 : post.likes + 1
        };
      }
      return post;
    }));
  };

  const handleRetweet = (id) => {
    setPosts(posts.map(post => {
      if (post.id === id) {
        return {
          ...post,
          isRetweeted: !post.isRetweeted,
          retweets: post.isRetweeted ? post.retweets - 1 : post.retweets + 1
        };
      }
      return post;
    }));
  };

  return (
    <div className="layout">
      <Sidebar />
      <Feed posts={posts} onNewPost={handleNewPost} onLike={handleLike} onRetweet={handleRetweet} />
      <RightSidebar />
    </div>
  );
}

export default App;
