class hero{
    constructor(tipo, idade, ataque){
        this.tipo = tipo
        this.idade = idade
        this.ataque = ataque
    }

    atacar(){
        return `O ${this.tipo} atacou usando ${this.ataque}.`
    }
}

let guerreiro = new hero("Guerreiro", 28, "espada")

let mago = new hero("Mago", 25, "magia")

console.log(guerreiro.atacar())
console.log(mago.atacar())