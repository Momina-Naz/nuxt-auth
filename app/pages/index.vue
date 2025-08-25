<template>
  <div>
    <Navbar />
    <main class="p-8">
      <h1 class="text-3xl font-bold mb-6">Welcome to Home Page</h1>

      <!-- Full-width user info banner -->
      <section
        v-if="user"
        class="bg-white shadow-lg rounded-2xl p-6 flex flex-col md:flex-row md:items-center gap-6"
      >
        <!-- User Image -->
        <div class="flex justify-center md:justify-start">
          <img
            :src="user.image"
            alt="Profile Picture"
            class="w-24 h-24 rounded-full border shadow-md"
          />
        </div>

        <!-- User Details -->
        <div class="flex-1">
          <h2 class="text-2xl font-semibold">{{ user.name }}</h2>
          <p class="text-gray-600">{{ user.email }}</p>
          <p class="text-sm text-gray-400 mt-2">
            Session Expires:
            <span class="font-medium text-gray-500">
              {{ new Date(expires).toLocaleString() }}
            </span>
          </p>
        </div>
      </section>

      <p v-else class="text-red-500 mt-6">No session data found.</p>
    </main>
  </div>
</template>

<script setup>
import Navbar from "~/components/Navbar.vue";

const { data } = await useFetch("/api/auth/session");

const user = computed(() => data.value?.user);
const expires = computed(() => data.value?.expires);
</script>






