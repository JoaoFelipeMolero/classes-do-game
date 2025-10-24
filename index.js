// Cria a classe Heroi
class Heroi {
    constructor(nome, idade, tipo) {
      this.nome = nome;
      this.idade = idade;
      this.tipo = tipo; // guerreiro, mago, monge, ninja
    }
  
    // Método atacar
    atacar() {
      let ataqueDescricao = "";
  
      // Define a descrição do ataque conforme o tipo
      switch (this.tipo.toLowerCase()) {
        case "mago":
          ataqueDescricao = "magia";
          break;
        case "guerreiro":
          ataqueDescricao = "espada";
          break;
        case "monge":
          ataqueDescricao = "artes marciais";
          break;
        case "ninja":
          ataqueDescricao = "shuriken";
          break;
        default:
          ataqueDescricao = "ataque desconhecido";
      }
  
      // Exibe a mensagem de ataque
      console.log(`${this.tipo} atacou usando ${ataqueDescricao}`);
    }
  }
  
  // Exemplos de uso:
  const heroi1 = new Heroi("Merlin", 120, "mago");
  const heroi2 = new Heroi("Arthas", 35, "guerreiro");
  const heroi3 = new Heroi("Li Mei", 28, "monge");
  const heroi4 = new Heroi("Hattori", 25, "ninja");
  
  // Chamando o método atacar de cada herói
  heroi1.atacar(); // mago atacou usando magia
  heroi2.atacar(); // guerreiro atacou usando espada
  heroi3.atacar(); // monge atacou usando artes marciais
  heroi4.atacar(); // ninja atacou usando shuriken