const fs = require('fs');
const { createCanvas, loadImage } = require('canvas');
const readline = require('readline');

const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});

function perguntar(texto) {
    return new Promise(resolve => rl.question(texto, resolve));
}

(async () => {
    const nome = await perguntar('Nome do aluno: ');
    const motivo = await perguntar('Motivo do reconhecimento: ');
    const ano = await perguntar('Ano: ');
    const escola = await perguntar('Nome da escola: ');
    rl.close();

    const base = await loadImage('./certificado.png');
    const canvas = createCanvas(base.width, base.height);
    const ctx = canvas.getContext('2d');

    ctx.drawImage(base, 0, 0);


    ctx.font = '40px Arial Black';
    ctx.fillStyle = '#000000';
    ctx.textAlign = 'center';
    ctx.fillText(nome, canvas.width / 2, canvas.height / 2);

    ctx.font = '20px Arial Black';
    ctx.fillText(motivo, canvas.width / 2, canvas.height / 2 + 50);

    const medalhaX = canvas.width / 2;
    const medalhaY = canvas.height - 280;

    ctx.font = 'bold 40px Arial Black';
    ctx.fillStyle = '#000000';
    ctx.fillText(ano, medalhaX, medalhaY - 20);
    ctx.fillText(escola, medalhaX, medalhaY + 20);


    const nomeArquivo = nome.replace(/[\\/:*?"<>|]/g, '');
    const buffer = canvas.toBuffer('image/png');
    fs.writeFileSync(`certificado-${nomeArquivo}.png`, buffer);
    console.log('Certificado criado com sucesso!');
})();