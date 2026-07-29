// POWER EYES - FICHA (Logica Principal)
// Versao simplificada para evitar erros de encoding

var CLASSES = {
    tank: { nome: 'Tank', vida: '120 + 2d6', defesa: 7, evasiva: 8, precisao: 12, letalidade: 1, penetracao: 5, tolerancia: 18, dadoDano: 'd12', modificador: '+1' },
    lutador: { nome: 'Lutador', vida: '90 + 2d6', defesa: 5, evasiva: 10, precisao: 13, letalidade: 2, penetracao: 9, tolerancia: 18, dadoDano: 'd10', modificador: '+2' },
    assassino: { nome: 'Assassino', vida: '70 + 2d6', defesa: 2, evasiva: 16, precisao: 16, letalidade: 4, penetracao: 8, tolerancia: 18, dadoDano: 'd8', modificador: '+1' },
    artilheiro: { nome: 'Artilheiro', vida: '70 + 2d6', defesa: 3, evasiva: 12, precisao: 14, letalidade: 1, penetracao: 14, tolerancia: 18, dadoDano: 'd10', modificador: '+1' },
    suporte: { nome: 'Suporte', vida: '80 + 2d6', defesa: 3, evasiva: 10, precisao: 12, letalidade: 1, penetracao: 5, tolerancia: 18, dadoDano: 'd6', modificador: '+1' }
};

var NOMES_RACAS = { elfo: 'Elfo', fada: 'Fada', yangylien: 'Yangylien', trabokaka: 'Trabokaka', natfar: 'Natfar', gsonae: 'Gsonae', dragkkar: 'Dragkkar' };
var NOMES_CLASSES = { tank: 'Tank', lutador: 'Lutador', assassino: 'Assassino', artilheiro: 'Artilheiro', suporte: 'Suporte' };
var NOMES_VINCULOS = { mente: 'Mente (Mago)', corpo: 'Corpo (Feiticeiro)', alma: 'Alma (Bruxo)', externo: 'Externo (Canalizador)', desvinculado: 'Desvinculado' };
var NOMES_ELEMENTOS = { normal: 'Normal', fogo: 'Fogo', agua: 'Agua', ar: 'Ar', terra: 'Terra', luz: 'Luz', sombra: 'Sombra', raio: 'Raio', lava: 'Lava', gelo: 'Gelo', magma: 'Magma', sangue: 'Sangue', metal: 'Metal', cristal: 'Cristal', som: 'Som', eter: 'Eter', criacao: 'Criacao', vazio: 'Vazio' };
var NOMES_PERICIA = { atletismo: 'Atletismo', acrobacia: 'Acrobacia', brutalidade: 'Brutalidade', furtividade: 'Furtividade', vigor: 'Vigor', conhecimento: 'Conhecimento', tecnica: 'Tecnica', controle: 'Controle', encantamento: 'Encantamento', sintonia: 'Sintonia', persuasao: 'Persuasao', intimidacao: 'Intimidacao', enganacao: 'Enganacao', diplomacia: 'Diplomacia', manipulacao: 'Manipulacao', pontaria: 'Pontaria', tatica: 'Tatica', fortificacao: 'Fortificacao', sobrevivencia: 'Sobrevivencia', lideranca: 'Lideranca', percepcao: 'Percepcao', sanidade: 'Sanidade', determinacao: 'Determinacao', intuicao: 'Intuicao', memoria: 'Memoria' };

function preencherClasse() {
    var classe = document.getElementById('classe');
    if (!classe) return;
    var valor = classe.value || '';
    if (!valor || !CLASSES[valor]) {
        var els = document.querySelectorAll('.atributo-classe-valor');
        for (var i = 0; i < els.length; i++) {
            els[i].textContent = '---';
        }
        return;
    }
    var data = CLASSES[valor];
    var campos = ['classe-vida', 'classe-defesa', 'classe-evasiva', 'classe-precisao', 'classe-letalidade', 'classe-penetracao', 'classe-tolerancia', 'classe-dado', 'classe-modificador'];
    var valores = [data.vida, data.defesa, data.evasiva, data.precisao, data.letalidade, data.penetracao, data.tolerancia, data.dadoDano, data.modificador];
    for (var j = 0; j < campos.length; j++) {
        var el = document.getElementById(campos[j]);
        if (el) el.textContent = valores[j];
    }
}

