// let e const
{
    var a = 2
    let b = 3
    console.log(b) // escopo de bloco
}
console.log(a) // escopo global

// Template String
const produto = 'iPad'
console.log(`${produto} é caro!`)

// Destructuring
const [l, e, ...tras] = "Cod3r"
console.log(l, e, tras)

const [x, , y] = [1, 2, 3]
console.log(x, y)

const { idade: i, nome } = { nome: 'Anna', idade: 9 }
console.log(nome, i)