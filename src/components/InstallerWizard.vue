<template>
  <div class="min-h-screen bg-[#080a0f] text-gray-100 flex items-center justify-center p-4 selection:bg-[#00e5ff] selection:text-black">
    <!-- Main Window Container -->
    <div class="w-full max-w-2xl bg-[#0c1019] border border-[#1f293d] rounded-2xl shadow-[0_0_50px_rgba(0,229,255,0.12)] overflow-hidden flex flex-col">
      <!-- Top Title Bar -->
      <div class="bg-[#080c14] border-b border-[#1b2537] px-5 py-3 flex items-center justify-between select-none">
        <div class="flex items-center gap-3">
          <div class="flex gap-1.5">
            <span class="w-3 h-3 rounded-full bg-[#ff3366]/80 inline-block"></span>
            <span class="w-3 h-3 rounded-full bg-[#f59e0b]/80 inline-block"></span>
            <span class="w-3 h-3 rounded-full bg-[#00f796]/80 inline-block"></span>
          </div>
          <span class="text-xs font-mono font-semibold tracking-wider text-gray-400">
            SIMANGE INSTALLER // SETUP WIZARD
          </span>
        </div>
        <div class="flex items-center gap-2">
          <span class="text-[11px] font-mono px-2 py-0.5 rounded bg-[#162133] text-gray-400 border border-[#24344d]">
            GPL-3.0
          </span>
        </div>
      </div>

      <!-- Step Indicator Stepper -->
      <div class="bg-[#090e18] px-6 py-3 border-b border-[#162033]">
        <div class="flex items-center justify-between">
          <div
            v-for="(st, idx) in stepLabels"
            :key="idx"
            class="flex items-center gap-2 text-xs font-mono"
            :class="[
              idx === currentStep ? 'text-[#00e5ff] font-bold' : '',
              idx < currentStep ? 'text-[#00f796]' : '',
              idx > currentStep ? 'text-gray-500' : ''
            ]"
          >
            <span
              class="w-5 h-5 rounded-full flex items-center justify-center text-[11px] border font-bold transition-all"
              :class="[
                idx === currentStep ? 'border-[#00e5ff] bg-[#00e5ff]/20 text-[#00e5ff] shadow-[0_0_8px_#00e5ff]' : '',
                idx < currentStep ? 'border-[#00f796] bg-[#00f796]/20 text-[#00f796]' : '',
                idx > currentStep ? 'border-gray-700 bg-gray-800 text-gray-500' : ''
              ]"
            >
              <template v-if="idx < currentStep">✓</template>
              <template v-else>{{ idx + 1 }}</template>
            </span>
            <span class="hidden sm:inline">{{ st }}</span>
            <span v-if="idx < stepLabels.length - 1" class="text-gray-700 mx-1 hidden sm:inline">&rsaquo;</span>
          </div>
        </div>
      </div>

      <!-- Content Area -->
      <div class="p-6 flex-1">
        <component
          :is="currentStepComponent"
          @next="next"
          @back="back"
          @finish="onFinish"
        />
      </div>

      <!-- Footer Info -->
      <div class="bg-[#070a10] border-t border-[#162033] px-6 py-2.5 flex items-center justify-between text-[11px] font-mono text-gray-500">
        <div>KaProject Labs &bull; Simange Exchange Simulation</div>
        <div>Tauri v2 Desktop Engine</div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, computed } from 'vue'
import StepWelcome from './installer/StepWelcome.vue'
import StepLicense from './installer/StepLicense.vue'
import StepDirectory from './installer/StepDirectory.vue'
import StepReleaseSync from './installer/StepReleaseSync.vue'
import StepInstall from './installer/StepInstall.vue'

const stepLabels = [
  'Welcome',
  'License',
  'Directory',
  'Releases & Update',
  'Install'
]

const steps = [
  StepWelcome,
  StepLicense,
  StepDirectory,
  StepReleaseSync,
  StepInstall,
]

const currentStep = ref(0)
const currentStepComponent = computed(() => steps[currentStep.value])

function next() {
  if (currentStep.value < steps.length - 1) {
    currentStep.value++
  }
}

function back() {
  if (currentStep.value > 0) {
    currentStep.value--
  }
}

function onFinish() {
  // Return to normal application
  const url = new URL(window.location.href)
  url.searchParams.delete('mode')
  window.location.href = url.pathname
}
</script>