function salvarFicha() {
    var perfilImg = document.getElementById('perfil-preview');
    var perfilBase64 = (perfilImg && perfilImg.dataset) ? (perfilImg.dataset.base64 || '') : '';
    var personagem = document.getElementById('personagem');
    var nome = personagem ? (personagem.value || 'Sem nome') : 'Sem nome';
    var jogadorEl = document.getElementById('jogador');
    var jogador = jogadorEl ? (jogadorEl.value || 'Sem jogador') : 'Sem jogador';
    var racaEl = document.getElementById('raca');
    var raca = racaEl ? (racaEl.value || '') : '';
    var classeEl = document.getElementById('classe');
    var classe = classeEl ? (classeEl.value || '') : '';
    var vinculoEl = document.getElementById('vinculo');
    var vinculo = vinculoEl ? (vinculoEl.value || '') : '';
    var primarioEl = document.getElementById('elemento-primario');
    var elementoPrimario = primarioEl ? (primarioEl.value || '') : '';
    var secundarioEl = document.getElementById('elemento-secundario');
    var elementoSecundario = secundarioEl ? (secundarioEl.value || '') : '';
    
    var pericias = {};
    var inputs = document.querySelectorAll('.pericia-valor');
    for (var i = 0; i < inputs.length; i++) {
        var nomePer = inputs[i].dataset.pericia;
        if (nomePer) {
            pericias[nomePer] = parseInt(inputs[i].value) || 0;
        }
    }
    
    var habilidades = window.habilidadesSelecionadas || [];
    var equipamentos = [];
    if (window.equipamentos && Array.isArray(window.equipamentos)) {
        for (var j = 0; j < window.equipamentos.length; j++) {
            var c = window.equipamentos[j].conteudo || '';
            if (c.trim() !== '') {
                equipamentos.push(c);
            }
        }
    }
    
    var historiaEl = document.getElementById('historia');
    var historia = historiaEl ? (historiaEl.value || '') : '';
    var obsEl = document.getElementById('observacoes');
    var observacoes = obsEl ? (obsEl.value || '') : '';
    
    var txt = '';
    txt += '============================================================\n';
    txt += '  FICHA DO INVOCADOR - POWER EYES\n';
    txt += '============================================================\n\n';
    txt += 'IDENTIDADE DO HEROI\n';
    txt += '------------------------------------------------------------\n';
    txt += '  Nome do Personagem: ' + nome + '\n';
    txt += '  Nome do Jogador:    ' + jogador + '\n';
    txt += '  Raca:               ' + (NOMES_RACAS[raca] || raca || 'Nao selecionada') + '\n';
    txt += '  Classe:             ' + (NOMES_CLASSES[classe] || classe || 'Nao selecionada') + '\n';
    txt += '  Vinculo Magico:     ' + (NOMES_VINCULOS[vinculo] || vinculo || 'Nao selecionado') + '\n';
    txt += '  Elemento Primario:  ' + (NOMES_ELEMENTOS[elementoPrimario] || elementoPrimario || 'Nao selecionado') + '\n';
    txt += '  Elemento Secundario:' + (NOMES_ELEMENTOS[elementoSecundario] || elementoSecundario || 'Nenhum') + '\n';
    txt += '\n';
    txt += 'ATRIBUTOS DA CLASSE\n';
    txt += '------------------------------------------------------------\n';
    if (classe && CLASSES[classe]) {
        var data = CLASSES[classe];
        txt += '  Vida:         ' + data.vida + '\n';
        txt += '  Defesa:       ' + data.defesa + '\n';
        txt += '  Evasiva:      ' + data.evasiva + '\n';
        txt += '  Precisao:     ' + data.precisao + '\n';
        txt += '  Letalidade:   ' + data.letalidade + '\n';
        txt += '  Penetracao:   ' + data.penetracao + '\n';
        txt += '  Tolerancia:   ' + data.tolerancia + '\n';
        txt += '  Dado de Dano: ' + data.dadoDano + '\n';
        txt += '  Modificador:  ' + data.modificador + '\n';
    } else {
        txt += '  Nenhuma classe selecionada.\n';
    }
    txt += '\n';
    txt += 'PERICIAS\n';
    txt += '------------------------------------------------------------\n';
    var bonusRaca = { elfo: { percepcao: 2, conhecimento: 1, vigor: -1, brutalidade: -1 }, fada: { furtividade: 2, encantamento: 1, brutalidade: -1, vigor: -1 }, yangylien: { lideranca: 2, determinacao: 1, enganacao: -1, furtividade: -1 }, trabokaka: { percepcao: 2, pontaria: 1, furtividade: -1, diplomacia: -1 }, natfar: { atletismo: 2, sobrevivencia: 1, furtividade: -1, vigor: -1 }, gsonae: { conhecimento: 2, tatica: 1, vigor: -1, brutalidade: -1 }, dragkkar: { intimidacao: 2, vigor: 1, furtividade: -1, diplomacia: -1 } };
    var bonusVinculo = { mente: { conhecimento: 2, tecnica: 1, vigor: -1, atletismo: -1 }, corpo: {}, alma: { determinacao: 1 }, externo: {}, desvinculado: { vigor: 1, sanidade: 1, determinacao: 1, conhecimento: -1, encantamento: -1 } };
    var bonus = {};
    var bRaca = bonusRaca[raca] || {};
    var bVinculo = bonusVinculo[vinculo] || {};
    for (var key in bRaca) { bonus[key] = bRaca[key]; }
    for (var key in bVinculo) { bonus[key] = bVinculo[key]; }
    var categorias = { 'Fisicas': ['atletismo', 'acrobacia', 'brutalidade', 'furtividade', 'vigor'], 'Magicas': ['conhecimento', 'tecnica', 'controle', 'encantamento', 'sintonia'], 'Sociais': ['persuasao', 'intimidacao', 'enganacao', 'diplomacia', 'manipulacao'], 'Belicas': ['pontaria', 'tatica', 'fortificacao', 'sobrevivencia', 'lideranca'], 'Mentais': ['percepcao', 'sanidade', 'determinacao', 'intuicao', 'memoria'] };
    for (var cat in categorias) {
        if (categorias.hasOwnProperty(cat)) {
            var lista = categorias[cat];
            txt += '  ' + cat + ':\n';
            for (var k = 0; k < lista.length; k++) {
                var pericia = lista[k];
                var nomePer = NOMES_PERICIA[pericia] || pericia;
                var valor = pericias[pericia] || 0;
                var bonusVal = bonus[pericia] || 0;
                var total = valor + bonusVal;
                var bonusStr = bonusVal !== 0 ? ' (bonus: ' + (bonusVal >= 0 ? '+' : '') + bonusVal + ')' : '';
                txt += '    ' + nomePer + ': ' + (valor >= 0 ? '+' : '') + valor + bonusStr + ' -> total: ' + (total >= 0 ? '+' : '') + total + '\n';
            }
            txt += '\n';
        }
    }
    txt += 'HABILIDADES\n';
    txt += '------------------------------------------------------------\n';
    if (habilidades.length > 0) {
        var habilidadesInfo = [];
        var todasHabilidades = [];
        if (raca && window.HABILIDADES_RACIAIS && window.HABILIDADES_RACIAIS[raca]) {
            var raciais = window.HABILIDADES_RACIAIS[raca];
            for (var r = 0; r < raciais.length; r++) {
                var h = raciais[r];
                var id = h.nome.replace(/\s+/g, '-').toLowerCase();
                todasHabilidades.push({ id: id, nome: h.nome, tipo: 'Racial', dados: h });
            }
        }
        if (classe && window.HABILIDADES_CLASSE && window.HABILIDADES_CLASSE[classe]) {
            var dataClasse = window.HABILIDADES_CLASSE[classe];
            if (dataClasse.normais) {
                for (var n = 0; n < dataClasse.normais.length; n++) {
                    var h2 = dataClasse.normais[n];
                    var id2 = h2.nome.replace(/\s+/g, '-').toLowerCase();
                    todasHabilidades.push({ id: id2, nome: h2.nome, tipo: 'Normal', dados: h2 });
                }
            }
            if (dataClasse.especiais) {
                for (var e = 0; e < dataClasse.especiais.length; e++) {
                    var h3 = dataClasse.especiais[e];
                    var id3 = h3.nome.replace(/\s+/g, '-').toLowerCase();
                    todasHabilidades.push({ id: id3, nome: h3.nome, tipo: 'Especial', dados: h3 });
                }
            }
        }
        for (var hi = 0; hi < habilidades.length; hi++) {
            var habId = habilidades[hi];
            var found = null;
            for (var tj = 0; tj < todasHabilidades.length; tj++) {
                if (todasHabilidades[tj].id === habId) {
                    found = todasHabilidades[tj];
                    break;
                }
            }
            if (found) {
                habilidadesInfo.push(found);
            }
        }
        if (habilidadesInfo.length > 0) {
            for (var idx2 = 0; idx2 < habilidadesInfo.length; idx2++) {
                var hInfo = habilidadesInfo[idx2];
                txt += '  ' + (idx2 + 1) + '. ' + hInfo.nome + ' [' + hInfo.tipo + ']\n';
                if (hInfo.dados) {
                    txt += '     Dano: ' + hInfo.dados.dano + ' | Elemento: ' + hInfo.dados.elemento + ' | Alvo: ' + hInfo.dados.alvo + ' | Custo: ' + hInfo.dados.custo + '\n';
                    txt += '     ' + hInfo.dados.descricao + '\n';
                    if (hInfo.dados.condicao) {
                        txt += '     [CONDICAO] ' + hInfo.dados.condicao + '\n';
                    }
                }
                txt += '\n';
            }
        } else {
            txt += '  Nenhuma habilidade encontrada.\n\n';
        }
    } else {
        txt += '  Nenhuma habilidade selecionada.\n\n';
    }
    txt += 'EQUIPAMENTOS\n';
    txt += '------------------------------------------------------------\n';
    if (equipamentos.length > 0) {
        for (var eq = 0; eq < equipamentos.length; eq++) {
            txt += '  ' + (eq + 1) + '. ' + equipamentos[eq] + '\n';
        }
    } else {
        txt += '  Nenhum equipamento registrado.\n';
    }
    txt += '\n';
    if (historia.trim()) {
        txt += 'HISTORIA\n';
        txt += '------------------------------------------------------------\n';
        txt += '  ' + historia + '\n\n';
    }
    if (observacoes.trim()) {
        txt += 'OBSERVACOES\n';
        txt += '------------------------------------------------------------\n';
        txt += '  ' + observacoes + '\n\n';
    }
    txt += '============================================================\n';
    txt += '  Ficha gerada pelo Eldar Atlas - Power Eyes\n';
    txt += '============================================================\n';
    localStorage.setItem('fichaPowerEyes', txt);
    var btn = document.getElementById('btn-salvar');
    if (btn) {
        var original = btn.textContent;
        btn.textContent = 'OK';
        setTimeout(function() {
            btn.textContent = original;
        }, 2000);
    }
    alert('Ficha salva com sucesso!');
}

