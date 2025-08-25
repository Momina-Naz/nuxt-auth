<template>
  <nav
    class="flex items-center justify-between bg-gray-800 text-white px-6 py-3"
  >
    <div class="flex gap-6">
      <NuxtLink to="/" class="hover:text-gray-300">Home</NuxtLink>
      <NuxtLink to="/public" class="hover:text-gray-300">Public</NuxtLink>
      <NuxtLink to="/protected" class="hover:text-gray-300">Protected</NuxtLink>
    </div>

    <div>
      <button
        v-if="status === 'authenticated'"
        @click="signOut()"
        class="bg-red-500 px-4 py-2 rounded hover:bg-red-600"
      >
        Sign out
      </button>

      <NuxtLink
        v-else
        to="/login"
        class="bg-blue-500 px-4 py-2 rounded hover:bg-blue-600"
      >
        Login
      </NuxtLink>
    </div>
  </nav>
</template>

<script setup >
import { useAuth } from "#imports";
const { status, signOut } = useAuth();
</script>
