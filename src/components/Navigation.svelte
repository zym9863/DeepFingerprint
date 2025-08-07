<script lang="ts">
  export let activeView: 'home' | 'fingerprint' | 'letter' | 'echo' | 'my';
</script>

<nav class="navigation">
  <div class="nav-container">
    <div class="nav-brand">
      <span class="brand-icon">🤍</span>
      <span class="brand-text">深刻指纹</span>
    </div>
    
    <div class="nav-links">
      <button 
        class="nav-link" 
        class:active={activeView === 'home'}
        on:click={() => activeView = 'home'}
      >
        首页
      </button>
      <button 
        class="nav-link" 
        class:active={activeView === 'fingerprint'}
        on:click={() => activeView = 'fingerprint'}
      >
        记忆指纹
      </button>
      <button 
        class="nav-link" 
        class:active={activeView === 'letter'}
        on:click={() => activeView = 'letter'}
      >
        余温信箱
      </button>
      <button 
        class="nav-link" 
        class:active={activeView === 'echo'}
        on:click={() => activeView = 'echo'}
      >
        回音廊
      </button>
      <button 
        class="nav-link" 
        class:active={activeView === 'my'}
        on:click={() => activeView = 'my'}
      >
        我的痕迹
      </button>
    </div>
  </div>
</nav>

<style>
  .navigation {
    background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
    background-size: 200% 200%;
    animation: gradientShift 10s ease infinite;
    padding: 1rem 0;
    box-shadow: 0 4px 20px rgba(0, 0, 0, 0.15);
    position: sticky;
    top: 0;
    z-index: 100;
    backdrop-filter: blur(10px);
    -webkit-backdrop-filter: blur(10px);
  }
  
  .nav-container {
    max-width: 1200px;
    margin: 0 auto;
    padding: 0 2rem;
    display: flex;
    justify-content: space-between;
    align-items: center;
  }
  
  .nav-brand {
    display: flex;
    align-items: center;
    gap: 0.5rem;
    color: white;
    font-size: 1.25rem;
    font-weight: 600;
    cursor: pointer;
    transition: transform var(--transition-base);
  }
  
  .nav-brand:hover {
    transform: scale(1.05);
  }
  
  .brand-icon {
    font-size: 1.5rem;
    animation: pulse 2s ease-in-out infinite;
  }
  
  .nav-links {
    display: flex;
    gap: 1rem;
  }
  
  .nav-link {
    background: transparent;
    border: 2px solid transparent;
    color: rgba(255, 255, 255, 0.9);
    padding: 0.6rem 1.2rem;
    border-radius: 2rem;
    cursor: pointer;
    transition: all var(--transition-base);
    font-size: 0.95rem;
    font-weight: 500;
    letter-spacing: 0.5px;
    position: relative;
    overflow: hidden;
  }
  
  .nav-link::after {
    content: '';
    position: absolute;
    top: 50%;
    left: 50%;
    width: 0;
    height: 0;
    border-radius: 50%;
    background: rgba(255, 255, 255, 0.2);
    transform: translate(-50%, -50%);
    transition: width 0.5s, height 0.5s;
  }
  
  .nav-link:hover {
    background: rgba(255, 255, 255, 0.15);
    border-color: rgba(255, 255, 255, 0.3);
    color: white;
    transform: translateY(-2px);
    box-shadow: 0 5px 15px rgba(0, 0, 0, 0.2);
  }
  
  .nav-link:hover::after {
    width: 100%;
    height: 100%;
  }
  
  .nav-link.active {
    background: rgba(255, 255, 255, 0.25);
    border-color: rgba(255, 255, 255, 0.4);
    color: white;
    font-weight: 600;
    box-shadow: 0 4px 15px rgba(0, 0, 0, 0.2);
  }
  
  @media (max-width: 768px) {
    .nav-container {
      flex-direction: column;
      gap: 1rem;
      padding: 0 1rem;
    }
    
    .nav-links {
      width: 100%;
      justify-content: space-around;
    }
    
    .nav-link {
      font-size: 0.85rem;
      padding: 0.4rem 0.6rem;
    }
  }
</style>