function carregarFicha() {
    var dados = localStorage.getItem('fichaPowerEyes');
    if (!dados) { alert('Nenhuma ficha salva encontrada.'); return; }
    try {
        var json = JSON.parse(dados);
        preencherFicha(json);
        alert('Ficha carregada com sucesso!');
        return;
    } catch (e) {
        try {
            if (typeof window.parseFicha === 'function') {
                var resultado = window.parseFicha(dados);
                if (resultado && resultado.sucesso && resultado.personagem) {
                    preencherFicha(resultado.personagem);
                    alert('Ficha carregada com sucesso!');
                    return;
                }
            }
            alert('Erro ao carregar a ficha.');
        } catch (err) {
            alert('Erro ao carregar a ficha: ' + err.message);
        }
    }
}

function preencherFicha(ficha) {
    var nome = ficha.nome || ficha.personagem || '';
    var jogador = ficha.jogador || '';
    var raca = ficha.raca || '';
    var classe = ficha.classe || '';
    var vinculo = ficha.vinculo || '';
    var elementoPrimario = ficha.elementoPrimario || '';
    var elementoSecundario = ficha.elementoSecundario || '';
    var personagemEl = document.getElementById('personagem');
    if (personagemEl) personagemEl.value = nome;
    var jogadorEl = document.getElementById('jogador');
    if (jogadorEl) jogadorEl.value = jogador;
    var racaEl = document.getElementById('raca');
    if (racaEl) racaEl.value = raca;
    var classeEl = document.getElementById('classe');
    if (classeEl) classeEl.value = classe;
    var vinculoEl = document.getElementById('vinculo');
    if (vinculoEl) vinculoEl.value = vinculo;
    var primarioEl = document.getElementById('elemento-primario');
    if (primarioEl) primarioEl.value = elementoPrimario;
    var secundarioEl = document.getElementById('elemento-secundario');
    if (secundarioEl) secundarioEl.value = elementoSecundario;
    var perfilImg = document.getElementById('perfil-preview');
    if (ficha.perfil && perfilImg) {
        perfilImg.src = ficha.perfil;
        perfilImg.dataset.base64 = ficha.perfil;
    } else if (perfilImg) {
        perfilImg.src = '../assets/icons/null.png';
        perfilImg.dataset.base64 = '';
    }
    if (ficha.pericias) {
        var inputs = document.querySelectorAll('.pericia-valor');
        for (var i = 0; i < inputs.length; i++) {
            var nomePer = inputs[i].dataset.pericia;
            if (nomePer && ficha.pericias[nomePer] !== undefined) {
                inputs[i].value = ficha.pericias[nomePer];
            }
        }
    }
    if (typeof window.carregarHabilidadesUI === 'function') {
        var habilidades = ficha.habilidades || [];
        var ids = [];
        for (var h = 0; h < habilidades.length; h++) {
            var hab = habilidades[h];
            if (typeof hab === 'string') { ids.push(hab); }
            else if (hab && hab.id) { ids.push(hab.id); }
            else if (hab && hab.nome) { ids.push(hab.nome.replace(/\s+/g, '-').toLowerCase()); }
        }
        window.carregarHabilidadesUI(ids);
    }
    if (typeof window.carregarEquipamentosUI === 'function') {
        var equipamentos = ficha.equipamentos || [];
        var equipFormatados = [];
        for (var e = 0; e < equipamentos.length; e++) {
            var eq = equipamentos[e];
            if (typeof eq === 'string') { equipFormatados.push({ id: Date.now() + Math.random() * 1000, conteudo: eq }); }
            else { equipFormatados.push(eq); }
        }
        window.carregarEquipamentosUI(equipFormatados);
    }
    var historiaEl = document.getElementById('historia');
    if (historiaEl) historiaEl.value = ficha.historia || '';
    var obsEl = document.getElementById('observacoes');
    if (obsEl) obsEl.value = ficha.observacoes || '';
    preencherClasse();
    if (typeof window.atualizarPontosPericias === 'function') { window.atualizarPontosPericias(); }
    if (typeof window.aplicarBonusPericias === 'function') { window.aplicarBonusPericias(); }
    if (typeof window.atualizarTotaisPericias === 'function') { window.atualizarTotaisPericias(); }
}

