<template>
  <div class="login-container">
    <h2>AutoQuiz Gen</h2>
    <form @submit.prevent="handleLogin">
      <h3>Login</h3>
      <input type="email" v-model="loginForm.email" placeholder="Email" required />
      <input type="password" v-model="loginForm.password" placeholder="Senha" required />
      <button type="submit">Entrar</button>
    </form>

    <p v-if="errorMessage" class="error">{{ errorMessage }}</p>

  </div>
</template>

<script>
import api from '../services/api.js';

export default {
  name: 'LoginComponent',
  data() {
    return {
      loginForm: {
        email: '',
        password: '',
      },
      errorMessage: null,
    };
  },
  methods: {
    async handleLogin() {
      this.errorMessage = null;
      try {
        const response = await api.login(this.loginForm);

        console.log('Login bem-sucedido:', response.data.message);

        this.$emit('loggedIn');
        
      } catch (error) {
        console.error('Erro no login:', error);
        this.errorMessage = 'Email ou senha inválidos.';
      }
    },
  },
};
</script>

<style scoped>
.login-container {
  max-width: 400px;
  margin: 50px auto;
  padding: 20px;
  border: 1px solid #ccc;
  border-radius: 8px;
  text-align: center;
}
input {
  display: block;
  width: 90%;
  padding: 10px;
  margin: 10px auto;
}
button {
  padding: 10px 20px;
  cursor: pointer;
}
.error {
  color: red;
  margin-top: 15px;
}
</style>
