<script lang="ts">
  import { userData, userPublicFingerprints, userPrivateFingerprints } from '../stores';
  import { format } from 'date-fns';
  
  let activeTab: 'fingerprints' | 'letters' = 'fingerprints';
  let showPrivate = true;
  
  const emotionLabels = {
    nostalgia: '怀旧',
    regret: '遗憾',
    longing: '思念',
    bittersweet: '苦涩',
    melancholy: '忧郁'
  };
  
  const emotionEmojis = {
    nostalgia: '🌅',
    regret: '💔',
    longing: '🌙',
    bittersweet: '🍂',
    melancholy: '☔'
  };
</script>

<div class="traces-container">
  <div class="header">
    <h2>我的痕迹</h2>
    <p class="subtitle">那些深刻的指纹，永远烙印在心</p>
  </div>
  
  <div class="tabs">
    <button 
      class="tab-btn" 
      class:active={activeTab === 'fingerprints'}
      on:click={() => activeTab = 'fingerprints'}
    >
      记忆指纹 ({$userData.fingerprints.length})
    </button>
    <button 
      class="tab-btn" 
      class:active={activeTab === 'letters'}
      on:click={() => activeTab = 'letters'}
    >
      余温信件 ({$userData.letters.length})
    </button>
  </div>
  
  {#if activeTab === 'fingerprints'}
    <div class="content-section">
      <div class="section-header">
        <h3>我的指纹</h3>
        <label class="privacy-filter">
          <input type="checkbox" bind:checked={showPrivate} />
          显示私密指纹
        </label>
      </div>
      
      {#if showPrivate && $userPrivateFingerprints.length > 0}
        <div class="fingerprints-section">
          <h4 class="section-title">🔒 私密指纹</h4>
          <div class="fingerprints-list">
            {#each $userPrivateFingerprints as fingerprint}
              <div class="fingerprint-item private">
                <div class="fingerprint-header">
                  <span class="emotion-badge">
                    {emotionEmojis[fingerprint.emotion]} {emotionLabels[fingerprint.emotion]}
                  </span>
                  <span class="date">
                    {format(fingerprint.createdAt, 'yyyy年MM月dd日')}
                  </span>
                </div>
                <div class="fingerprint-content">
                  {fingerprint.content}
                </div>
              </div>
            {/each}
          </div>
        </div>
      {/if}
      
      {#if $userPublicFingerprints.length > 0}
        <div class="fingerprints-section">
          <h4 class="section-title">🌟 公开指纹</h4>
          <div class="fingerprints-list">
            {#each $userPublicFingerprints as fingerprint}
              <div class="fingerprint-item public">
                <div class="fingerprint-header">
                  <span class="emotion-badge">
                    {emotionEmojis[fingerprint.emotion]} {emotionLabels[fingerprint.emotion]}
                  </span>
                  <span class="date">
                    {format(fingerprint.createdAt, 'yyyy年MM月dd日')}
                  </span>
                </div>
                <div class="fingerprint-content">
                  {fingerprint.content}
                </div>
                <div class="fingerprint-stats">
                  <span>🤍 {fingerprint.resonances} 次共鸣</span>
                </div>
              </div>
            {/each}
          </div>
        </div>
      {/if}
      
      {#if $userData.fingerprints.length === 0}
        <div class="empty-state">
          <p>还没有留下任何指纹</p>
          <p class="empty-hint">去记录你的第一份记忆吧</p>
        </div>
      {/if}
    </div>
  {/if}
  
  {#if activeTab === 'letters'}
    <div class="content-section">
      <h3>我的信件</h3>
      
      {#if $userData.letters.length > 0}
        <div class="letters-list">
          {#each $userData.letters as letter}
            <div class="letter-item">
              <div class="letter-header">
                <span class="recipient">
                  致：{letter.recipient === 'past-self' ? '过去的自己' 
                      : letter.recipient === 'someone' ? '那个TA' 
                      : '未知的远方'}
                </span>
                <span class="date">
                  {format(letter.createdAt, 'yyyy年MM月dd日')}
                </span>
              </div>
              <div class="letter-preview">
                {letter.content.slice(0, 100)}{letter.content.length > 100 ? '...' : ''}
              </div>
              <div class="letter-emotion">
                心情：{letter.emotion === 'nostalgia' ? '怀念' 
                     : letter.emotion === 'regret' ? '遗憾'
                     : letter.emotion === 'longing' ? '思念'
                     : letter.emotion === 'bittersweet' ? '释然'
                     : '忧伤'}
              </div>
            </div>
          {/each}
        </div>
      {:else}
        <div class="empty-state">
          <p>还没有写过任何信件</p>
          <p class="empty-hint">给过去的自己写一封信吧</p>
        </div>
      {/if}
    </div>
  {/if}
  
  <div class="stats-summary">
    <div class="stat-card">
      <div class="stat-value">{$userData.fingerprints.length}</div>
      <div class="stat-label">份记忆</div>
    </div>
    <div class="stat-card">
      <div class="stat-value">{$userData.letters.length}</div>
      <div class="stat-label">封信件</div>
    </div>
    <div class="stat-card">
      <div class="stat-value">{$userData.resonatedFingerprints.length}</div>
      <div class="stat-label">次共鸣</div>
    </div>
  </div>
</div>

<style>
  .traces-container {
    max-width: 1000px;
    margin: 0 auto;
    padding: 2rem;
  }
  
  .header {
    text-align: center;
    margin-bottom: 2rem;
  }
  
  .header h2 {
    font-size: 2rem;
    color: #333;
    margin-bottom: 0.5rem;
  }
  
  .subtitle {
    color: #666;
    font-size: 1.1rem;
  }
  
  .tabs {
    display: flex;
    gap: 1rem;
    margin-bottom: 2rem;
    border-bottom: 2px solid #e0e0e0;
  }
  
  .tab-btn {
    padding: 1rem 1.5rem;
    background: transparent;
    border: none;
    color: #666;
    font-size: 1rem;
    cursor: pointer;
    position: relative;
    transition: color 0.3s ease;
  }
  
  .tab-btn:hover {
    color: #667eea;
  }
  
  .tab-btn.active {
    color: #667eea;
    font-weight: 500;
  }
  
  .tab-btn.active::after {
    content: '';
    position: absolute;
    bottom: -2px;
    left: 0;
    right: 0;
    height: 2px;
    background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  }
  
  .content-section {
    background: white;
    border-radius: 1rem;
    padding: 2rem;
    box-shadow: 0 4px 20px rgba(0, 0, 0, 0.08);
    margin-bottom: 2rem;
  }
  
  .section-header {
    display: flex;
    justify-content: space-between;
    align-items: center;
    margin-bottom: 1.5rem;
  }
  
  .section-header h3 {
    color: #333;
    font-size: 1.25rem;
  }
  
  .privacy-filter {
    display: flex;
    align-items: center;
    gap: 0.5rem;
    color: #666;
    cursor: pointer;
  }
  
  .fingerprints-section {
    margin-bottom: 2rem;
  }
  
  .section-title {
    color: #666;
    font-size: 1rem;
    margin-bottom: 1rem;
  }
  
  .fingerprints-list,
  .letters-list {
    display: flex;
    flex-direction: column;
    gap: 1rem;
  }
  
  .fingerprint-item,
  .letter-item {
    padding: 1.5rem;
    background: #f8f8f8;
    border-radius: 0.5rem;
    border-left: 3px solid #667eea;
  }
  
  .fingerprint-item.private {
    background: linear-gradient(135deg, #f5f5f5 0%, #fafafa 100%);
    border-left-color: #999;
  }
  
  .fingerprint-header,
  .letter-header {
    display: flex;
    justify-content: space-between;
    align-items: center;
    margin-bottom: 1rem;
  }
  
  .emotion-badge {
    padding: 0.25rem 0.75rem;
    background: linear-gradient(135deg, #667eea15 0%, #764ba215 100%);
    border-radius: 1rem;
    font-size: 0.9rem;
    color: #666;
  }
  
  .date {
    font-size: 0.85rem;
    color: #999;
  }
  
  .fingerprint-content,
  .letter-preview {
    color: #444;
    line-height: 1.6;
    margin-bottom: 1rem;
  }
  
  .fingerprint-stats {
    font-size: 0.9rem;
    color: #666;
  }
  
  .recipient {
    font-weight: 500;
    color: #667eea;
  }
  
  .letter-emotion {
    font-size: 0.9rem;
    color: #666;
  }
  
  .empty-state {
    text-align: center;
    padding: 3rem;
    color: #999;
  }
  
  .empty-hint {
    font-size: 0.9rem;
    margin-top: 0.5rem;
  }
  
  .stats-summary {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(150px, 1fr));
    gap: 1rem;
  }
  
  .stat-card {
    background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
    color: white;
    padding: 1.5rem;
    border-radius: 0.75rem;
    text-align: center;
  }
  
  .stat-value {
    font-size: 2rem;
    font-weight: 700;
    margin-bottom: 0.5rem;
  }
  
  .stat-label {
    font-size: 0.9rem;
    opacity: 0.9;
  }
  
  @media (max-width: 768px) {
    .stats-summary {
      grid-template-columns: 1fr;
    }
  }
</style>
