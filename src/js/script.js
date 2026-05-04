const alunos = [
    { nome: "Ana", nota: 8.5, frequencia: 90 },
    { nome: "Beto", nota: 5.0, frequencia: 80 },
    { nome: "Carlos", nota: 9.0, frequencia: 60 },
    { nome: "Daniela", nota: 7.5, frequencia: 85 }
];
function gerarLista() {
    const aprovados = alunos.filter(aluno => 
        aluno.nota >= 7 && aluno.frequencia >= 75 
    );
    
    const listaHtml = aprovados.map(aluno => 
        `<div class="card">Parabéns, ${aluno.nome}!</div>`
    ).join('');
    
    document.getElementById('lista-aprovados').innerHTML = listaHtml;
}
