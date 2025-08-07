<script lang="ts">
  export let onNavigate: (view: string) => void;
</script>

<div class="home">
  <div class="hero">
    <h1 class="hero-title">深刻指纹</h1>
    <p class="hero-subtitle">留在每个爱过的人心房里的印记</p>
    <div class="hero-quote">
      "越仔细越疼，深刻的指纹<br/>
      留在每个爱过的人，心房里加温"
    </div>
  </div>
  
  <div class="features">
    <div class="feature-card" on:click={() => onNavigate('fingerprint')}>
      <div class="feature-icon">✍️</div>
      <h3 class="feature-title">记忆指纹</h3>
      <p class="feature-desc">
        写下那些差点的缘分，未曾言说的情感，或是忘不掉的人。
        每一份记忆都是独特的指纹，可以选择私密保存或匿名分享。
      </p>
      <button class="feature-btn">开始记录</button>
    </div>
    
    <div class="feature-card" on:click={() => onNavigate('letter')}>
      <div class="feature-icon">💌</div>
      <h3 class="feature-title">余温信箱</h3>
      <p class="feature-desc">
        给过去的自己或那个TA写一封永不寄出的信。
        系统会为你匹配情感相似的回音，让你知道你并不孤单。
      </p>
      <button class="feature-btn">写封信</button>
    </div>
    
    <div class="feature-card" on:click={() => onNavigate('echo')}>
      <div class="feature-icon">🌟</div>
      <h3 class="feature-title">回音廊</h3>
      <p class="feature-desc">
        在这里倾听他人的故事，找到共鸣。
        每一个指纹都是一段真实的情感，或许你会在这里找到自己的影子。
      </p>
      <button class="feature-btn">去倾听</button>
    </div>
  </div>
  
  <div class="stats">
    <div class="stat-item">
      <div class="stat-number">1,234</div>
      <div class="stat-label">份记忆被珍藏</div>
    </div>
    <div class="stat-item">
      <div class="stat-number">567</div>
      <div class="stat-label">封信在时光中沉淀</div>
    </div>
    <div class="stat-item">
      <div class="stat-number">8,901</div>
      <div class="stat-label">次情感共鸣</div>
    </div>
  </div>
</div>

