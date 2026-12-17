const media = 10;
const frequencia = 74;

if (frequencia >= 75) {
    if (media >= 7) {
        console.log("Aprovado")
    } else if(media >= 5 && media < 7 ){
        console.log("Recuperação")
    } else {
        console.log("Reprovado por nota!!")
    }
} else {
    console.log("Reprovado por falta")
}