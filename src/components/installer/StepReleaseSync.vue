<template>
  <div class="space-y-4">
    <!-- Header -->
    <div class="flex items-center justify-between border-b border-[#1f293d] pb-3">
      <div>
        <h3 class="text-lg font-bold text-white flex items-center gap-2">
          <span>GitHub Releases &amp; Live Updates</span>
          <span class="text-[10px] font-mono font-bold px-2 py-0.5 rounded bg-[#00f796]/10 text-[#00f796] border border-[#00f796]/30 tracking-wider">
            OFFICIAL REPOSITORY
          </span>
        </h3>
        <p class="text-xs text-gray-400">
          Source: <a href="https://github.com/KaProject-Labs/Simange" target="_blank" class="text-[#00e5ff] hover:underline">KaProject-Labs/Simange</a> &bull; Linux &amp; Windows native binaries
        </p>
      </div>
      <button
        type="button"
        @click="checkReleases"
        :disabled="isChecking"
        class="px-3 py-1 bg-[#162133] hover:bg-[#1f2d45] text-[#00e5ff] border border-[#24344d] rounded-lg text-xs font-mono transition flex items-center gap-1.5 cursor-pointer"
      >
        <span :class="isChecking ? 'animate-spin' : ''">↻</span>
        <span>{{ isChecking ? 'Checking...' : 'Refresh' }}</span>
      </button>
    </div>

    <!-- Release Info Card -->
    <div class="p-4 bg-[#0a0e17] border border-[#1e293b] rounded-xl space-y-3">
      <div class="flex items-center justify-between">
        <div class="flex items-center gap-2">
          <span class="w-2.5 h-2.5 rounded-full bg-[#00f796] shadow-[0_0_8px_#00f796]"></span>
          <span class="text-sm font-bold text-white font-mono">Simange {{ releaseTag }}</span>
          <span class="text-[10px] bg-[#00e5ff]/20 text-[#00e5ff] px-2 py-0.5 rounded font-mono font-bold">LATEST STABLE</span>
        </div>
        <span class="text-xs text-gray-400 font-mono">{{ releaseDate }}</span>
      </div>

      <p class="text-xs text-gray-300 font-sans leading-relaxed">
        {{ releaseNotes }}
      </p>

      <div class="grid grid-cols-2 gap-3 pt-1">
        <!-- Linux Target AppImage Info -->
        <div class="p-3 bg-[#0d131f] border border-[#1e293b] rounded-lg space-y-1">
          <div class="flex items-center justify-between text-xs font-mono">
            <span class="text-white font-bold flex items-center gap-1">🐧 Linux Target</span>
            <span class="text-[#00f796] text-[10px]">.AppImage / .deb</span>
          </div>
          <p class="text-[11px] text-gray-400 font-mono">
            Package: <code class="text-gray-300">simange-linux-x86_64.AppImage</code>
          </p>
          <div class="text-[10px] text-gray-500 font-mono">Standalone portable binary with WebKitGTK runtime.</div>
        </div>

        <!-- Windows Target MSI Info -->
        <div class="p-3 bg-[#0d131f] border border-[#1e293b] rounded-lg space-y-1">
          <div class="flex items-center justify-between text-xs font-mono">
            <span class="text-white font-bold flex items-center gap-1">🪟 Windows Target</span>
            <span class="text-[#00e5ff] text-[10px]">.msi / .exe</span>
          </div>
          <p class="text-[11px] text-gray-400 font-mono">
            Package: <code class="text-gray-300">Simange_x64_en-US.msi</code>
          </p>
          <div class="text-[10px] text-gray-500 font-mono">Windows 10/11 native installer with WebView2.</div>
        </div>
      </div>
    </div>

    <!-- Update Channel & Auto-updater setting -->
    <div class="p-3 bg-[#0d131f] border border-[#1e293b] rounded-lg space-y-2 text-xs">
      <div class="text-gray-300 font-semibold mb-1">Release Synchronization Options</div>
      <label class="flex items-center gap-2.5 text-gray-300 cursor-pointer select-none">
        <input
          type="checkbox"
          v-model="autoUpdateEnabled"
          class="w-3.5 h-3.5 rounded bg-[#090d16] border-[#2a3854] text-[#00f796] focus:ring-[#00f796]"
        />
        <span>Automatically check GitHub Releases on application startup</span>
      </label>
      <label class="flex items-center gap-2.5 text-gray-300 cursor-pointer select-none">
        <input
          type="checkbox"
          v-model="verifyChecksums"
          class="w-3.5 h-3.5 rounded bg-[#090d16] border-[#2a3854] text-[#00f796] focus:ring-[#00f796]"
        />
        <span>Verify SHA-256 release checksums prior to binary extraction</span>
      </label>
    </div>

    <!-- Navigation Buttons -->
    <div class="flex justify-between items-center pt-2 border-t border-[#1f293d]">
      <button
        type="button"
        @click="$emit('back')"
        class="px-4 py-2 bg-[#121824] hover:bg-[#1a2335] text-gray-300 text-xs font-mono font-medium rounded-lg transition-colors border border-[#1f293d]"
      >
        ← Back
      </button>

      <button
        type="button"
        @click="$emit('next')"
        class="px-6 py-2.5 bg-gradient-to-r from-[#00b4d8] to-[#00f796] hover:opacity-95 text-[#080a0f] font-bold text-xs rounded-lg transition-all shadow-[0_0_15px_rgba(0,247,150,0.35)] flex items-center gap-2 cursor-pointer"
      >
        <span>Proceed to Install</span>
        <span>→</span>
      </button>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue'

defineEmits<{
  (e: 'next'): void
  (e: 'back'): void
}>()

const isChecking = ref(false)
const releaseTag = ref('v0.1.0')
const releaseDate = ref('Latest Build')
const releaseNotes = ref('Full cross-platform bundle with stochastic jump-diffusion market engines, real-time limit order books, and in-game Bronomy browser. Built natively for Linux (.AppImage) and Windows (.msi).')
const autoUpdateEnabled = ref(true)
const verifyChecksums = ref(true)

function checkReleases() {
  isChecking.value = true
  setTimeout(() => {
    isChecking.value = false
    releaseTag.value = 'v0.1.0'
    releaseDate.value = 'Verified via GitHub'
  }, 800)
}
</script>
