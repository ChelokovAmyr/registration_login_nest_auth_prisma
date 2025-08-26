<template>
  <div class="p-6 max-w-md mx-auto">
    <div class="flex mb-6">
      <button
        class="flex-1 p-2 border"
        :class="{ 'bg-blue-500 text-white': tab === 'register' }"
        @click="tab = 'register'"
      >
        Регистрация
      </button>
      <button
        class="flex-1 p-2 border"
        :class="{ 'bg-green-500 text-white': tab === 'login' }"
        @click="tab = 'login'"
      >
        Вход
      </button>
    </div>

    <!-- Форма регистрации -->
    <form v-if="tab === 'register'" @submit.prevent="handleRegister" class="space-y-3">
      <input v-model="email" type="email" placeholder="Email" class="border p-2 w-full rounded" required />
      <input v-model="password" type="password" placeholder="Пароль" class="border p-2 w-full rounded" required />
      <button class="bg-blue-500 text-white px-4 py-2 rounded w-full">Зарегистрироваться</button>
    </form>

    <!-- Форма логина -->
    <form v-else @submit.prevent="handleLogin" class="space-y-3">
      <input v-model="email" type="email" placeholder="Email" class="border p-2 w-full rounded" required />
      <input v-model="password" type="password" placeholder="Пароль" class="border p-2 w-full rounded" required />
      <button class="bg-green-500 text-white px-4 py-2 rounded w-full">Войти</button>
    </form>

    <p v-if="auth.error" class="text-red-500 mt-3">{{ auth.error }}</p>
    <p v-if="auth.token" class="text-green-600 mt-3 break-all">
      Токен: {{ auth.token }}
    </p>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import { useAuth } from '~/composables/useAuth'

const tab = ref<'register' | 'login'>('register')
const email = ref('')
const password = ref('')
const auth = useAuth()

const handleRegister = async () => {
  const res = await auth.register(email.value, password.value)
  if (res) {
    alert('Регистрация успешна!')
    tab.value = 'login'
  }
}

const handleLogin = async () => {
  const token = await auth.login(email.value, password.value)
  if (token) alert('Успешный вход!')
}
</script>
