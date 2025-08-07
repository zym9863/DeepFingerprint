<script lang="ts">
  import Navigation from './components/Navigation.svelte';
  import Home from './components/Home.svelte';
  import MemoryFingerprint from './components/MemoryFingerprint.svelte';
  import EchoMailbox from './components/EchoMailbox.svelte';
  import EchoGallery from './components/EchoGallery.svelte';
  import MyTraces from './components/MyTraces.svelte';
  
  let activeView: 'home' | 'fingerprint' | 'letter' | 'echo' | 'my' = 'home';
  
  function handleNavigate(view: string) {
    activeView = view as typeof activeView;
  }
</script>

<div class="app">
  <Navigation bind:activeView />
  
  <main class="main-content">
    {#if activeView === 'home'}
      <Home onNavigate={handleNavigate} />
    {:else if activeView === 'fingerprint'}
      <MemoryFingerprint />
    {:else if activeView === 'letter'}
      <EchoMailbox />
    {:else if activeView === 'echo'}
      <EchoGallery />
    {:else if activeView === 'my'}
      <MyTraces />
    {/if}
  </main>
</div>

<style>
  .app {
    min-height: 100vh;
    background: linear-gradient(135deg, #f5f7fa 0%, #c3cfe2 100%);
    position: relative;
    overflow-x: hidden;
  }
  
  .app::before {
    content: '';
    position: fixed;
    top: -50%;
    right: -50%;
    width: 200%;
    height: 200%;
    background: radial-gradient(circle, rgba(102, 126, 234, 0.05) 0%, transparent 70%);
    animation: float 20s ease-in-out infinite;
    pointer-events: none;
  }
  
  .app::after {
    content: '';
    position: fixed;
    bottom: -50%;
    left: -50%;
    width: 200%;
    height: 200%;
    background: radial-gradient(circle, rgba(118, 75, 162, 0.05) 0%, transparent 70%);
    animation: float 25s ease-in-out infinite reverse;
    pointer-events: none;
  }
  
  .main-content {
    padding-top: 2rem;
    padding-bottom: 4rem;
    position: relative;
    z-index: 1;
    animation: fadeIn 0.5s ease-out;
  }
</style>
