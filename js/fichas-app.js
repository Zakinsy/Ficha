// FICHAS APP - UI e Interatividade

window.habilidadesSelecionadas = [];
window.equipamentos = [];

window.atualizarPontosPericias = function() {
    var total = 0;
    var inputs = document.querySelectorAll('.pericia-valor');
    for (var i = 0; i < inputs.length; i++) {
        total += parseInt(inputs[i].value) || 0;
    }
    var restante = 7 - total;
    var span = document.getElementById('pontos-restantes');
    if (span) {
        span.textContent = restante;
        span.style.color = restante < 0 ? '#8b1a1a' : '#D4A017';
    }
};

window.aplicarBonusPericias = function() {
    var racaEl = document.getElementById('raca');
    var vinculoEl = document.getElementById('vinculo');
    var raca = racaEl ? (racaEl.value || '') : '';
    var vinculo = vinculoEl ? (vinculoEl.value || '') : '';
    var bonusEls = document.querySelectorAll('.pericia-bonus');
    for (var i = 0; i < bonusEls.length; i++) {
        bonusEls[i].textContent = '+0';
    }
    var bonusRaca = { elfo: { percepcao: 2, conhecimento: 1, vigor: -1, brutalidade: -1 }, fada: { furtividade: 2, encantamento: 1, brutalidade: -1, vigor: -1 }, yangylien: { lideranca: 2, determinacao: 1, enganacao: -1, furtividade: -1 }, trabokaka: { percepcao: 2, pontaria: 1, furtividade: -1, diplomacia: -1 }, natfar: { atletismo: 2, sobrevivencia: 1, furtividade: -1, vigor: -1 }, gsonae: { conhecimento: 2, tatica: 1, vigor: -1, brutalidade: -1 }, dragkkar: { intimidacao: 2, vigor: 1, furtividade: -1, diplomacia: -1 } };
    var bonusVinculo = { mente: { conhecimento: 2, tecnica: 1, vigor: -1, atletismo: -1 }, corpo: {}, alma: { determinacao: 1 }, externo: {}, desvinculado: { vigor: 1, sanidade: 1, determinacao: 1, conhecimento: -1, encantamento: -1 } };
    var bonus = {};
    var bRaca = bonusRaca[raca] || {};
    var bVinculo = bonusVinculo[vinculo] || {};
    for (var key in bRaca) { bonus[key] = bRaca[key]; }
    for (var key in bVinculo) { bonus[key] = bVinculo[key]; }
    for (var pericia in bonus) {
        if (bonus.hasOwnProperty(pericia)) {
            var valor = bonus[pericia];
            var el = document.getElementById('bonus-' + pericia);
            if (el) {
                el.textContent = valor >= 0 ? '+' + valor : '' + valor;
            }
        }
    }
    window.atualizarTotaisPericias();
};

window.atualizarTotaisPericias = function() {
    var pericias = document.querySelectorAll('.pericia');
    for (var i = 0; i < pericias.length; i++) {
        var label = pericias[i].querySelector('label');
        if (!label) continue;
        var nome = label.textContent.trim();
        var nomeId = nome.toLowerCase().replace(/[^a-zA-Z]/g, '');
        var bonusEl = document.getElementById('bonus-' + nomeId);
        var valorInput = pericias[i].querySelector('.pericia-valor');
        var totalEl = document.getElementById('total-' + nomeId);
        if (bonusEl && valorInput && totalEl) {
            var bonus = parseInt(bonusEl.textContent) || 0;
            var valor = parseInt(valorInput.value) || 0;
            var total = bonus + valor;
            totalEl.textContent = total >= 0 ? '+' + total : '' + total;
        }
    }
};

function validarPericia(input) {
    var valor = parseInt(input.value);
    if (isNaN(valor)) { input.value = 0; return; }
    if (valor > 3) { input.value = 3; }
    else if (valor < -3) { input.value = -3; }
    var total = 0;
    var inputs = document.querySelectorAll('.pericia-valor');
    for (var i = 0; i < inputs.length; i++) {
        total += parseInt(inputs[i].value) || 0;
    }
    if (total > 7) {
        var excesso = total - 7;
        var novoValor = parseInt(input.value) - excesso;
        if (novoValor < -3) novoValor = -3;
        input.value = novoValor;
    }
    window.atualizarPontosPericias();
    window.atualizarTotaisPericias();
}