function carregarAutomatico() {
    var dados = localStorage.getItem('fichaPowerEyes');
    if (dados) {
        try {
            var ficha = JSON.parse(dados);
            preencherFicha(ficha);
        } catch (e) {
            try {
                if (typeof window.parseFicha === 'function') {
                    var resultado = window.parseFicha(dados);
                    if (resultado && resultado.sucesso && resultado.personagem) {
                        preencherFicha(resultado.personagem);
                    }
                }
            } catch (err) {}
        }
    }
}

function exportarFicha() {
    var dados = localStorage.getItem('fichaPowerEyes');
    if (!dados) { alert('Nenhuma ficha para exportar.'); return; }
    try { JSON.parse(dados); salvarFicha(); dados = localStorage.getItem('fichaPowerEyes'); } catch (e) {}
    var blob = new Blob([dados], { type: 'text/plain;charset=utf-8' });
    var url = URL.createObjectURL(blob);
    var a = document.createElement('a');
    a.href = url;
    var nomeEl = document.getElementById('personagem');
    var nome = nomeEl ? (nomeEl.value || 'personagem') : 'personagem';
    a.download = 'ficha_' + nome + '.txt';
    a.click();
    URL.revokeObjectURL(url);
}

function importarFicha() {
    var input = document.createElement('input');
    input.type = 'file';
    input.accept = '.txt,.json';
    input.onchange = function(e) {
        var file = e.target.files[0];
        if (!file) return;
        var reader = new FileReader();
        reader.onload = function(event) {
            try {
                var conteudo = event.target.result;
                try {
                    var ficha = JSON.parse(conteudo);
                    preencherFicha(ficha);
                    alert('Ficha importada com sucesso!');
                    return;
                } catch (jsonError) {
                    if (typeof window.parseFicha === 'function') {
                        var resultado = window.parseFicha(conteudo);
                        if (resultado && resultado.sucesso && resultado.personagem) {
                            preencherFicha(resultado.personagem);
                            var msg = 'Ficha importada com sucesso!';
                            if (resultado.avisos && resultado.avisos.length > 0) {
                                msg += '\n\nAvisos:\n- ' + resultado.avisos.join('\n- ');
                            }
                            alert(msg);
                            return;
                        }
                        alert('Erro ao importar a ficha.');
                    } else {
                        alert('Parser nao disponivel.');
                    }
                }
            } catch (err) {
                alert('Erro ao importar ficha: ' + err.message);
            }
        };
        reader.readAsText(file);
    };
    input.click();
}

