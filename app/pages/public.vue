<template>
  <div>
    <Navbar />
    <main class="p-8">
      <h1 class="text-3xl font-bold">Public Page</h1>
      <p class="mt-4">Anyone can access this page.</p>
    </main>
  </div>
</template>

<script setup>
import Navbar from "~/components/Navbar.vue";
</script>