document.addEventListener('DOMContentLoaded', function() {
    var inputs = document.querySelectorAll('.pericia-valor');
    for (var i = 0; i < inputs.length; i++) {
        (function(input) {
            input.addEventListener('keydown', function(e) {
                var teclasPermitidas = ['Backspace', 'Delete', 'Tab', 'Enter', 'Escape', 'ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight', 'Home', 'End', 'PageUp', 'PageDown'];
                if (e.ctrlKey && ['a', 'c', 'v', 'x'].indexOf(e.key.toLowerCase()) !== -1) { return; }
                if (teclasPermitidas.indexOf(e.key) === -1 && !/^[0-9\-]$/.test(e.key)) {
                    e.preventDefault();
                }
            });
            input.addEventListener('blur', function() { validarPericia(this); });
            input.addEventListener('keydown', function(e) { if (e.key === 'Enter') { validarPericia(this); this.blur(); } });
            input.addEventListener('change', function() { validarPericia(this); });
            input.addEventListener('input', function() {
                var valor = parseInt(this.value);
                if (!isNaN(valor)) {
                    if (valor > 3) this.value = 3;
                    if (valor < -3) this.value = -3;
                }
                window.atualizarPontosPericias();
                window.atualizarTotaisPericias();
            });
        })(inputs[i]);
    }
});

window.carregarHabilidadesRaciais = function() {
    var racaEl = document.getElementById('raca');
    var raca = racaEl ? (racaEl.value || '') : '';
    var container = document.getElementById('habilidades-raciais');
    if (!container) return;
    if (!raca || !window.HABILIDADES_RACIAIS || !window.HABILIDADES_RACIAIS[raca]) {
        container.innerHTML = '<p class="habilidades-vazio">Selecione uma raca para ver as habilidades.</p>';
        return;
    }
    var habilidades = window.HABILIDADES_RACIAIS[raca];
    var html = '';
    for (var i = 0; i < habilidades.length; i++) {
        html += window.criarCardHabilidade(habilidades[i], 'racial');
    }
    container.innerHTML = html;
    var cards = document.querySelectorAll('.habilidade-card');
    for (var j = 0; j < cards.length; j++) {
        if (window.habilidadesSelecionadas.indexOf(cards[j].dataset.id) !== -1) {
            cards[j].classList.add('selecionada');
        }
    }
};

window.carregarHabilidadesClasse = function() {
    var classeEl = document.getElementById('classe');
    var classe = classeEl ? (classeEl.value || '') : '';
    var containerNormal = document.getElementById('habilidades-normais');
    var containerEspecial = document.getElementById('habilidades-especiais');
    if (!containerNormal || !containerEspecial) return;
    if (!classe || !window.HABILIDADES_CLASSE || !window.HABILIDADES_CLASSE[classe]) {
        containerNormal.innerHTML = '<p class="habilidades-vazio">Selecione uma classe para ver as habilidades normais.</p>';
        containerEspecial.innerHTML = '<p class="habilidades-vazio">Selecione uma classe para ver as habilidades especiais.</p>';
        return;
    }
    var data = window.HABILIDADES_CLASSE[classe];
    if (data.normais && data.normais.length > 0) {
        var htmlNormal = '';
        for (var i = 0; i < data.normais.length; i++) {
            htmlNormal += window.criarCardHabilidade(data.normais[i], 'normal');
        }
        containerNormal.innerHTML = htmlNormal;
    } else {
        containerNormal.innerHTML = '<p class="habilidades-vazio">Nenhuma habilidade normal disponivel.</p>';
    }
    if (data.especiais && data.especiais.length > 0) {
        var htmlEspecial = '';
        for (var j = 0; j < data.especiais.length; j++) {
            htmlEspecial += window.criarCardHabilidade(data.especiais[j], 'especial');
        }
        containerEspecial.innerHTML = htmlEspecial;
    } else {
        containerEspecial.innerHTML = '<p class="habilidades-vazio">Nenhuma habilidade especial disponivel.</p>';
    }
    var cards = document.querySelectorAll('.habilidade-card');
    for (var k = 0; k < cards.length; k++) {
        if (window.habilidadesSelecionadas.indexOf(cards[k].dataset.id) !== -1) {
            cards[k].classList.add('selecionada');
        }
    }
};