<style>
  .home {
    max-width: 1200px;
    margin: 0 auto;
    padding: 2rem;
    animation: fadeInScale 0.6s ease-out;
  }
  
  .hero {
    text-align: center;
    padding: 5rem 2rem;
    background: linear-gradient(135deg, rgba(255, 255, 255, 0.9) 0%, rgba(255, 255, 255, 0.7) 100%);
    backdrop-filter: blur(10px);
    -webkit-backdrop-filter: blur(10px);
    border-radius: 2rem;
    margin-bottom: 3rem;
    box-shadow: 0 20px 40px rgba(0, 0, 0, 0.1);
    position: relative;
    overflow: hidden;
  }
  
  .hero::before {
    content: '';
    position: absolute;
    top: -50%;
    left: -50%;
    width: 200%;
    height: 200%;
    background: linear-gradient(45deg, 
      transparent 30%, 
      rgba(102, 126, 234, 0.1) 50%, 
      transparent 70%);
    animation: shimmer 3s infinite;
  }
  
  .hero-title {
    font-size: 3.5rem;
    font-weight: 800;
    background: linear-gradient(135deg, #667eea 0%, #764ba2 50%, #f093fb 100%);
    background-size: 200% 200%;
    animation: gradientShift 5s ease infinite;
    -webkit-background-clip: text;
    -webkit-text-fill-color: transparent;
    background-clip: text;
    margin-bottom: 1rem;
    letter-spacing: -1px;
    position: relative;
  }
  
  .hero-subtitle {
    font-size: 1.3rem;
    color: var(--text-secondary);
    margin-bottom: 2rem;
    font-weight: 400;
    opacity: 0;
    animation: fadeIn 0.8s ease-out 0.3s forwards;
  }
  
  .hero-quote {
    font-style: italic;
    color: var(--text-muted);
    line-height: 1.8;
    font-size: 1.15rem;
    max-width: 600px;
    margin: 0 auto;
    opacity: 0;
    animation: fadeIn 0.8s ease-out 0.5s forwards;
    position: relative;
    padding: 0 2rem;
  }
  
  .hero-quote::before,
  .hero-quote::after {
    content: '"';
    font-size: 3rem;
    color: rgba(102, 126, 234, 0.2);
    position: absolute;
    font-family: Georgia, serif;
  }
  
  .hero-quote::before {
    top: -1rem;
    left: 0;
  }
  
  .hero-quote::after {
    bottom: -2rem;
    right: 0;
    transform: rotate(180deg);
  }
  
  .features {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
    gap: 2rem;
    margin-bottom: 4rem;
  }
  
  .feature-card {
    background: linear-gradient(135deg, rgba(255, 255, 255, 0.95) 0%, rgba(255, 255, 255, 0.85) 100%);
    backdrop-filter: blur(10px);
    -webkit-backdrop-filter: blur(10px);
    border: 1px solid rgba(255, 255, 255, 0.5);
    border-radius: 1.5rem;
    padding: 2.5rem;
    box-shadow: 0 10px 30px rgba(0, 0, 0, 0.1);
    transition: all var(--transition-base);
    cursor: pointer;
    position: relative;
    overflow: hidden;
    opacity: 0;
    animation: fadeInScale 0.6s ease-out forwards;
  }
  
  .feature-card:nth-child(1) {
    animation-delay: 0.1s;
  }
  
  .feature-card:nth-child(2) {
    animation-delay: 0.2s;
  }
  
  .feature-card:nth-child(3) {
    animation-delay: 0.3s;
  }
  
  .feature-card::before {
    content: '';
    position: absolute;
    top: -2px;
    left: -2px;
    right: -2px;
    bottom: -2px;
    background: linear-gradient(135deg, #667eea, #764ba2, #f093fb);
    border-radius: 1.5rem;
    opacity: 0;
    transition: opacity var(--transition-base);
    z-index: -1;
  }
  
  .feature-card:hover {
    transform: translateY(-10px) scale(1.02);
    box-shadow: 0 20px 40px rgba(0, 0, 0, 0.15);
  }
  
  .feature-card:hover::before {
    opacity: 0.1;
  }
  
  .feature-icon {
    font-size: 3.5rem;
    margin-bottom: 1.5rem;
    display: inline-block;
    animation: float 3s ease-in-out infinite;
  }
  
  .feature-card:nth-child(2) .feature-icon {
    animation-delay: 1s;
  }
  
  .feature-card:nth-child(3) .feature-icon {
    animation-delay: 2s;
  }
  
  .feature-title {
    font-size: 1.6rem;
    font-weight: 700;
    background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
    -webkit-background-clip: text;
    -webkit-text-fill-color: transparent;
    background-clip: text;
    margin-bottom: 1rem;
  }
  
  .feature-desc {
    color: var(--text-secondary);
    line-height: 1.7;
    margin-bottom: 2rem;
    font-size: 1.05rem;
  }
  
  .feature-btn {
    background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
    color: white;
    border: none;
    padding: 0.9rem 2rem;
    border-radius: 2rem;
    font-size: 1rem;
    font-weight: 600;
    cursor: pointer;
    transition: all var(--transition-base);
    letter-spacing: 0.5px;
    box-shadow: 0 4px 15px rgba(102, 126, 234, 0.3);
  }
  
  .feature-btn:hover {
    transform: translateY(-2px);
    box-shadow: 0 6px 20px rgba(102, 126, 234, 0.4);
  }
  
  .feature-btn:active {
    transform: translateY(0);
  }
  
  .stats {
    display: flex;
    justify-content: space-around;
    padding: 3.5rem 2rem;
    background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
    background-size: 200% 200%;
    animation: gradientShift 10s ease infinite;
    border-radius: 2rem;
    color: white;
    box-shadow: 0 20px 40px rgba(102, 126, 234, 0.3);
    position: relative;
    overflow: hidden;
    opacity: 0;
    animation: fadeInScale 0.6s ease-out 0.5s forwards;
  }
  
  .stats::before {
    content: '';
    position: absolute;
    top: -50%;
    left: -50%;
    width: 200%;
    height: 200%;
    background: radial-gradient(circle, rgba(255, 255, 255, 0.1) 0%, transparent 70%);
    animation: float 15s ease-in-out infinite;
  }
  
  .stat-item {
    text-align: center;
    position: relative;
    z-index: 1;
    opacity: 0;
    animation: bounceIn 0.6s ease-out 0.8s forwards;
  }
  
  .stat-item:nth-child(2) {
    animation-delay: 0.9s;
  }
  
  .stat-item:nth-child(3) {
    animation-delay: 1s;
  }
  
  .stat-number {
    font-size: 3rem;
    font-weight: 800;
    margin-bottom: 0.5rem;
    text-shadow: 0 2px 10px rgba(0, 0, 0, 0.2);
    letter-spacing: -1px;
  }
  
  .stat-label {
    font-size: 1.1rem;
    opacity: 0.95;
    font-weight: 500;
    letter-spacing: 0.5px;
  }
  
  @media (max-width: 768px) {
    .hero-title {
      font-size: 2rem;
    }
    
    .features {
      grid-template-columns: 1fr;
      gap: 1.5rem;
    }
    
    .stats {
      flex-direction: column;
      gap: 2rem;
    }
  }
</style>
