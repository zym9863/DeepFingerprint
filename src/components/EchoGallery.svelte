<script lang="ts">
  import { publicFingerprints, userData, resonateWithFingerprint } from '../stores';
  import type { MemoryFingerprint } from '../types';
  import { format } from 'date-fns';
  
  let selectedEmotion = 'all';
  let resonatedIds = new Set<string>();
  
  $: filteredFingerprints = selectedEmotion === 'all' 
    ? $publicFingerprints 
    : $publicFingerprints.filter(f => f.emotion === selectedEmotion);
  
  $: {
    resonatedIds = new Set($userData.resonatedFingerprints);
  }
  
  function handleResonate(fingerprintId: string) {
    if (!resonatedIds.has(fingerprintId)) {
      resonateWithFingerprint(fingerprintId);
      resonatedIds = new Set([...resonatedIds, fingerprintId]);
    }
  }
  
  const emotionColors = {
    nostalgia: '#ffa726',
    regret: '#ef5350',
    longing: '#5c6bc0',
    bittersweet: '#8d6e63',
    melancholy: '#78909c'
  };
</script>

<div class="gallery-container">
  <div class="header">
    <h2>回音廊</h2>
    <p class="subtitle">每一个指纹都是一段真实的情感</p>
  </div>
  
  <div class="filter-bar">
    <button 
      class="filter-btn" 
      class:active={selectedEmotion === 'all'}
      on:click={() => selectedEmotion = 'all'}
    >
      全部
    </button>
    <button 
      class="filter-btn" 
      class:active={selectedEmotion === 'nostalgia'}
      on:click={() => selectedEmotion = 'nostalgia'}
    >
      🌅 怀旧
    </button>
    <button 
      class="filter-btn" 
      class:active={selectedEmotion === 'regret'}
      on:click={() => selectedEmotion = 'regret'}
    >
      💔 遗憾
    </button>
    <button 
      class="filter-btn" 
      class:active={selectedEmotion === 'longing'}
      on:click={() => selectedEmotion = 'longing'}
    >
      🌙 思念
    </button>
    <button 
      class="filter-btn" 
      class:active={selectedEmotion === 'bittersweet'}
      on:click={() => selectedEmotion = 'bittersweet'}
    >
      🍂 苦涩
    </button>
    <button 
      class="filter-btn" 
      class:active={selectedEmotion === 'melancholy'}
      on:click={() => selectedEmotion = 'melancholy'}
    >
      ☔ 忧郁
    </button>
  </div>
  
  <div class="fingerprints-grid">
    {#each filteredFingerprints as fingerprint (fingerprint.id)}
      <div class="fingerprint-card" style="border-top-color: {emotionColors[fingerprint.emotion]}">
        <div class="fingerprint-content">
          {fingerprint.content}
        </div>
        
        <div class="fingerprint-footer">
          <div class="fingerprint-meta">
            <span class="emotion-tag">
              {#if fingerprint.emotion === 'nostalgia'}🌅 怀旧
              {:else if fingerprint.emotion === 'regret'}💔 遗憾
              {:else if fingerprint.emotion === 'longing'}🌙 思念
              {:else if fingerprint.emotion === 'bittersweet'}🍂 苦涩
              {:else}☔ 忧郁{/if}
            </span>
            <span class="date">
              {format(fingerprint.createdAt, 'MM月dd日')}
            </span>
          </div>
          
          <div class="fingerprint-actions">
            <button 
              class="resonate-btn"
              class:resonated={resonatedIds.has(fingerprint.id)}
              on:click={() => handleResonate(fingerprint.id)}
              disabled={resonatedIds.has(fingerprint.id)}
            >
              <span class="heart-icon">
                {resonatedIds.has(fingerprint.id) ? '❤️' : '🤍'}
              </span>
              <span class="resonate-count">{fingerprint.resonances}</span>
            </button>
          </div>
        </div>
      </div>
    {/each}
  </div>
  
  {#if filteredFingerprints.length === 0}
    <div class="empty-state">
      <p>暂无相关的记忆指纹</p>
    </div>
  {/if}
</div>

<style>
  .gallery-container {
    max-width: 1200px;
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
  
  .filter-bar {
    display: flex;
    gap: 1rem;
    justify-content: center;
    flex-wrap: wrap;
    margin-bottom: 2rem;
  }
  
  .filter-btn {
    padding: 0.5rem 1rem;
    background: white;
    border: 2px solid #e0e0e0;
    border-radius: 2rem;
    color: #666;
    cursor: pointer;
    transition: all 0.3s ease;
    font-size: 0.95rem;
  }
  
  .filter-btn:hover {
    border-color: #667eea;
    color: #667eea;
  }
  
  .filter-btn.active {
    background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
    color: white;
    border-color: transparent;
  }
  
  .fingerprints-grid {
    display: grid;
    grid-template-columns: repeat(auto-fill, minmax(300px, 1fr));
    gap: 1.5rem;
  }
  
  .fingerprint-card {
    background: white;
    border-radius: 0.75rem;
    padding: 1.5rem;
    box-shadow: 0 4px 20px rgba(0, 0, 0, 0.08);
    border-top: 3px solid;
    transition: transform 0.3s ease, box-shadow 0.3s ease;
  }
  
  .fingerprint-card:hover {
    transform: translateY(-3px);
    box-shadow: 0 6px 25px rgba(0, 0, 0, 0.12);
  }
  
  .fingerprint-content {
    color: #444;
    line-height: 1.6;
    margin-bottom: 1rem;
    min-height: 80px;
  }
  
  .fingerprint-footer {
    border-top: 1px solid #f0f0f0;
    padding-top: 1rem;
  }
  
  .fingerprint-meta {
    display: flex;
    justify-content: space-between;
    align-items: center;
    margin-bottom: 0.75rem;
  }
  
  .emotion-tag {
    font-size: 0.9rem;
    color: #666;
  }
  
  .date {
    font-size: 0.85rem;
    color: #999;
  }
  
  .fingerprint-actions {
    display: flex;
    justify-content: flex-end;
  }
  
  .resonate-btn {
    display: flex;
    align-items: center;
    gap: 0.5rem;
    padding: 0.5rem 1rem;
    background: #f5f5f5;
    border: none;
    border-radius: 2rem;
    cursor: pointer;
    transition: all 0.3s ease;
  }
  
  .resonate-btn:hover:not(:disabled) {
    background: linear-gradient(135deg, #667eea15 0%, #764ba215 100%);
  }
  
  .resonate-btn.resonated {
    background: linear-gradient(135deg, #667eea15 0%, #764ba215 100%);
  }
  
  .resonate-btn:disabled {
    cursor: default;
  }
  
  .heart-icon {
    font-size: 1.1rem;
  }
  
  .resonate-count {
    color: #666;
    font-weight: 500;
  }
  
  .empty-state {
    text-align: center;
    padding: 4rem 2rem;
    color: #999;
  }
  
  @media (max-width: 768px) {
    .fingerprints-grid {
      grid-template-columns: 1fr;
    }
  }
</style>
