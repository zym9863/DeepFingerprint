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
    animation: fadeInScale 0.6s ease-out;
  }
  
  .header {
    text-align: center;
    margin-bottom: 3rem;
    opacity: 0;
    animation: fadeIn 0.6s ease-out forwards;
  }
  
  .header h2 {
    font-size: 2.5rem;
    font-weight: 800;
    background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
    -webkit-background-clip: text;
    -webkit-text-fill-color: transparent;
    background-clip: text;
    margin-bottom: 0.5rem;
  }
  
  .subtitle {
    color: var(--text-secondary);
    font-size: 1.2rem;
    font-weight: 400;
  }
  
  .form-card {
    background: linear-gradient(135deg, rgba(255, 255, 255, 0.95) 0%, rgba(255, 255, 255, 0.85) 100%);
    backdrop-filter: blur(10px);
    -webkit-backdrop-filter: blur(10px);
    border: 1px solid rgba(255, 255, 255, 0.5);
    border-radius: 1.5rem;
    padding: 2.5rem;
    box-shadow: 0 15px 35px rgba(0, 0, 0, 0.1);
    margin-bottom: 2rem;
    opacity: 0;
    animation: fadeInScale 0.6s ease-out 0.2s forwards;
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
    padding: 1.2rem;
    border: 2px solid var(--border-color);
    border-radius: 1rem;
    font-size: 1.05rem;
    resize: vertical;
    transition: all var(--transition-base);
    background: rgba(255, 255, 255, 0.5);
    backdrop-filter: blur(5px);
    -webkit-backdrop-filter: blur(5px);
  }
  
  textarea:focus {
    outline: none;
    border-color: var(--primary-color);
    background: rgba(255, 255, 255, 0.8);
    box-shadow: 0 0 0 4px rgba(102, 126, 234, 0.1);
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
    padding: 1.2rem;
    border: 2px solid var(--border-color);
    border-radius: 1rem;
    cursor: pointer;
    transition: all var(--transition-base);
    background: rgba(255, 255, 255, 0.5);
    position: relative;
    overflow: hidden;
  }
  
  .emotion-option::before {
    content: '';
    position: absolute;
    top: 0;
    left: 0;
    right: 0;
    bottom: 0;
    background: linear-gradient(135deg, var(--primary-color), var(--secondary-color));
    opacity: 0;
    transition: opacity var(--transition-base);
  }
  
  .emotion-option:hover {
    border-color: var(--primary-color);
    transform: translateY(-5px) scale(1.05);
    box-shadow: 0 10px 25px rgba(102, 126, 234, 0.2);
  }
  
  .emotion-option:hover::before {
    opacity: 0.05;
  }
  
  .emotion-option.selected {
    border-color: var(--primary-color);
    background: linear-gradient(135deg, rgba(102, 126, 234, 0.1) 0%, rgba(118, 75, 162, 0.1) 100%);
    transform: scale(1.05);
    box-shadow: 0 5px 20px rgba(102, 126, 234, 0.25);
  }
  
  .emotion-emoji {
    font-size: 2rem;
    margin-bottom: 0.5rem;
    position: relative;
    z-index: 1;
    transition: transform var(--transition-base);
  }
  
  .emotion-option:hover .emotion-emoji {
    transform: scale(1.2) rotate(5deg);
  }
  
  .emotion-label {
    font-size: 0.95rem;
    color: var(--text-secondary);
    font-weight: 600;
    position: relative;
    z-index: 1;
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
    padding: 1.2rem;
    background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
    background-size: 200% 200%;
    color: white;
    border: none;
    border-radius: 2rem;
    font-size: 1.15rem;
    font-weight: 600;
    cursor: pointer;
    transition: all var(--transition-base);
    letter-spacing: 0.5px;
    box-shadow: 0 5px 20px rgba(102, 126, 234, 0.3);
    position: relative;
    overflow: hidden;
  }
  
  .submit-btn::before {
    content: '✨';
    position: absolute;
    left: -30px;
    opacity: 0;
    transition: all 0.5s;
  }
  
  .submit-btn:hover:not(:disabled) {
    background-position: 100% 50%;
    transform: translateY(-2px);
    box-shadow: 0 8px 25px rgba(102, 126, 234, 0.4);
  }
  
  .submit-btn:hover:not(:disabled)::before {
    left: 20px;
    opacity: 1;
  }
  
  .submit-btn:active:not(:disabled) {
    transform: translateY(0);
  }
  
  .submit-btn:disabled {
    opacity: 0.5;
    cursor: not-allowed;
    background: linear-gradient(135deg, #ccc 0%, #999 100%);
  }
  
  .success-toast {
    position: fixed;
    top: 30px;
    right: 30px;
    background: linear-gradient(135deg, #56ab2f 0%, #a8e063 100%);
    color: white;
    padding: 1.2rem 2rem;
    border-radius: 2rem;
    box-shadow: 0 10px 30px rgba(86, 171, 47, 0.3);
    animation: slideInFromRight 0.5s cubic-bezier(0.68, -0.55, 0.265, 1.55);
    font-weight: 600;
    display: flex;
    align-items: center;
    gap: 0.5rem;
  }
  
  .inspiration {
    background: linear-gradient(135deg, rgba(255, 255, 255, 0.95) 0%, rgba(255, 255, 255, 0.85) 100%);
    backdrop-filter: blur(10px);
    -webkit-backdrop-filter: blur(10px);
    border: 1px solid rgba(255, 255, 255, 0.5);
    border-radius: 1.5rem;
    padding: 2.5rem;
    box-shadow: 0 15px 35px rgba(0, 0, 0, 0.1);
    opacity: 0;
    animation: fadeInScale 0.6s ease-out 0.4s forwards;
  }
  
  .inspiration h3 {
    font-size: 1.5rem;
    font-weight: 700;
    background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
    -webkit-background-clip: text;
    -webkit-text-fill-color: transparent;
    background-clip: text;
    margin-bottom: 1.5rem;
  }
  
  .prompts {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
    gap: 1rem;
  }
  
  .prompt {
    padding: 1.2rem;
    background: linear-gradient(135deg, rgba(102, 126, 234, 0.08) 0%, rgba(118, 75, 162, 0.08) 100%);
    border: 2px solid transparent;
    border-radius: 1rem;
    color: var(--text-secondary);
    font-style: italic;
    font-size: 1.05rem;
    transition: all var(--transition-base);
    cursor: pointer;
    position: relative;
    overflow: hidden;
  }
  
  .prompt::before {
    content: '💭';
    position: absolute;
    top: 0.5rem;
    right: 0.5rem;
    font-size: 1.2rem;
    opacity: 0.3;
    transition: all var(--transition-base);
  }
  
  .prompt:hover {
    border-color: var(--primary-color);
    transform: translateY(-3px);
    box-shadow: 0 8px 20px rgba(102, 126, 234, 0.15);
    background: linear-gradient(135deg, rgba(102, 126, 234, 0.15) 0%, rgba(118, 75, 162, 0.15) 100%);
  }
  
  .prompt:hover::before {
    opacity: 1;
    transform: scale(1.2);
  }
</style>