window.criarCardHabilidade = function(habilidade, tipo) {
    var id = habilidade.nome.replace(/\s+/g, '-').toLowerCase();
    var jaSelecionada = window.habilidadesSelecionadas.indexOf(id) !== -1;
    var classeSelecionada = jaSelecionada ? 'selecionada' : '';
    var tipoIcone = (tipo === 'racial') ? 'R' : (tipo === 'normal') ? 'N' : 'E';
    var condicaoHtml = habilidade.condicao ? ('<p class="habilidade-condicao">' + habilidade.condicao + '</p>') : '';
    return '<div class="habilidade-card ' + classeSelecionada + '" data-id="' + id + '" data-tipo="' + tipo + '" onclick="window.toggleHabilidade(\'' + id + '\', \'' + tipo + '\')">' +
        '<div class="habilidade-card-header">' +
            '<span class="habilidade-nome">' + habilidade.nome + '</span>' +
            '<span class="habilidade-tipo ' + tipo + '">' + tipoIcone + '</span>' +
        '</div>' +
        '<div class="habilidade-card-body">' +
            '<span class="habilidade-dano">Dano: ' + habilidade.dano + '</span>' +
            '<span class="habilidade-elemento">Elemento: ' + habilidade.elemento + '</span>' +
            '<span class="habilidade-alvo">Alvo: ' + habilidade.alvo + '</span>' +
            '<span class="habilidade-custo">Custo: ' + habilidade.custo + '</span>' +
            '<p class="habilidade-descricao">' + habilidade.descricao + '</p>' +
            condicaoHtml +
        '</div>' +
    '</div>';
};

window.toggleHabilidade = function(id, tipo) {
    var index = window.habilidadesSelecionadas.indexOf(id);
    var card = document.querySelector('.habilidade-card[data-id="' + id + '"]');
    if (index > -1) {
        window.habilidadesSelecionadas.splice(index, 1);
        if (card) card.classList.remove('selecionada');
    } else {
        if (window.habilidadesSelecionadas.length >= 5) {
            alert('Voce ja selecionou 5 habilidades!');
            return;
        }
        var temRacial = false;
        for (var i = 0; i < window.habilidadesSelecionadas.length; i++) {
            var cardId = window.habilidadesSelecionadas[i];
            var c = document.querySelector('.habilidade-card[data-id="' + cardId + '"]');
            if (c && c.dataset.tipo === 'racial') { temRacial = true; break; }
        }
        if ((tipo === 'normal' || tipo === 'especial') && !temRacial) {
            alert('Voce precisa selecionar pelo menos 1 habilidade racial!');
            return;
        }
        window.habilidadesSelecionadas.push(id);
        if (card) card.classList.add('selecionada');
    }
    var contador = document.getElementById('habilidades-selecionadas');
    if (contador) { contador.textContent = window.habilidadesSelecionadas.length; }
};

window.carregarHabilidadesUI = function(habilidades) {
    window.habilidadesSelecionadas = habilidades || [];
    var contador = document.getElementById('habilidades-selecionadas');
    if (contador) { contador.textContent = window.habilidadesSelecionadas.length; }
    window.carregarHabilidadesRaciais();
    window.carregarHabilidadesClasse();
};

window.limparHabilidadesUI = function() {
    window.habilidadesSelecionadas = [];
    var contador = document.getElementById('habilidades-selecionadas');
    if (contador) { contador.textContent = '0'; }
    var cards = document.querySelectorAll('.habilidade-card');
    for (var i = 0; i < cards.length; i++) { cards[i].classList.remove('selecionada'); }
};

window.renderizarEquipamentos = function() {
    var container = document.getElementById('equipamentos-container');
    if (!container) return;
    if (!window.equipamentos || window.equipamentos.length === 0) {
        container.innerHTML = '<p class="equipamentos-vazio">Nenhum equipamento adicionado. Clique em "+ Adicionar" para comecar.</p>';
        return;
    }
    var html = '';
    for (var i = 0; i < window.equipamentos.length; i++) {
        var equip = window.equipamentos[i];
        html += '<div class="equipamento-card" data-id="' + equip.id + '">' +
            '<div class="equipamento-card-header">' +
                '<span class="equipamento-numero">#' + (i + 1) + '</span>' +
                '<div class="equipamento-acoes">' +
                    '<button class="btn-equipamento-editar" data-id="' + equip.id + '" title="Editar">E</button>' +
                    '<button class="btn-equipamento-excluir" data-id="' + equip.id + '" title="Excluir">X</button>' +
                '</div>' +
            '</div>' +
            '<div class="equipamento-conteudo">' +
                '<textarea class="equipamento-textarea" data-id="' + equip.id + '" placeholder="Descreva seu equipamento...">' + (equip.conteudo || '') + '</textarea>' +
            '</div>' +
        '</div>';
    }
    container.innerHTML = html;
    var editBtns = container.querySelectorAll('.btn-equipamento-editar');
    for (var j = 0; j < editBtns.length; j++) {
        (function(btn) {
            btn.addEventListener('click', function() {
                var id = parseInt(this.dataset.id);
                var textarea = document.querySelector('.equipamento-textarea[data-id="' + id + '"]');
                if (textarea) { textarea.focus(); textarea.select(); }
            });
        })(editBtns[j]);
    }
    var deleteBtns = container.querySelectorAll('.btn-equipamento-excluir');
    for (var k = 0; k < deleteBtns.length; k++) {
        (function(btn) {
            btn.addEventListener('click', function() {
                var id = parseInt(this.dataset.id);
                if (!confirm('Tem certeza que deseja excluir este equipamento?')) return;
                var novoEquip = [];
                for (var e = 0; e < window.equipamentos.length; e++) {
                    if (window.equipamentos[e].id !== id) { novoEquip.push(window.equipamentos[e]); }
                }
                window.equipamentos = novoEquip;
                window.renderizarEquipamentos();
            });
        })(deleteBtns[k]);
    }
    var textareas = container.querySelectorAll('.equipamento-textarea');
    for (var l = 0; l < textareas.length; l++) {
        (function(textarea) {
            textarea.addEventListener('input', function() {
                var id = parseInt(this.dataset.id);
                for (var e = 0; e < window.equipamentos.length; e++) {
                    if (window.equipamentos[e].id === id) {
                        window.equipamentos[e].conteudo = this.value;
                        break;
                    }
                }
            });
        })(textareas[l]);
    }
};

