<script setup lang="ts">
import { ref, watch, onMounted } from "vue";
import { invoke } from "@tauri-apps/api/core";

import { COMMANDS } from "./core/command";
import { match } from "./core/matcher";

const query = ref("");
const results = ref<any[]>([]);

// show window on startup
onMounted(() => {
  invoke("toggle_window");
});

watch(query, (q) => {
  results.value = match(q, COMMANDS);
});

function runFirst() {
  if (!results.value.length) return;

  results.value[0].run();
  query.value = "";
  invoke("hide_window");
}
</script>

<template>
  <main class="bg-slate-900 text-white h-full w-full">
    <div class="w-full p-4 bg-slate-800 rounded-lg shadow-md">
      
      <input
        type="text"
        v-model="query"
        placeholder="Type a command..."
        class="p-4 rounded-md w-full h-12 text-black"
        autofocus
        @keydown.enter="runFirst"
      />

      <div id="list" class="mt-2">
        <div
          v-for="cmd in results"
          :key="cmd.title"
          class="p-2 opacity-80"
        >
          {{ cmd.title }}
        </div>
      </div>

    </div>
  </main>
</template>
