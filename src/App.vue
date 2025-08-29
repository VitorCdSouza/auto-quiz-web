<template>
  <div id="app">
    <header>
      <div class="header-left">
        <h1>AutoQuiz</h1>
        <nav v-if="isAuthenticated">
          <a href="#" @click.prevent="navigateTo()" :class="{ active: currentPage === 'uploader' }">Novo Quiz</a>
          <a href="#" @click.prevent="navigateTo()" :class="{ active: currentPage === 'quizList' }">Meus Quizzes</a>
        </nav>
      </div>

      <button v-if="isAuthenticated" @click="handleLogout" class="logout-btn">
        Sair
      </button>
    </header>

    <main>
      <LoginComponent v-if="!isAuthenticated" @loggedIn="onLoginSuccess" />
      <QuizUploader v-else />
    </main>
  </div>
</template>

<script>
import LoginComponent from './components/LoginComponent.vue';
import QuizUploader from './components/QuizUploader.vue';
import api from './services/api';

export default {
  name: 'App',
  components: {
    LoginComponent,
    QuizUploader,
  },
  data() {
    return {
      isAuthenticated: false,
    };
  },
  methods: {
    onLoginSuccess() {
      this.isAuthenticated = true;
    },
    handleLogout() {
      api.logout();
      this.isAuthenticated = false;
    },
    checkAuth() {
      const token = localStorage.getItem('authToken');
      if (token) {
        this.isAuthenticated = true;
      }
    },
  },
  created() {
    this.checkAuth();
  },
};
</script>

<style>
body {
  font-family: Avenir, Helvetica, Arial, sans-serif;
  color: #2c3e50;
  margin: 0;
}
#app {
  display: flex;
  flex-direction: column;
  min-height: 100vh;
}
header {
  background-color: #4f7564;
  color: white;
  padding: 10px 20px;
  display: flex;
  justify-content: space-between;
  align-items: center;
}
.header-left {
  display: flex;
  align-items: center;
  gap: 30px;
}
header h1 {
  margin: 0;
}
.logout-btn {
  background: #f6f6f6;
  border: 1px solid #ddd;
  padding: 8px 12px;
  border-radius: 4px;
  cursor: pointer;
}
main {
  flex-grow: 1;
  padding: 20px;
}

nav {
  display: flex;
  align-items: center;
  gap: 10px;
}
nav a {
  text-decoration: none;
  color: #ffffff;
  font-weight: 500;
  padding: 8px 12px;
  border-radius: 6px;
  transition: background-color 0.2s, color 0.2s;
}
nav a:hover {
  background-color: #385347;
}
nav a.active {
  background-color: #42b983;
  color: white;
}
.logout-btn {
  background: #f8d7da;
  color: #721c24;
  border: 1px solid #f5c6cb;
  padding: 8px 12px;
  border-radius: 6px;
  cursor: pointer;
  font-weight: 500;
}
</style>
