<template>
  <main
    class="flex flex-col items-center justify-center min-h-screen bg-gray-100"
  >
    <div class="bg-white p-8 rounded shadow-md w-full max-w-md">
      <h1 class="text-2xl font-bold mb-6 text-center">Login</h1>

      <!-- GitHub Login -->
      <!--  to navigate custom we use callbackurl: '/'  in ('github')  -->
      <button
        @click="signIn('github')"
        class="w-full bg-gray-800 text-white py-2 rounded hover:bg-gray-900 mb-6"
      >
        Sign in with GitHub
      </button>

      <!-- Email/Password (UI only for now) -->
      <form
        @submit.prevent="signIn('credentials', { email, password })"
        class="flex flex-col gap-4"
      >
        <input
          v-model="email"
          type="email"
          placeholder="Email"
          class="border rounded px-3 py-2"
          required
        />
        <input
          v-model="password"
          type="password"
          placeholder="Password"
          class="border rounded px-3 py-2"
          required
        />
        <button
          type="submit"
          class="bg-blue-500 text-white py-2 rounded hover:bg-blue-600"
        >
          Sign in
        </button>
      </form>
    </div>
  </main>
</template>
<script setup>
definePageMeta({
  auth: {
    unauthenticatedOnly: true,
    navigateAuthenticatedTo: "/protected",
  },
});
import { ref } from "vue";
const { signIn } = useAuth();

const email = ref("");
const password = ref("");
</script>