<template>
  <div class="uploader-container">
    <h2>Gerador de Quiz a partir de PDF</h2>
    <p>Selecione um arquivo PDF.</p>

    <div class="upload-area">
      <input type="file" @change="handleFileSelect" accept=".pdf" ref="fileInput" />
      <button @click="handleUpload" :disabled="!selectedFile || isLoading">
        {{ isLoading ? 'Enviando...' : 'Gerar Quiz' }}
      </button>
    </div>

    <div v-if="message" :class="isError ? 'message error' : 'message success'">
      {{ message }}
    </div>
  </div>
</template>

<script>
import api from '../services/api';

export default {
  name: 'QuizUploader',
  data() {
    return {
      selectedFile: null,
      isLoading: false,
      message: '',
      isError: false,
    };
  },
  methods: {
    handleFileSelect(event) {
      this.selectedFile = event.target.files[0];
      this.message = '';
      this.isError = false;
    },
    async handleUpload() {
      if (!this.selectedFile) {
        this.message = 'Por favor, selecione um arquivo primeiro.';
        this.isError = true;
        return;
      }
      this.isLoading = true;
      this.message = '';
      this.isError = false;
      try {
        const response = await api.uploadPdf(this.selectedFile);
        console.log('Quiz gerado:', response.data);
        this.message = 'Quiz gerado com sucesso!';
        this.isError = false;
        this.$refs.fileInput.value = '';
        this.selectedFile = null;
      } catch (error) {
        console.error('Erro no upload:', error);
        this.message = 'Ocorreu um erro ao gerar o quiz.';
        this.isError = true;
      } finally {
        this.isLoading = false;
      }
    },
  },
};
</script>

<style scoped>
.uploader-container {
  max-width: 600px;
  margin: 50px auto;
  padding: 20px;
  border: 1px solid #ccc;
  border-radius: 8px;
  text-align: center;
}
.upload-area {
  margin: 20px 0;
}
input[type='file'] {
  margin-bottom: 15px;
}
.message {
  margin-top: 20px;
  padding: 10px;
  border-radius: 5px;
}
.success {
  color: #ffffff;
  background-color: #4f7564;
}
.error {
  color: #721c24;
  background-color: #f8d7da;
}
.hidden {
  display: none;
}
</style>
