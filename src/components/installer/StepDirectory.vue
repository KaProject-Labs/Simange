<template>
  <div class="space-y-4">
    <!-- Header -->
    <div class="border-b border-[#1f293d] pb-3">
      <h3 class="text-lg font-bold text-white flex items-center gap-2">
        <span>Destination Directory &amp; Shortcuts</span>
      </h3>
      <p class="text-xs text-gray-400">
        Choose where Simange desktop application files and game engines will be installed.
      </p>
    </div>

    <!-- Platform Target Selector / Directory Input -->
    <div class="space-y-3">
      <div class="flex items-center justify-between text-xs font-mono">
        <span class="text-gray-300">Target Platform Preset:</span>
        <div class="flex gap-2">
          <button
            type="button"
            @click="setPreset('windows')"
            :class="preset === 'windows' ? 'bg-[#00e5ff]/20 text-[#00e5ff] border-[#00e5ff]/50' : 'bg-[#111827] text-gray-400 border-[#1f2937]'"
            class="px-2.5 py-1 rounded border text-[11px] font-semibold transition-all cursor-pointer"
          >
            Windows (x64)
          </button>
          <button
            type="button"
            @click="setPreset('linux')"
            :class="preset === 'linux' ? 'bg-[#00f796]/20 text-[#00f796] border-[#00f796]/50' : 'bg-[#111827] text-gray-400 border-[#1f2937]'"
            class="px-2.5 py-1 rounded border text-[11px] font-semibold transition-all cursor-pointer"
          >
            Preset: Linux (.AppImage / .deb)
          </button>
        </div>
      </div>

      <!-- AppImage Portable Note for Linux -->
      <div v-if="preset === 'linux'" class="p-3 bg-emerald-950/20 border border-emerald-500/30 rounded-lg text-xs font-mono text-emerald-200 flex items-start gap-2">
        <span class="text-[#00f796] font-bold">🐧</span>
        <div>
          <strong>Linux Distribution:</strong> Packaged as a standalone <strong>.AppImage</strong> with full WebKitGTK runtime support and <strong>.deb</strong> packages for Debian/Ubuntu environments.
        </div>
      </div>

      <!-- Path Input -->
      <div class="p-3 bg-[#0a0e17] border border-[#1e293b] rounded-lg space-y-2">
        <label class="block text-xs font-mono text-gray-400">Installation Folder:</label>
        <div class="flex gap-2">
          <input
            type="text"
            v-model="installPath"
            class="flex-1 bg-[#111827] border border-[#2a3854] rounded-lg px-3 py-2 text-xs font-mono text-white focus:outline-none focus:border-[#00e5ff]"
            placeholder="Installation path"
          />
          <button
            type="button"
            @click="resetDefault"
            class="px-3 py-2 bg-[#1b2438] hover:bg-[#25324d] text-gray-300 text-xs font-mono rounded-lg border border-[#2c3a59] transition-colors"
          >
            Default
          </button>
        </div>
        <p class="text-[11px] text-gray-500 font-mono">
          Required space: 148 MB &bull; Available disk space: > 25.0 GB
        </p>
      </div>

      <!-- Installation Options -->
      <div class="p-3 bg-[#0d131f] border border-[#1e293b] rounded-lg space-y-2.5 text-xs">
        <div class="text-gray-300 font-semibold mb-1">Shortcut &amp; Launch Options</div>
        <label class="flex items-center gap-2.5 text-gray-300 cursor-pointer select-none">
          <input
            type="checkbox"
            v-model="createDesktopShortcut"
            class="w-3.5 h-3.5 rounded bg-[#090d16] border-[#2a3854] text-[#00e5ff] focus:ring-[#00e5ff]"
          />
          <span>Create Desktop Shortcut (Simange Terminal)</span>
        </label>
        <label class="flex items-center gap-2.5 text-gray-300 cursor-pointer select-none">
          <input
            type="checkbox"
            v-model="createStartMenu"
            class="w-3.5 h-3.5 rounded bg-[#090d16] border-[#2a3854] text-[#00e5ff] focus:ring-[#00e5ff]"
          />
          <span>Add to System Applications Menu / Start Menu</span>
        </label>
        <label class="flex items-center gap-2.5 text-gray-300 cursor-pointer select-none">
          <input
            type="checkbox"
            v-model="enableHardwareAccel"
            class="w-3.5 h-3.5 rounded bg-[#090d16] border-[#2a3854] text-[#00e5ff] focus:ring-[#00e5ff]"
          />
          <span>Enable WebGL &amp; GPU chart rendering acceleration</span>
        </label>
      </div>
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
        :disabled="!installPath.trim()"
        @click="$emit('next')"
        class="px-6 py-2.5 font-bold text-xs rounded-lg transition-all flex items-center gap-2"
        :class="installPath.trim()
          ? 'bg-gradient-to-r from-[#00b4d8] to-[#00f796] text-[#080a0f] shadow-[0_0_15px_rgba(0,247,150,0.35)] cursor-pointer'
          : 'bg-[#1b2234] text-gray-500 cursor-not-allowed border border-[#232b40]'"
      >
        <span>Next: GitHub Releases &amp; Sync</span>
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

const isWindows = typeof navigator !== 'undefined' && navigator.userAgent.toLowerCase().includes('windows')
const preset = ref<'windows' | 'linux'>(isWindows ? 'windows' : 'linux')

const winDefault = 'C:\\Program Files\\Simange'
const linuxDefault = '/opt/simange'

const installPath = ref(preset.value === 'windows' ? winDefault : linuxDefault)
const createDesktopShortcut = ref(true)
const createStartMenu = ref(true)
const enableHardwareAccel = ref(true)

function setPreset(p: 'windows' | 'linux') {
  preset.value = p
  installPath.value = p === 'windows' ? winDefault : linuxDefault
}

function resetDefault() {
  installPath.value = preset.value === 'windows' ? winDefault : linuxDefault
}
</script>
