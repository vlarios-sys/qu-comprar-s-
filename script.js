function clickBoton(){
    const respuestas = [
        "unas takis",
        "un silbato",
        "un pollo hot",
        "unos tenis",
        "tiktok",
        "un coco",
        "un emote",
        "nada",
        "fruta",
        "el lado misterioso de la isla",
        "pan au",
        "carro sin placas",
    ];

    const numeroAleatorio = Math.floor(Math.random()*respuestas.length);
    document.getElementById("respuesta").textContent=respuestas[numeroAleatorio];
}