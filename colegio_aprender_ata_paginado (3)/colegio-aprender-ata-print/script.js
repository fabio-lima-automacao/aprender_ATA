const bancoAlunos = [
    { order: "1.0", nome: "ANA TEREZA ABREU SANTOS", pt: "10.0", mat: "10.0", ci: "10.0", his: "9.7", geo: "9.7", ing: "9.8", art: "10.0", ef: "10.0", sit: "AP" },
    { order: "2.0", nome: "ANGELITA SOFIA MORAES ALVES", pt: "9.6", mat: "9.6", ci: "10.0", his: "9.8", geo: "9.8", ing: "9.1", art: "9.6", ef: "10.0", sit: "AP" },
    { order: "3.0", nome: "ALLAN ISAIAS DE QUEIROZ FREIRE BEZERRA", pt: "10.0", mat: "10.0", ci: "10.0", his: "9.5", geo: "10.0", ing: "10.0", art: "10.0", ef: "9.5", sit: "AP" },
    { order: "4.0", nome: "ARTHUR ANDRÉ FEITOZA ARAGÃO", pt: "10.0", mat: "10.0", ci: "10.0", his: "9.9", geo: "9.9", ing: "9.8", art: "10.0", ef: "10.0", sit: "AP" },
    { order: "5.0", nome: "ÁUREA PAOLA RIVADÁVIA DAMASCENO CORDEIRO", pt: "10.0", mat: "9.8", ci: "10.0", his: "10.0", geo: "10.0", ing: "9.6", art: "10.0", ef: "10.0", sit: "AP" }
];

document.addEventListener("DOMContentLoaded", () => {
    const tbody = document.getElementById("dados-alunos");
    
    bancoAlunos.forEach(aluno => {
        const row = document.createElement("tr");
        row.innerHTML = `
            <td>${aluno.order}</td>
            <td>${aluno.nome}</td>
            <td>${aluno.pt}</td>
            <td>${aluno.mat}</td>
            <td>${aluno.ci}</td>
            <td>${aluno.his}</td>
            <td>${aluno.geo}</td>
            <td>${aluno.ing}</td>
            <td>${aluno.art}</td>
            <td>${aluno.ef}</td>
            <td style="font-weight: bold; color: ${aluno.sit === 'AP' ? '#000' : '#dc2626'}">${aluno.sit}</td>
        `;
        tbody.appendChild(row);
    });

    const cfgAno = document.getElementById("cfg-ano");
    const cfgTurma = document.getElementById("cfg-turma");
    const cfgData = document.getElementById("cfg-data");

    cfgAno.addEventListener("input", () => document.getElementById("txt-ano").innerText = cfgAno.value);
    cfgTurma.addEventListener("input", () => document.getElementById("txt-turma").innerText = cfgTurma.value);
    cfgData.addEventListener("input", () => document.getElementById("txt-data").innerText = cfgData.value);
});