window.adicionarEquipamento = function() {
    var novoEquip = { id: Date.now() + Math.random() * 1000, conteudo: '' };
    window.equipamentos.push(novoEquip);
    window.renderizarEquipamentos();
    var textarea = document.querySelector('.equipamento-textarea[data-id="' + novoEquip.id + '"]');
    if (textarea) { setTimeout(function() { textarea.focus(); }, 100); }
};

window.carregarEquipamentosUI = function(equipamentos) {
    window.equipamentos = [];
    for (var i = 0; i < equipamentos.length; i++) {
        var e = equipamentos[i];
        window.equipamentos.push({ id: e.id || Date.now() + Math.random() * 1000, conteudo: e.conteudo || '' });
    }
    window.renderizarEquipamentos();
};

window.limparEquipamentosUI = function() {
    window.equipamentos = [];
    window.renderizarEquipamentos();
};

document.addEventListener('DOMContentLoaded', function() {
    var uploadInput = document.getElementById('perfil-upload');
    if (uploadInput) {
        uploadInput.addEventListener('change', function(e) {
            var file = e.target.files[0];
            if (!file) return;
            var reader = new FileReader();
            reader.onload = function(event) {
                var img = document.getElementById('perfil-preview');
                if (img) { img.src = event.target.result; img.dataset.base64 = event.target.result; }
            };
            reader.readAsDataURL(file);
        });
    }
    var removeBtn = document.getElementById('perfil-remove-btn');
    if (removeBtn) {
        removeBtn.addEventListener('click', function() {
            var img = document.getElementById('perfil-preview');
            if (img) { img.src = '../assets/icons/null.png'; img.dataset.base64 = ''; }
            var upload = document.getElementById('perfil-upload');
            if (upload) upload.value = '';
        });
    }
    var selects = document.querySelectorAll('.select-com-imagem');
    for (var i = 0; i < selects.length; i++) {
        (function(select) {
            select.addEventListener('change', function() {
                var wrapper = this.closest('.select-wrapper');
                var preview = wrapper ? wrapper.querySelector('.select-preview img') : null;
                if (preview) {
                    var selected = this.options[this.selectedIndex];
                    var icon = selected.getAttribute('data-icon');
                    if (icon && selected.value) { preview.src = icon; }
                    else { preview.src = '../assets/icons/null.png'; }
                }
            });
        })(selects[i]);
    }
    var btnSalvar = document.getElementById('btn-salvar');
    if (btnSalvar) btnSalvar.addEventListener('click', salvarFicha);
    var btnCarregar = document.getElementById('btn-carregar');
    if (btnCarregar) btnCarregar.addEventListener('click', carregarFicha);
    var btnExportar = document.getElementById('btn-exportar');
    if (btnExportar) btnExportar.addEventListener('click', exportarFicha);
    var btnImportar = document.getElementById('btn-importar');
    if (btnImportar) btnImportar.addEventListener('click', importarFicha);
    var btnLimpar = document.getElementById('btn-limpar');
    if (btnLimpar) btnLimpar.addEventListener('click', limparFicha);
    var btnAddEquip = document.getElementById('btn-equipamento-add');
    if (btnAddEquip) btnAddEquip.addEventListener('click', window.adicionarEquipamento);
    window.atualizarPontosPericias();
    window.aplicarBonusPericias();
    window.carregarHabilidadesRaciais();
    window.carregarHabilidadesClasse();
    window.renderizarEquipamentos();
});