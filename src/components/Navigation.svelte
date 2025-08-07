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
    padding: 1rem 0;
    box-shadow: 0 2px 10px rgba(0, 0, 0, 0.1);
    position: sticky;
    top: 0;
    z-index: 100;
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
  }
  
  .brand-icon {
    font-size: 1.5rem;
  }
  
  .nav-links {
    display: flex;
    gap: 1rem;
  }
  
  .nav-link {
    background: transparent;
    border: none;
    color: rgba(255, 255, 255, 0.8);
    padding: 0.5rem 1rem;
    border-radius: 0.5rem;
    cursor: pointer;
    transition: all 0.3s ease;
    font-size: 0.95rem;
  }
  
  .nav-link:hover {
    background: rgba(255, 255, 255, 0.1);
    color: white;
  }
  
  .nav-link.active {
    background: rgba(255, 255, 255, 0.2);
    color: white;
    font-weight: 500;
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
