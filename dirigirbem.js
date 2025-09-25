// atividade dirigir bem 

// Classe Aluno representa cada aluno da escola de direção
class Aluno {
  // O constructor inicializa os atributos do aluno quando ele é criado
  constructor(nome, nivel = "iniciante") {
    this.nome = nome; // Nome do aluno
    this.nivel = nivel; // Nível de habilidade: iniciante, intermediário, avançado
    this.aulasRealizadas = 0; // Quantidade de aulas práticas realizadas
  }

  // Método para registrar a conclusão de uma aula
  concluirAula() {
    this.aulasRealizadas += 1; // Adiciona 1 à quantidade de aulas realizadas
    this.atualizarNivel(); // Atualiza o nível do aluno se necessário
  }

  // Método para atualizar o nível do aluno de acordo com o número de aulas
  atualizarNivel() {
    if (this.aulasRealizadas >= 10 && this.aulasRealizadas < 20) { // Se tiver entre 10 e 19 aulas
      this.nivel = "intermediário"; // Atualiza para intermediário
    } else if (this.aulasRealizadas >= 20) { // Se tiver 20 ou mais aulas
      this.nivel = "avançado"; // Atualiza para avançado
    }
  }

  // Método que verifica se o aluno está apto para o exame prático
  aptoExame() {
    return this.nivel === "avançado"; // Retorna true se o nível for avançado
  }

  // Método para mostrar o progresso do aluno
  mostrarProgresso() {
    console.log(`Aluno: ${this.nome}`); // Mostra o nome do aluno
    console.log(`Nível: ${this.nivel}`); // Mostra o nível atual
    console.log(`Aulas realizadas: ${this.aulasRealizadas}`); // Mostra o total de aulas feitas
    console.log(`Apto para exame? ${this.aptoExame() ? "Sim" : "Não"}`); // Informa se pode fazer exame
    console.log("---------------------------"); // Separador visual
  }
}

// Classe Instrutor representa o instrutor da escola
class Instrutor {
  constructor(nome) {
    this.nome = nome; // Nome do instrutor
  }

  // Método que registra uma aula do aluno
  registrarAula(aluno) {
    aluno.concluirAula(); // Chama o método do aluno para concluir a aula
    console.log(`Instrutor ${this.nome} registrou uma aula para ${aluno.nome}.`); // Mostra mensagem de registro
  }
}

// --- Simulação do sistema ---

// Criando alunos
const aluno1 = new Aluno("Letícia"); // Cria um aluno chamado Letícia
const aluno2 = new Aluno("João"); // Cria um aluno chamado João

// Criando instrutor
const instrutor = new Instrutor("Carlos"); // Cria um instrutor chamado Carlos

// Simulando aulas
instrutor.registrarAula(aluno1); // Instrutor registra 1 aula para Letícia
instrutor.registrarAula(aluno1); // Instrutor registra mais 1 aula para Letícia
instrutor.registrarAula(aluno2); // Instrutor registra 1 aula para João

// Mostrar progresso atual dos alunos
aluno1.mostrarProgresso(); // Mostra o progresso de Letícia
aluno2.mostrarProgresso(); // Mostra o progresso de João

// Simulando mais aulas até atingir nível avançado
for (let i = 0; i < 20; i++) {
  instrutor.registrarAula(aluno1); // Instrutor registra 20 aulas para Letícia
}

aluno1.mostrarProgresso(); // Mostra o progresso final de Letícia (agora deve estar apta para o exame)
1