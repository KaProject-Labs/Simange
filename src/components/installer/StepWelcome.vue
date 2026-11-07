<template>
  <div class="space-y-6">
    <!-- Header with Simange Logo SVG -->
    <div class="text-center space-y-4">
      <div class="inline-block p-4 bg-[#0d111a] border border-[#1f293d] rounded-xl shadow-[0_0_25px_rgba(0,229,255,0.15)]">
        <img
          src="/simange-logo.svg"
          alt="Simange Logo"
          class="h-16 w-auto max-w-[320px] mx-auto object-contain"
        />
      </div>
      <div>
        <h2 class="text-2xl font-black tracking-wider text-white flex items-center justify-center gap-2">
          <span>SIMANGE INSTALLER</span>
          <span class="text-xs font-mono font-normal px-2 py-0.5 rounded bg-[#00e5ff]/10 text-[#00e5ff] border border-[#00e5ff]/30">v0.1.0</span>
        </h2>
        <p class="text-xs text-gray-400 font-mono mt-1">
          Cyberpunk Financial Market Simulator &amp; Exchange Engine
        </p>
      </div>
    </div>

    <!-- Description & Features Grid -->
    <div class="grid grid-cols-2 gap-3 text-xs">
      <div class="p-3 bg-[#0d131f] border border-[#1e293b] rounded-lg">
        <div class="text-[#00f796] font-bold mb-1 flex items-center gap-1.5">
          <span class="w-1.5 h-1.5 rounded-full bg-[#00f796] shadow-[0_0_6px_#00f796]"></span>
          Autonomous Market Engine
        </div>
        <p class="text-gray-400">
          Real-time order books, tick simulators, algorithmic trading bots, and breaking market events.
        </p>
      </div>
      <div class="p-3 bg-[#0d131f] border border-[#1e293b] rounded-lg">
        <div class="text-[#00e5ff] font-bold mb-1 flex items-center gap-1.5">
          <span class="w-1.5 h-1.5 rounded-full bg-[#00e5ff] shadow-[0_0_6px_#00e5ff]"></span>
          Cross-Platform Native
        </div>
        <p class="text-gray-400">
          Lightweight, high-performance desktop application for Linux and Windows powered by Tauri.
        </p>
      </div>
    </div>

    <!-- System Requirements Check -->
    <div class="p-3 bg-[#080c14] border border-[#1f293d] rounded-lg text-xs space-y-2">
      <div class="text-gray-400 font-semibold uppercase tracking-wider text-[11px] flex justify-between">
        <span>System Architecture &amp; Compatibility</span>
        <span class="text-[#00f796]">COMPATIBLE</span>
      </div>
      <div class="grid grid-cols-3 gap-2 text-gray-300 font-mono text-[11px]">
        <div class="bg-[#111827] px-2.5 py-1.5 rounded border border-[#1f2937]">
          <span class="text-gray-500">Platform:</span> Linux / Win (x64)
        </div>
        <div class="bg-[#111827] px-2.5 py-1.5 rounded border border-[#1f2937]">
          <span class="text-gray-500">Storage:</span> ~150 MB Required
        </div>
        <div class="bg-[#111827] px-2.5 py-1.5 rounded border border-[#1f2937]">
          <span class="text-gray-500">Memory:</span> 2 GB+ Recommended
        </div>
      </div>
    </div>

    <!-- Actions -->
    <div class="flex justify-end pt-2 border-t border-[#1f293d]">
      <button
        type="button"
        @click="$emit('next')"
        class="px-6 py-2.5 bg-gradient-to-r from-[#00b4d8] via-[#00e5ff] to-[#00f796] hover:opacity-95 text-[#080a0f] font-bold text-sm rounded-lg transition-all shadow-[0_0_15px_rgba(0,229,255,0.4)] flex items-center gap-2"
      >
        <span>Begin Setup</span>
        <span>→</span>
      </button>
    </div>
  </div>
</template>

<script setup lang="ts">
defineEmits<{
  (e: 'next'): void
}>()
</script>
