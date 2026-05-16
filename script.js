const inputName = document.querySelector('#i-name');
const inputVitorias = document.querySelector('#i-quanti-vito');
const inputDerrotas = document.querySelector('#i-quanti-de');
const buttonCadastro = document.querySelector('#button-cad');
const divResultado = document.querySelector('#resultado');
const buttonPlayers = document.querySelector('#button-jogadores');
const clear = document.querySelector('#limpar');
const buttonMvp = document.querySelector('#button-mvp');
const buttonPartidas = document.querySelector('#button-mais');
const  buttonVitorias = document.querySelector('#button-vitorias');
const inputBusca = document.querySelector('#i-bucas-nome');
const buttonBusca = document.querySelector('.button-buscar');
const inputRemove = document.querySelector('#busca-remove');
const buttonRemove = document.querySelector('.button-remove');
const rank = document.querySelector('#rank');

buttonCadastro.addEventListener('click',cadastrar);
buttonPlayers.addEventListener('click',mostrar);
clear.addEventListener('click',limpar);
buttonMvp.addEventListener('click',melhor);
buttonPartidas.addEventListener('click',maisPartidas);
buttonVitorias.addEventListener('click',vitorias);
buttonBusca.addEventListener('click',buscar);
buttonRemove.addEventListener('click',remover);

let players= [];

function cadastrar(){
    divResultado.innerHTML = ''
    let name = inputName.value.trim();
    let vitorias = Number(inputVitorias.value);
    let derrotas = Number(inputDerrotas.value);
    if(!name || !inputVitorias.value || !inputDerrotas.value){
        alert('Campos vazios,não foi possível cadastrar!');
        return
    }
    if(!Number.isInteger(vitorias) || vitorias < 0 || !Number.isInteger(derrotas) || derrotas < 0){
        alert('Valor de Vitórias ou Derrotas inválidos,por favor não digite números com casas decimais ou números negativos!');
        return
    }

    if(!/[a-zA-ZÀ-ú]/.test(name) || /[^a-zA-ZÀ-ú0-9\s]/.test(name)){
        alert('NickName inválido,por favor digite apenas letras e números!')
        return
    }

    let jaExiste = players.some(p => p.playerName.toLowerCase() === name.toLowerCase());
    if(jaExiste){
        alert('Esse jogador já foi cadastrado!')
        return
    }

    let totalPartidas = vitorias + derrotas;
    let porcentagem = Math.round((vitorias / totalPartidas) * 100);
    let player = {
        playerName:name,
        quantidadeVitoria:vitorias,
        quantidadeDerrotas:derrotas,
        partidas:totalPartidas,
        porcentagemVit:porcentagem
    }
    players.push(player);

    alert(`Jogador ${name} cadastrado com sucesso!`);
    inputName.value = ''
    inputVitorias.value = ''
    inputDerrotas.value = ''
    inputName.focus()

    ranking();
}

function mostrar(){
    divResultado.innerHTML = ''
    if(verificarArray()){
        return
    }

    let html = '';
    players.forEach(p => {
        html += `<p><strong>Player name:</strong> ${p.playerName}</p>`
        html += `<p><strong>Quantidade de Vitórias:</strong> ${p.quantidadeVitoria}</p>`
        html += `<p><strong>Quantidade de Derrotas:</strong> ${p.quantidadeDerrotas}</p>`
        html += `<p><strong>Total de Partidas:</strong> ${p.partidas}</p>`
        html += `<p><strong>Porcentagem de Vitórias: </strong> ${p.porcentagemVit}%.</p>`
        html += '<hr>'
    })
    divResultado.innerHTML = html;
}

function limpar(){
    if(!divResultado.innerHTML.trim()){
        alert('Nenhum campo para limpar')
    } else{
        divResultado.innerHTML = '';
    }
}

function verificarArray(){
    if (players.length == 0){
        alert('Cadastre um player antes de tentar essa ação!')
        return true;
    } else{
        return false;
    }
}

function melhor(){
    if(!verificarArray()){
        let mvp = players.reduce((acumulador,p) =>{
            if(p.porcentagemVit > acumulador.porcentagemVit){
                return p;
            } else{
                return acumulador;
            }
        },players[0])
        divResultado.innerHTML = `<p>O Top global do server é o player <strong>${mvp.playerName}</strong> com uma porcentagem de vitórias de <strong>${mvp.porcentagemVit}%</strong>.</p>`
    } 
}

function maisPartidas(){
    if(!verificarArray()){
        let partidasMais = players.reduce((acumulador,p) =>{
            if (p.partidas > acumulador.partidas){
                return p;
            } else{
                return acumulador;
            }
        },players[0])
        divResultado.innerHTML = `<p>O player com mais partidas é o <strong>${partidasMais.playerName}</strong> com um total de <strong>${partidasMais.partidas}</strong> partidas.</p>`
    } 
     
}

function vitorias(){
    if(!verificarArray()){
        let vitoriasServer = players.reduce((acumulador,n) => acumulador + n.quantidadeVitoria,0);
        let media = vitoriasServer / players.length
        divResultado.innerHTML = `<p>Nosso server atualmente está com uma média total de <strong>${media} de vitórias</strong>.</p>`
    } 
}

function buscar(){
    divResultado.innerHTML = ''
    if(verificarArray()){
        return
    }
    if (!inputBusca.value){
        alert('Digite o nome do player antes de tentar buscar!')
        return
    }
    let formatado = inputBusca.value.trim().toLowerCase();
    let jaExiste = players.find(p => p.playerName.toLowerCase() === formatado);
    if(jaExiste){
        alert('Jogador encontrado!')
        let html = '';
        html += `<p><strong>Player name:</strong> ${jaExiste.playerName}</p>`
        html += `<p><strong>Quantidade de Vitórias:</strong> ${jaExiste.quantidadeVitoria}</p>`
        html += `<p><strong>Quantidade de Derrotas:</strong> ${jaExiste.quantidadeDerrotas}</p>`
        html += `<p><strong>Total de Partidas:</strong> ${jaExiste.partidas}</p>`
        html += `<p><strong>Porcentagem de Vitórias: </strong> ${jaExiste.porcentagemVit}%.</p>`
        divResultado.innerHTML = html;
    } else{
        alert('Nenhum player encontrado!')
    }

    inputBusca.value = ''
}

function remover(){
    if(verificarArray()){
        return
    }

    if(inputRemove.value.length === 0){
        alert('Campo vazio!')
        return
    }

    let nomeRemove = inputRemove.value.trim().toLowerCase();
    let jaExiste = players.some(p => p.playerName.toLowerCase() === nomeRemove);
    if(jaExiste){
        players = players.filter(p => p.playerName.toLowerCase() !== nomeRemove)
        alert(`Player ${nomeRemove} excluído com sucesso!`)
    } else{
        alert('Nenhum player foi encontrado!')
    }

    inputRemove.value = ''
}

function ranking(){
    rank.innerHTML = '';

    let rankOrdenado = [...players].sort((a,b) =>  b.porcentagemVit - a.porcentagemVit);
    rankOrdenado.forEach((p,index) =>{
        rank.innerHTML += `<p>Top ${index + 1} - Player ${p.playerName} - ${p.porcentagemVit}%</p>`
    })
}