function limparFicha() {
    if (!confirm('Tem certeza que deseja limpar a ficha?')) { return; }
    var elementos = document.querySelectorAll('input, select, textarea');
    for (var i = 0; i < elementos.length; i++) {
        var el = elementos[i];
        if (el.type === 'text' || el.tagName === 'TEXTAREA') { el.value = ''; }
        else if (el.type === 'number') { el.value = 0; }
        else if (el.tagName === 'SELECT') { el.selectedIndex = 0; }
    }
    var perfilImg = document.getElementById('perfil-preview');
    if (perfilImg) { perfilImg.src = '../assets/icons/null.png'; perfilImg.dataset.base64 = ''; }
    var upload = document.getElementById('perfil-upload');
    if (upload) upload.value = '';
    if (typeof window.limparHabilidadesUI === 'function') { window.limparHabilidadesUI(); }
    if (typeof window.limparEquipamentosUI === 'function') { window.limparEquipamentosUI(); }
    var atributos = document.querySelectorAll('.atributo-classe-valor');
    for (var j = 0; j < atributos.length; j++) { atributos[j].textContent = '---'; }
    var bonus = document.querySelectorAll('.pericia-bonus');
    for (var k = 0; k < bonus.length; k++) { bonus[k].textContent = '+0'; }
    var totais = document.querySelectorAll('.pericia-total');
    for (var l = 0; l < totais.length; l++) { totais[l].textContent = '+0'; }
    localStorage.removeItem('fichaPowerEyes');
    alert('Ficha limpa com sucesso!');
}

document.addEventListener('DOMContentLoaded', function() {
    var classeSelect = document.getElementById('classe');
    if (classeSelect) {
        classeSelect.addEventListener('change', function() {
            preencherClasse();
            if (typeof window.carregarHabilidadesClasse === 'function') {
                window.carregarHabilidadesClasse();
            }
        });
    }
    var racaSelect = document.getElementById('raca');
    if (racaSelect) {
        racaSelect.addEventListener('change', function() {
            if (typeof window.aplicarBonusPericias === 'function') { window.aplicarBonusPericias(); }
            if (typeof window.carregarHabilidadesRaciais === 'function') { window.carregarHabilidadesRaciais(); }
        });
    }
    var vinculoSelect = document.getElementById('vinculo');
    if (vinculoSelect) {
        vinculoSelect.addEventListener('change', function() {
            if (typeof window.aplicarBonusPericias === 'function') { window.aplicarBonusPericias(); }
        });
    }
    carregarAutomatico();
});

document.addEventListener('keydown', function(e) {
    if (e.ctrlKey && e.key === 's') { e.preventDefault(); salvarFicha(); }
});