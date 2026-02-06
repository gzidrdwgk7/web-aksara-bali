<template>
  <div class="container py-5">
    <h1 class="text-center mb-4">Tes Latin ke Aksara Bali</h1>

    <textarea
      class="form-control mb-3"
      rows="4"
      placeholder="Tulis latin di sini..."
      v-model="input"
    ></textarea>

    <div class="border rounded p-3 fs-3">
      {{ output }}
    </div>
  </div>
</template>

<script setup>
import { ref, computed } from "vue"
import { latinToBali } from "./utils/aksara"

const input = ref("")
const output = computed(() => latinToBali(input.value))
</script>