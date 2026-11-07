<template>
  <div class="space-y-4">
    <!-- Header -->
    <div class="border-b border-[#1f293d] pb-3">
      <h3 class="text-lg font-bold text-white flex items-center gap-2">
        <span>{{ isFinished ? 'Installation Complete' : 'Executing Installation' }}</span>
      </h3>
      <p class="text-xs text-gray-400">
        {{ isFinished ? 'Simange has been successfully deployed and configured on your system.' : 'Unpacking application binaries, market assets, and local database engines.' }}
      </p>
    </div>

    <!-- Active Installation State -->
    <div v-if="!isFinished" class="space-y-4 py-2">
      <!-- Progress Bar -->
      <div class="space-y-1.5">
        <div class="flex justify-between text-xs font-mono">
          <span class="text-gray-300">{{ currentTask }}</span>
          <span class="text-[#00e5ff] font-bold">{{ progress }}%</span>
        </div>
        <div class="w-full h-3 bg-[#0d131f] border border-[#1f293d] rounded-full overflow-hidden p-0.5">
          <div
            class="h-full bg-gradient-to-r from-[#00b4d8] via-[#00e5ff] to-[#00f796] rounded-full transition-all duration-300 shadow-[0_0_10px_#00e5ff]"
            :style="{ width: `${progress}%` }"
          ></div>
        </div>
      </div>

      <!-- Live Terminal Log Box -->
      <div class="h-36 bg-[#06080e] border border-[#1e293b] rounded-lg p-3 font-mono text-[11px] text-gray-400 overflow-y-auto space-y-1 shadow-inner">
        <div v-for="(log, idx) in logs" :key="idx" class="flex gap-2">
          <span class="text-gray-600 select-none">&gt;</span>
          <span :class="idx === logs.length - 1 ? 'text-[#00f796]' : 'text-gray-400'">{{ log }}</span>
        </div>
      </div>

      <!-- Trigger button if not yet started -->
      <div v-if="!hasStarted" class="pt-2 flex justify-end">
        <button
          type="button"
          @click="startInstall"
          class="px-6 py-2.5 bg-gradient-to-r from-[#00b4d8] to-[#00f796] text-[#080a0f] font-bold text-xs rounded-lg transition-all shadow-[0_0_15px_rgba(0,247,150,0.35)] cursor-pointer"
        >
          Click to Install Now
        </button>
      </div>
    </div>

    <!-- Finished State -->
    <div v-else class="space-y-4 py-3">
      <div class="p-4 bg-emerald-950/20 border border-emerald-500/30 rounded-xl flex items-center gap-4">
        <div class="w-12 h-12 rounded-full bg-[#00f796]/20 border border-[#00f796]/40 flex items-center justify-center text-2xl text-[#00f796] shadow-[0_0_15px_rgba(0,247,150,0.3)]">
          ✓
        </div>
        <div>
          <h4 class="text-white font-bold text-sm">Simange Ready to Launch</h4>
          <p class="text-xs text-gray-400 font-mono mt-0.5">
            Binary shortcuts and exchange configurations are set up.
          </p>
        </div>
      </div>

      <div class="p-3 bg-[#0d131f] border border-[#1e293b] rounded-lg space-y-2 text-xs">
        <label class="flex items-center gap-2.5 text-gray-300 cursor-pointer select-none">
          <input
            type="checkbox"
            v-model="launchOnFinish"
            class="w-3.5 h-3.5 rounded bg-[#090d16] border-[#2a3854] text-[#00f796] focus:ring-[#00f796]"
          />
          <span>Launch Simange Terminal immediately</span>
        </label>
        <label class="flex items-center gap-2.5 text-gray-300 cursor-pointer select-none">
          <input
            type="checkbox"
            v-model="openDocs"
            class="w-3.5 h-3.5 rounded bg-[#090d16] border-[#2a3854] text-[#00f796] focus:ring-[#00f796]"
          />
          <span>Open Quickstart &amp; GPL-3.0 License details</span>
        </label>
      </div>
    </div>

    <!-- Navigation Buttons -->
    <div class="flex justify-between items-center pt-2 border-t border-[#1f293d]">
      <button
        v-if="!isFinished"
        type="button"
        :disabled="hasStarted && !isFinished"
        @click="$emit('back')"
        class="px-4 py-2 bg-[#121824] hover:bg-[#1a2335] text-gray-300 text-xs font-mono font-medium rounded-lg transition-colors border border-[#1f293d]"
        :class="hasStarted ? 'opacity-40 cursor-not-allowed' : ''"
      >
        ← Back
      </button>

      <div v-else></div>

      <button
        v-if="isFinished"
        type="button"
        @click="finish"
        class="px-6 py-2.5 bg-gradient-to-r from-[#00b4d8] to-[#00f796] text-[#080a0f] font-bold text-xs rounded-lg transition-all shadow-[0_0_15px_rgba(0,247,150,0.35)] cursor-pointer"
      >
        Finish &amp; Close
      </button>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted } from 'vue'

const emit = defineEmits<{
  (e: 'back'): void
  (e: 'finish'): void
}>()

const progress = ref(0)
const hasStarted = ref(false)
const isFinished = ref(false)
const currentTask = ref('Initializing installation...')
const launchOnFinish = ref(true)
const openDocs = ref(false)

const logs = ref<string[]>([
  'System target: x86_64 native architecture confirmed.',
  'Verifying package integrity checksums...',
])

const taskSteps = [
  { progress: 15, task: 'Checking GitHub Releases (KaProject-Labs/Simange)...', log: 'Connected to GitHub Releases API. Verified latest release tag v0.1.0.' },
  { progress: 30, task: 'Fetching cross-platform release binaries (.AppImage / .msi)...', log: 'Checksum verified: SHA256 integrity check passed for target architecture.' },
  { progress: 50, task: 'Extracting Simange Tauri application binaries...', log: 'Extracted simange-core executable and dynamic libraries.' },
  { progress: 70, task: 'Configuring local market SQLite database...', log: 'Database schema created for tick records and local balance store.' },
  { progress: 85, task: 'Writing system registry entries and desktop links...', log: 'Created desktop shortcut and system launcher registration.' },
  { progress: 100, task: 'Installation complete!', log: 'Simange verification succeeded (GPL-3.0).' },
]

function startInstall() {
  hasStarted.value = true
  let stepIndex = 0

  const interval = setInterval(() => {
    if (stepIndex < taskSteps.length) {
      const step = taskSteps[stepIndex]
      progress.value = step.progress
      currentTask.value = step.task
      logs.value.push(step.log)
      stepIndex++
    } else {
      clearInterval(interval)
      setTimeout(() => {
        isFinished.value = true
      }, 500)
    }
  }, 600)
}

function finish() {
  emit('finish')
  if (launchOnFinish.value) {
    // Navigate to main app
    window.location.href = window.location.pathname
  }
}

onMounted(() => {
  // Automatically kick off install animation when entering Step 5
  startInstall()
})
</script>
