<script lang="ts">
  import { addLetter } from '../stores';
  import type { EchoLetter, MemoryFingerprint } from '../types';
  import { format } from 'date-fns';
  
  let recipient: EchoLetter['recipient'] = 'past-self';
  let content = '';
  let emotion = 'nostalgia';
  let showLetter = false;
  let showEchoes = false;
  let matchedFingerprints: MemoryFingerprint[] = [];
  
  const recipientLabels = {
    'past-self': '过去的自己',
    'someone': '那个TA',
    'unknown': '未知的远方'
  };
  
  function handleSend() {
    if (content.trim()) {
      const matches = addLetter(recipient, content, emotion);
      matchedFingerprints = matches;
      
      // 显示信件已寄出
      showLetter = true;
      setTimeout(() => {
        showLetter = false;
        showEchoes = true;
      }, 2000);
      
      // 重置表单
      setTimeout(() => {
        content = '';
        recipient = 'past-self';
        emotion = 'nostalgia';
        showEchoes = false;
        matchedFingerprints = [];
      }, 10000);
    }
  }
  
  function closeEchoes() {
    showEchoes = false;
    matchedFingerprints = [];
    content = '';
    recipient = 'past-self';
    emotion = 'nostalgia';
  }
</script>

<div class="mailbox-container">
  <div class="header">
    <h2>余温信箱</h2>
    <p class="subtitle">寄给过去，却永不寄出的信</p>
  </div>
  
  {#if !showLetter && !showEchoes}
    <div class="letter-form">
      <div class="form-group">
        <label>收信人</label>
        <div class="recipient-selector">
          {#each Object.entries(recipientLabels) as [value, label]}
            <label class="recipient-option" class:selected={recipient === value}>
              <input
                type="radio"
                bind:group={recipient}
                value={value}
                hidden
              />
              <span class="recipient-icon">
                {#if value === 'past-self'}👤
                {:else if value === 'someone'}💕
                {:else}🌌{/if}
              </span>
              <span class="recipient-label">{label}</span>
            </label>
          {/each}
        </div>
      </div>
      
      <div class="form-group">
        <label for="letter-content">写下你想说的话</label>
        <div class="letter-paper">
          <div class="letter-header">
            亲爱的{recipientLabels[recipient]}：
          </div>
          <textarea
            id="letter-content"
            bind:value={content}
            placeholder="那些以为成熟需要不诚恳而压抑的情感..."
            rows="12"
          ></textarea>
          <div class="letter-footer">
            <div class="signature">来自余温中的我</div>
            <div class="date">{format(new Date(), 'yyyy年MM月dd日')}</div>
          </div>
        </div>
      </div>
      
      <div class="form-group">
        <label>此刻的心情</label>
        <select bind:value={emotion} class="emotion-select">
          <option value="nostalgia">怀念</option>
          <option value="regret">遗憾</option>
          <option value="longing">思念</option>
          <option value="bittersweet">释然</option>
          <option value="melancholy">忧伤</option>
        </select>
      </div>
      
      <button 
        class="send-btn"
        on:click={handleSend}
        disabled={!content.trim()}
      >
        <span class="btn-icon">📮</span>
        寄出信件
      </button>
    </div>
  {/if}
  
  {#if showLetter}
    <div class="letter-sent">
      <div class="envelope">
        <div class="envelope-flap"></div>
        <div class="envelope-body">
          <div class="stamp">💌</div>
        </div>
      </div>
      <p class="sent-message">信件已寄往时光深处...</p>
    </div>
  {/if}
  
  {#if showEchoes}
    <div class="echo-response">
      <h3>来自回音廊的共鸣</h3>
      <p class="echo-intro">你并不孤单，这里有相似的灵魂...</p>
      
      <div class="echo-cards">
        {#each matchedFingerprints as fingerprint}
          <div class="echo-card">
            <div class="echo-content">
              {fingerprint.content}
            </div>
            <div class="echo-meta">
              <span class="echo-emotion">
                {#if fingerprint.emotion === 'nostalgia'}🌅 怀旧
                {:else if fingerprint.emotion === 'regret'}💔 遗憾
                {:else if fingerprint.emotion === 'longing'}🌙 思念
                {:else if fingerprint.emotion === 'bittersweet'}🍂 苦涩
                {:else}☔ 忧郁{/if}
              </span>
              <span class="echo-resonance">🤍 {fingerprint.resonances} 次共鸣</span>
            </div>
          </div>
        {/each}
      </div>
      
      <button class="close-btn" on:click={closeEchoes}>
        写下一封信
      </button>
    </div>
  {/if}
</div>

<style>
  .mailbox-container {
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
  
  .letter-form {
    background: white;
    border-radius: 1rem;
    padding: 2rem;
    box-shadow: 0 4px 20px rgba(0, 0, 0, 0.08);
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
  
  .recipient-selector {
    display: flex;
    gap: 1rem;
    flex-wrap: wrap;
  }
  
  .recipient-option {
    display: flex;
    align-items: center;
    gap: 0.5rem;
    padding: 0.75rem 1.25rem;
    border: 2px solid #e0e0e0;
    border-radius: 0.5rem;
    cursor: pointer;
    transition: all 0.3s ease;
  }
  
  .recipient-option:hover {
    border-color: #667eea;
  }
  
  .recipient-option.selected {
    border-color: #667eea;
    background: linear-gradient(135deg, #667eea15 0%, #764ba215 100%);
  }
  
  .recipient-icon {
    font-size: 1.25rem;
  }
  
  .letter-paper {
    background: linear-gradient(to bottom, #fff 95%, #f0f0f0 100%);
    border: 1px solid #e0e0e0;
    border-radius: 0.5rem;
    padding: 1.5rem;
    box-shadow: 0 2px 10px rgba(0, 0, 0, 0.05);
  }
  
  .letter-header {
    font-style: italic;
    color: #666;
    margin-bottom: 1rem;
  }
  
  .letter-paper textarea {
    width: 100%;
    border: none;
    background: transparent;
    font-size: 1rem;
    line-height: 1.8;
    resize: vertical;
    outline: none;
  }
  
  .letter-footer {
    display: flex;
    justify-content: space-between;
    margin-top: 1rem;
    padding-top: 1rem;
    border-top: 1px solid #e0e0e0;
  }
  
  .signature {
    font-style: italic;
    color: #666;
  }
  
  .date {
    color: #999;
    font-size: 0.9rem;
  }
  
  .emotion-select {
    width: 100%;
    padding: 0.75rem;
    border: 2px solid #e0e0e0;
    border-radius: 0.5rem;
    font-size: 1rem;
    transition: border-color 0.3s ease;
  }
  
  .emotion-select:focus {
    outline: none;
    border-color: #667eea;
  }
  
  .send-btn {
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
    display: flex;
    align-items: center;
    justify-content: center;
    gap: 0.5rem;
  }
  
  .send-btn:hover:not(:disabled) {
    opacity: 0.9;
  }
  
  .send-btn:disabled {
    opacity: 0.5;
    cursor: not-allowed;
  }
  
  .btn-icon {
    font-size: 1.25rem;
  }
  
  .letter-sent {
    display: flex;
    flex-direction: column;
    align-items: center;
    padding: 4rem 2rem;
    background: white;
    border-radius: 1rem;
    box-shadow: 0 4px 20px rgba(0, 0, 0, 0.08);
  }
  
  .envelope {
    position: relative;
    width: 200px;
    height: 120px;
    margin-bottom: 2rem;
    animation: float 2s ease-in-out infinite;
  }
  
  .envelope-flap {
    position: absolute;
    top: 0;
    width: 0;
    height: 0;
    border-left: 100px solid transparent;
    border-right: 100px solid transparent;
    border-top: 60px solid #f0f0f0;
  }
  
  .envelope-body {
    position: absolute;
    bottom: 0;
    width: 200px;
    height: 100px;
    background: #fff;
    border: 2px solid #e0e0e0;
    display: flex;
    align-items: center;
    justify-content: center;
  }
  
  .stamp {
    font-size: 2rem;
  }
  
  @keyframes float {
    0%, 100% {
      transform: translateY(0);
    }
    50% {
      transform: translateY(-10px);
    }
  }
  
  .sent-message {
    color: #666;
    font-size: 1.1rem;
    font-style: italic;
  }
  
  .echo-response {
    background: white;
    border-radius: 1rem;
    padding: 2rem;
    box-shadow: 0 4px 20px rgba(0, 0, 0, 0.08);
  }
  
  .echo-response h3 {
    color: #333;
    margin-bottom: 0.5rem;
  }
  
  .echo-intro {
    color: #666;
    margin-bottom: 1.5rem;
  }
  
  .echo-cards {
    display: flex;
    flex-direction: column;
    gap: 1rem;
    margin-bottom: 2rem;
  }
  
  .echo-card {
    padding: 1.5rem;
    background: linear-gradient(135deg, #667eea08 0%, #764ba208 100%);
    border-radius: 0.5rem;
    border-left: 3px solid #667eea;
  }
  
  .echo-content {
    color: #444;
    line-height: 1.6;
    margin-bottom: 1rem;
  }
  
  .echo-meta {
    display: flex;
    justify-content: space-between;
    font-size: 0.9rem;
    color: #666;
  }
  
  .close-btn {
    width: 100%;
    padding: 1rem;
    background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
    color: white;
    border: none;
    border-radius: 0.5rem;
    font-size: 1rem;
    cursor: pointer;
    transition: opacity 0.3s ease;
  }
  
  .close-btn:hover {
    opacity: 0.9;
  }
</style>
