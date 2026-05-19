import React from 'react';
import { Search, Calendar, User, ArrowRight } from 'lucide-react';
import './Blog.css';

const Blog = () => {
  const categories = ['Career Tips', 'Solutions', 'Work From Home', 'Business News'];
  
  const posts = [
    { id: 1, title: 'How To Create A Career Development Plan For Yourself', excerpt: 'Of course, you might be working from home but it’s still important to keep you from getting lost...', category: 'Career Tips', date: '28 Sep 2023', author: 'Emily Barnett', image: 'https://images.unsplash.com/photo-1499750310107-5fef28a66643?auto=format&fit=crop&w=800&q=80', featured: true },
    { id: 2, title: 'Working Multiple Remote Jobs: What You Need To Know', excerpt: 'Minimal mouse movements can help you stay focused on your work and reduce stress...', category: 'Work From Home', date: '15 Sep 2023', author: 'David Miller', image: 'https://images.unsplash.com/photo-1586281380349-632531db7ed4?auto=format&fit=crop&w=400&q=80' },
    { id: 3, title: 'The 10 Best Global Cities For Digital Nomads', excerpt: 'From Lisbon to Bali, these cities offer the best environment for remote workers...', category: 'Travel', date: '10 Sep 2023', author: 'Sarah Jenkins', image: 'https://images.unsplash.com/photo-1502602898657-3e91724ac995?auto=format&fit=crop&w=400&q=80' },
    { id: 4, title: 'How To Find A Motivating Conversation Tactfully', excerpt: 'Effective communication is the key to a successful career in any industry...', category: 'Solutions', date: '05 Sep 2023', author: 'Michael Brown', image: 'https://images.unsplash.com/photo-1522071823991-b96c7d57c48f?auto=format&fit=crop&w=400&q=80' },
  ];

  return (
    <div className="blog-page">
      <div className="container">
        {/* Blog Header */}
        <div className="blog-header text-center">
          <h1>Our <span className="highlight">Blog</span></h1>
          <p>Read the latest news and career tips from our experts</p>
          <div className="blog-search">
            <Search size={20} />
            <input type="text" placeholder="Search article name..." />
            <button className="btn btn-primary">Search</button>
          </div>
          <div className="blog-categories">
            <span>Suggested:</span>
            {categories.map(cat => <button key={cat} className="cat-chip">{cat}</button>)}
          </div>
        </div>

        {/* Featured Post */}
        <section className="featured-post">
          {posts.filter(p => p.featured).map(post => (
            <div key={post.id} className="featured-card">
              <div className="featured-image">
                <img src={post.image} alt={post.title} />
              </div>
              <div className="featured-content">
                <span className="badge badge-primary">{post.category}</span>
                <h2>{post.title}</h2>
                <p>{post.excerpt}</p>
                <div className="post-meta">
                  <div className="author">
                    <img src="https://i.pravatar.cc/100?u=emily" alt="Author" />
                    <span>{post.author}</span>
                  </div>
                  <div className="date">
                    <Calendar size={16} />
                    <span>{post.date}</span>
                  </div>
                </div>
                <button className="btn btn-outline">Read More <ArrowRight size={18} /></button>
              </div>
            </div>
          ))}
        </section>

        {/* Recent Articles */}
        <section className="recent-articles section-padding">
          <div className="section-header flex justify-between align-center">
            <h2>Recent <span className="highlight">Articles</span></h2>
            <button className="btn btn-outline">View all</button>
          </div>
          <div className="articles-grid">
            {posts.filter(p => !p.featured).map(post => (
              <div key={post.id} className="article-card">
                <div className="article-image">
                  <img src={post.image} alt={post.title} />
                </div>
                <div className="article-content">
                  <span className="cat-text">{post.category}</span>
                  <h3>{post.title}</h3>
                  <div className="post-meta">
                    <div className="date">
                      <Calendar size={14} />
                      <span>{post.date}</span>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Career Tips (Grid with images and green background) */}
        <section className="career-tips section-padding">
          <div className="section-header">
            <h2>Career <span className="highlight">Tips</span></h2>
            <p>Tips from search user from lately</p>
          </div>
          <div className="tips-list">
            {[1, 2, 3].map(i => (
              <div key={i} className="tip-row">
                <img src={`https://images.unsplash.com/photo-15${522071823991 + i}-b96c7d57c48f?auto=format&fit=crop&w=200&q=80`} alt="Tip" />
                <div className="tip-content">
                  <span className="date">14 May 2023 • Career Tips</span>
                  <h4>How To Explain Why You're Right For The Job</h4>
                  <p>Minimal mouse movements can help you stay focused on your work and reduce stress...</p>
                </div>
                <ArrowRight className="tip-arrow" size={24} />
              </div>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
};

export default Blog;
