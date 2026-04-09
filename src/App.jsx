import React from 'react';
import './App.css';

function App() {
  return (
    <div className="App">
      <header className="header">
        <nav className="nav">
          <div className="logo">个人主页</div>
          <ul className="nav-links">
            <li><a href="#about">关于我</a></li>
            <li><a href="#projects">项目</a></li>
            <li><a href="#contact">联系方式</a></li>
          </ul>
        </nav>
      </header>

      <section id="about" className="about">
        <div className="container">
          <h2>关于我</h2>
          <div className="about-content">
            <div className="about-text">
              <p>你好，我是一名前端开发工程师，热爱构建美观且功能强大的Web应用。</p>
              <p>我熟悉React、JavaScript、HTML、CSS等前端技术，并且不断学习新的技术栈。</p>
              <p>我喜欢解决问题，创造有价值的产品，并且乐于与团队合作。</p>
            </div>
            <div className="about-image">
              <img src="https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=professional%20developer%20portrait%20avatar&image_size=square" alt="个人头像" />
            </div>
          </div>
        </div>
      </section>

      <section id="projects" className="projects">
        <div className="container">
          <h2>我的项目</h2>
          <div className="projects-grid">
            <div className="project-card">
              <img src="https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=web%20application%20project%20screenshot&image_size=landscape_16_9" alt="项目1" />
              <h3>项目1</h3>
              <p>这是一个使用React构建的Web应用，具有响应式设计和良好的用户体验。</p>
            </div>
            <div className="project-card">
              <img src="https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=mobile%20app%20project%20screenshot&image_size=landscape_16_9" alt="项目2" />
              <h3>项目2</h3>
              <p>这是一个移动端应用，使用React Native开发，具有流畅的动画和交互效果。</p>
            </div>
            <div className="project-card">
              <img src="https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=portfolio%20website%20project%20screenshot&image_size=landscape_16_9" alt="项目3" />
              <h3>项目3</h3>
              <p>这是一个个人作品集网站，展示了我的项目和技能。</p>
            </div>
          </div>
        </div>
      </section>

      <section id="contact" className="contact">
        <div className="container">
          <h2>联系方式</h2>
          <div className="contact-info">
            <p>邮箱：example@example.com</p>
            <p>电话：123-4567-8910</p>
            <p>GitHub：<a href="https://github.com" target="_blank" rel="noopener noreferrer">github.com/username</a></p>
          </div>
        </div>
      </section>

      <footer className="footer">
        <div className="container">
          <p>© 2026 个人主页. 保留所有权利。</p>
        </div>
      </footer>
    </div>
  );
}

export default App;