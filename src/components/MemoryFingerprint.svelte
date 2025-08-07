<script lang="ts">
  import { addFingerprint } from '../stores';
  import type { MemoryFingerprint } from '../types';
  
  let content = '';
  let emotion: MemoryFingerprint['emotion'] = 'nostalgia';
  let isPublic = false;
  let showSuccess = false;
  
  const emotionLabels = {
    nostalgia: '怀旧',
    regret: '遗憾',
    longing: '思念',
    bittersweet: '苦涩',
    melancholy: '忧郁'
  };
  
  function handleSubmit() {
    if (content.trim()) {
      addFingerprint(content, emotion, isPublic);
      
      // 显示成功提示
      showSuccess = true;
      setTimeout(() => {
        showSuccess = false;
      }, 3000);
      
      // 重置表单
      content = '';
      emotion = 'nostalgia';
      isPublic = false;
    }
  }
</script>

<div class="fingerprint-container">
  <div class="header">
    <h2>记忆指纹</h2>
    <p class="subtitle">将那些深刻的记忆封存成独特的指纹</p>
  </div>
  
  <div class="form-card">
    <div class="form-group">
      <label for="content">记下你的故事</label>
      <textarea
        id="content"
        bind:value={content}
        placeholder="写下那个差点的缘分，未曾言说的情感，或是忘不掉的人..."
        rows="8"
      ></textarea>
      <div class="char-count">{content.length} / 500</div>
    </div>
    
    <div class="form-group">
      <label>情感色彩</label>
      <div class="emotion-selector">
        {#each Object.entries(emotionLabels) as [value, label]}
          <label class="emotion-option" class:selected={emotion === value}>
            <input
              type="radio"
              bind:group={emotion}
              value={value}
              hidden
            />
            <span class="emotion-emoji">
              {#if value === 'nostalgia'}🌅
              {:else if value === 'regret'}💔
              {:else if value === 'longing'}🌙
              {:else if value === 'bittersweet'}🍂
              {:else}☔{/if}
            </span>
            <span class="emotion-label">{label}</span>
          </label>
        {/each}
      </div>
    </div>
    
    <div class="form-group">
      <label class="privacy-toggle">
        <input type="checkbox" bind:checked={isPublic} />
        <span class="toggle-slider"></span>
        <span class="toggle-label">
          {isPublic ? '分享到回音廊（匿名）' : '私密保存'}
        </span>
      </label>
      <p class="privacy-hint">
        {#if isPublic}
          你的故事将匿名分享，或许能与他人产生共鸣
        {:else}
          只有你能看到这份记忆
        {/if}
      </p>
    </div>
    
    <button 
      class="submit-btn" 
      on:click={handleSubmit}
      disabled={!content.trim()}
    >
      封存指纹
    </button>
  </div>
  
  {#if showSuccess}
    <div class="success-toast">
      ✨ 指纹已封存
    </div>
  {/if}
  
  <div class="inspiration">
    <h3>写作灵感</h3>
    <div class="prompts">
      <div class="prompt">如果能回到那一天...</div>
      <div class="prompt">有一个人，教会了我...</div>
      <div class="prompt">最遗憾的是...</div>
      <div class="prompt">我还记得那个...</div>
    </div>
  </div>
</div>

<style>
  .fingerprint-container {
    max-width: 800px;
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
  
  .form-card {
    background: white;
    border-radius: 1rem;
    padding: 2rem;
    box-shadow: 0 4px 20px rgba(0, 0, 0, 0.08);
    margin-bottom: 2rem;
  }
  
  .form-group {
    margin-bottom: 1.5rem;
  }
  
  .form-group label {
    display: block;
    font-weight: 500;
    color: #333;
    margin-bottom: 0.5rem;
  }
  
  textarea {
    width: 100%;
    padding: 1rem;
    border: 2px solid #e0e0e0;
    border-radius: 0.5rem;
    font-size: 1rem;
    resize: vertical;
    transition: border-color 0.3s ease;
  }
  
  textarea:focus {
    outline: none;
    border-color: #667eea;
  }
  
  .char-count {
    text-align: right;
    color: #999;
    font-size: 0.85rem;
    margin-top: 0.25rem;
  }
  
  .emotion-selector {
    display: flex;
    gap: 1rem;
    flex-wrap: wrap;
  }
  
  .emotion-option {
    display: flex;
    flex-direction: column;
    align-items: center;
    padding: 1rem;
    border: 2px solid #e0e0e0;
    border-radius: 0.5rem;
    cursor: pointer;
    transition: all 0.3s ease;
  }
  
  .emotion-option:hover {
    border-color: #667eea;
    transform: translateY(-2px);
  }
  
  .emotion-option.selected {
    border-color: #667eea;
    background: linear-gradient(135deg, #667eea15 0%, #764ba215 100%);
  }
  
  .emotion-emoji {
    font-size: 1.5rem;
    margin-bottom: 0.25rem;
  }
  
  .emotion-label {
    font-size: 0.9rem;
    color: #666;
  }
  
  .privacy-toggle {
    display: flex;
    align-items: center;
    gap: 1rem;
    cursor: pointer;
  }
  
  .toggle-slider {
    position: relative;
    width: 50px;
    height: 24px;
    background: #e0e0e0;
    border-radius: 12px;
    transition: background 0.3s ease;
  }
  
  .privacy-toggle input:checked + .toggle-slider {
    background: #667eea;
  }
  
  .toggle-slider::after {
    content: '';
    position: absolute;
    top: 2px;
    left: 2px;
    width: 20px;
    height: 20px;
    background: white;
    border-radius: 50%;
    transition: transform 0.3s ease;
  }
  
  .privacy-toggle input:checked + .toggle-slider::after {
    transform: translateX(26px);
  }
  
  .toggle-label {
    font-weight: 500;
    color: #333;
  }
  
  .privacy-hint {
    margin-top: 0.5rem;
    color: #666;
    font-size: 0.9rem;
  }
  
  .submit-btn {
    width: 100%;
    padding: 1rem;
    background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
    color: white;
    border: none;
    border-radius: 0.5rem;
    font-size: 1.1rem;
    font-weight: 500;
    cursor: pointer;
    transition: opacity 0.3s ease;
  }
  
  .submit-btn:hover:not(:disabled) {
    opacity: 0.9;
  }
  
  .submit-btn:disabled {
    opacity: 0.5;
    cursor: not-allowed;
  }
  
  .success-toast {
    position: fixed;
    top: 20px;
    right: 20px;
    background: #4caf50;
    color: white;
    padding: 1rem 1.5rem;
    border-radius: 0.5rem;
    box-shadow: 0 4px 20px rgba(0, 0, 0, 0.15);
    animation: slideIn 0.3s ease;
  }
  
  @keyframes slideIn {
    from {
      transform: translateX(100%);
      opacity: 0;
    }
    to {
      transform: translateX(0);
      opacity: 1;
    }
  }
  
  .inspiration {
    background: white;
    border-radius: 1rem;
    padding: 2rem;
    box-shadow: 0 4px 20px rgba(0, 0, 0, 0.08);
  }
  
  .inspiration h3 {
    color: #333;
    margin-bottom: 1rem;
  }
  
  .prompts {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
    gap: 1rem;
  }
  
  .prompt {
    padding: 1rem;
    background: linear-gradient(135deg, #667eea15 0%, #764ba215 100%);
    border-radius: 0.5rem;
    color: #666;
    font-style: italic;
  }
</style>
