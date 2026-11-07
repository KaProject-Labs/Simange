<template>
  <div class="space-y-4">
    <!-- Header -->
    <div class="flex items-center justify-between border-b border-[#1f293d] pb-3">
      <div>
        <h3 class="text-lg font-bold text-white flex items-center gap-2">
          <span>License Agreement</span>
          <span class="text-xs font-mono font-medium px-2 py-0.5 rounded bg-emerald-500/10 text-[#00f796] border border-emerald-500/30">
            GPL-3.0-or-later
          </span>
        </h3>
        <p class="text-xs text-gray-400">
          Simange is Free and Open-Source Software licensed under the GNU General Public License v3.0.
        </p>
      </div>
      <div class="text-right text-[11px] font-mono text-gray-500">
        FSF Copyleft
      </div>
    </div>

    <!-- Scrollable GPL-3.0 Text -->
    <div class="h-60 overflow-y-auto bg-[#06080e] border border-[#1e293b] rounded-lg p-3 text-xs font-mono text-gray-300 space-y-3 leading-relaxed shadow-inner">
      <div class="text-[#00e5ff] font-bold pb-2 border-b border-[#1e293b]">
        GNU GENERAL PUBLIC LICENSE<br />
        Version 3, 29 June 2007<br />
        Copyright (C) 2007 Free Software Foundation, Inc. &lt;https://fsf.org/&gt;
      </div>

      <p class="font-semibold text-gray-200">
        Preamble
      </p>
      <p class="text-gray-400">
        The GNU General Public License is a free, copyleft license for software and other kinds of works.
        The licenses for most software and other practical works are designed to take away your freedom to share and change the works. By contrast, the GNU General Public License is intended to guarantee your freedom to share and change all versions of a program--to make sure it remains free software for all its users.
      </p>
      <p class="text-gray-400">
        When we speak of free software, we are referring to freedom, not price. Our General Public Licenses are designed to make sure that you have the freedom to distribute copies of free software (and charge for them if you wish), that you receive source code or can get it if you want it, that you can change the software or use pieces of it in new free programs, and that you know you can do these things.
      </p>

      <p class="font-semibold text-gray-200">
        Summary of Key GPL-3.0 Freedoms &amp; Terms:
      </p>
      <ul class="list-disc list-inside space-y-1 text-gray-400 pl-1">
        <li><strong class="text-gray-300">Freedom to Run:</strong> Run the program for any purpose without restrictions.</li>
        <li><strong class="text-gray-300">Freedom to Study &amp; Inspect:</strong> Access and modify the complete source code.</li>
        <li><strong class="text-gray-300">Freedom to Redistribute:</strong> Share exact or modified copies with anyone.</li>
        <li><strong class="text-gray-300">Copyleft Reciprocity:</strong> Any derivative works must remain open under the same GPL-3.0 terms.</li>
        <li><strong class="text-gray-300">No Warranty:</strong> Provided "as is" without warranty of any kind.</li>
      </ul>

      <div class="pt-2 text-[11px] text-gray-500 border-t border-[#1e293b]">
        Simange &copy; 2026 KaProject Labs &bull; Licensed under GNU GPL v3.0 or later.
      </div>
    </div>

    <!-- Accept Checkbox -->
    <div class="p-3 bg-[#0d131f] border border-[#1e293b] rounded-lg">
      <label class="flex items-center gap-3 cursor-pointer select-none text-xs text-gray-200">
        <input
          type="checkbox"
          v-model="accepted"
          class="w-4 h-4 rounded bg-[#090d16] border-[#2a3854] text-[#00f796] focus:ring-[#00f796] focus:ring-offset-0 cursor-pointer"
        />
        <span>I have read and accept the terms of the <strong class="text-[#00f796]">GNU General Public License v3.0 (GPL-3.0)</strong></span>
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
        :disabled="!accepted"
        @click="$emit('next')"
        class="px-6 py-2.5 font-bold text-xs rounded-lg transition-all flex items-center gap-2"
        :class="accepted
          ? 'bg-gradient-to-r from-[#00b4d8] to-[#00f796] text-[#080a0f] shadow-[0_0_15px_rgba(0,247,150,0.35)] cursor-pointer'
          : 'bg-[#1b2234] text-gray-500 cursor-not-allowed border border-[#232b40]'"
      >
        <span>Accept &amp; Continue</span>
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

const accepted = ref(false)
</script>
