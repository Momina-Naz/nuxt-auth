<template>
  <div>
    <Navbar />
    <main class="p-8">
      <div v-if="status === 'authenticated'">
        <h1 class="text-3xl font-bold">Protected Page</h1>
        <p class="mt-4">Only visible if logged in.</p>
      </div>
      <div v-else>
        <h1 class="text-2xl font-bold">Access Denied</h1>
        <p class="mt-2">You must be logged in to view this page.</p>
        <NuxtLink
          to="/login"
          class="mt-4 inline-block bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600"
        >
          Go to Login
        </NuxtLink>
      </div>
    </main>
  </div>
</template>

<script setup >
import Navbar from "~/components/Navbar.vue";

const { status } = useAuth();
</script>



