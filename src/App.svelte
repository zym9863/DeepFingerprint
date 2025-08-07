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
  }
  
  .main-content {
    padding-top: 2rem;
    padding-bottom: 4rem;
  }
</style>
