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
  }
  
  .hero {
    text-align: center;
    padding: 4rem 0;
    background: linear-gradient(135deg, #667eea15 0%, #764ba215 100%);
    border-radius: 1rem;
    margin-bottom: 3rem;
  }
  
  .hero-title {
    font-size: 3rem;
    font-weight: 700;
    background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
    -webkit-background-clip: text;
    -webkit-text-fill-color: transparent;
    margin-bottom: 1rem;
  }
  
  .hero-subtitle {
    font-size: 1.25rem;
    color: #666;
    margin-bottom: 2rem;
  }
  
  .hero-quote {
    font-style: italic;
    color: #888;
    line-height: 1.8;
    font-size: 1.1rem;
  }
  
  .features {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
    gap: 2rem;
    margin-bottom: 4rem;
  }
  
  .feature-card {
    background: white;
    border-radius: 1rem;
    padding: 2rem;
    box-shadow: 0 4px 20px rgba(0, 0, 0, 0.08);
    transition: transform 0.3s ease, box-shadow 0.3s ease;
    cursor: pointer;
  }
  
  .feature-card:hover {
    transform: translateY(-5px);
    box-shadow: 0 8px 30px rgba(0, 0, 0, 0.12);
  }
  
  .feature-icon {
    font-size: 3rem;
    margin-bottom: 1rem;
  }
  
  .feature-title {
    font-size: 1.5rem;
    font-weight: 600;
    color: #333;
    margin-bottom: 1rem;
  }
  
  .feature-desc {
    color: #666;
    line-height: 1.6;
    margin-bottom: 1.5rem;
  }
  
  .feature-btn {
    background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
    color: white;
    border: none;
    padding: 0.75rem 1.5rem;
    border-radius: 0.5rem;
    font-size: 1rem;
    cursor: pointer;
    transition: opacity 0.3s ease;
  }
  
  .feature-btn:hover {
    opacity: 0.9;
  }
  
  .stats {
    display: flex;
    justify-content: space-around;
    padding: 3rem;
    background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
    border-radius: 1rem;
    color: white;
  }
  
  .stat-item {
    text-align: center;
  }
  
  .stat-number {
    font-size: 2.5rem;
    font-weight: 700;
    margin-bottom: 0.5rem;
  }
  
  .stat-label {
    font-size: 1rem;
    opacity: 0.9;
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
