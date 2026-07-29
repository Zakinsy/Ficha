// ========================================
// POWER EYES - SIMULADOR DE COMBATE
// ARQUIVO: ui.js
// DESCRIÇÃO: Interface do usuário - gerenciamento de DOM e eventos
// ========================================

// ===== CLASSE UI =====
class UI {
    
    // ===== CONSTRUTOR =====
    constructor() {
        this.debug = window.CONFIG?.DEBUG || false;
        this.personagens = [];
        this.inimigo = { ...window.CONFIG?.DEFAULT_INIMIGO };
        this.resultado = null;
        
        // Referências DOM
        this.elementos = {};
        
        this.inicializar();
    }

    // ===== INICIALIZAR =====
    inicializar() {
        if (document.readyState === 'loading') {
            document.addEventListener('DOMContentLoaded', () => this.carregarElementos());
        } else {
            this.carregarElementos();
        }
    }

    // ===== CARREGAR ELEMENTOS DOM =====
    carregarElementos() {
        // Importação
        this.elementos.textareaFicha = document.getElementById('ficha-texto');
        this.elementos.btnImportar = document.getElementById('btn-importar');
        this.elementos.btnLimparTexto = document.getElementById('btn-limpar-texto');
        this.elementos.uploadInput = document.getElementById('ficha-upload');
        this.elementos.uploadHint = document.getElementById('arquivo-selecionado');
        this.elementos.uploadArea = document.querySelector('.import-upload-area');
        
        // Party
        this.elementos.listaParty = document.getElementById('lista-party');
        this.elementos.contadorParty = document.getElementById('contador-party');
        this.elementos.btnLimparParty = document.getElementById('btn-limpar-party');
        
        // Inimigo
        this.elementos.inputNome = document.getElementById('inimigo-nome');
        this.elementos.inputDefesa = document.getElementById('inimigo-defesa');
        this.elementos.inputEvasiva = document.getElementById('inimigo-evasiva');
        this.elementos.inputVida = document.getElementById('inimigo-vida');
        this.elementos.selectTemplate = document.getElementById('inimigo-template');
        this.elementos.btnAplicarTemplate = document.getElementById('btn-aplicar-template');
        
        // Simulação
        this.elementos.btnSimular = document.getElementById('btn-simular');
        
        // Resultados
        this.elementos.divResultados = document.getElementById('resultados');
        this.elementos.divMetricas = document.getElementById('metricas');
        this.elementos.tabelaDPR = document.getElementById('tabela-dpr');
        this.elementos.divAnaliseDefesa = document.getElementById('analise-defesa');
        this.elementos.divRecomendacoes = document.getElementById('recomendacoes');
        this.elementos.divAnaliseClasse = document.getElementById('analise-classe');
        this.elementos.divSobrevivencia = document.getElementById('sobrevivencia');
        
        // Ações
        this.elementos.btnCopiar = document.getElementById('btn-copiar');
        this.elementos.btnBaixar = document.getElementById('btn-baixar');
        this.elementos.btnExportarCSV = document.getElementById('btn-exportar-csv');
        
        // Configurar eventos
        this.configurarEventos();
        
        // Carregar templates
        this.carregarTemplates();
        
        // Carregar party salva
        this.carregarPartySalva();
        
        if (this.debug) {
            console.log('🖥️ UI inicializada com sucesso!');
        }
    }

    // ===== CONFIGURAR EVENTOS =====
    configurarEventos() {
        // Importar ficha
        this.elementos.btnImportar?.addEventListener('click', () => this.importarFicha());
        this.elementos.btnLimparTexto?.addEventListener('click', () => this.limparTexto());
        
        // Upload de arquivo
        this.elementos.uploadInput?.addEventListener('change', (e) => this.uploadFicha(e));
        
        // Party
        this.elementos.btnLimparParty?.addEventListener('click', () => this.limparParty());
        
        // Templates
        this.elementos.btnAplicarTemplate?.addEventListener('click', () => this.aplicarTemplate());
        this.elementos.selectTemplate?.addEventListener('change', () => this.aplicarTemplate());
        
        // Simular
        this.elementos.btnSimular?.addEventListener('click', () => this.simular());
        
        // Ações
        this.elementos.btnCopiar?.addEventListener('click', () => this.copiarRelatorio());
        this.elementos.btnBaixar?.addEventListener('click', () => this.baixarRelatorio());
        this.elementos.btnExportarCSV?.addEventListener('click', () => this.exportarCSV());
        
        // Teclas de atalho
        document.addEventListener('keydown', (e) => {
            if (e.ctrlKey && e.key === 'Enter') {
                e.preventDefault();
                this.simular();
            }
        });
    }

    // ===== UPLOAD DE FICHA =====
    uploadFicha(event) {
        const input = event.target;
        const file = input.files[0];
        
        if (!file) return;
        
        const hint = this.elementos.uploadHint;
        const uploadArea = this.elementos.uploadArea;
        
        // Validar extensão
        const extensoesValidas = ['.txt', '.json'];
        const nomeArquivo = file.name.toLowerCase();
        const extensao = nomeArquivo.substring(nomeArquivo.lastIndexOf('.'));
        
        if (!extensoesValidas.includes(extensao)) {
            uploadArea?.classList.add('invalido');
            if (hint) {
                hint.textContent = '❌ Arquivo inválido! Use .txt ou .json';
                hint.className = 'import-upload-hint';
            }
            setTimeout(() => {
                uploadArea?.classList.remove('invalido');
                if (hint) {
                    hint.textContent = 'Nenhum arquivo selecionado';
                    hint.className = 'import-upload-hint';
                }
            }, 3000);
            return;
        }
        
        // Ler arquivo
        const reader = new FileReader();
        reader.onload = (e) => {
            try {
                const conteudo = e.target.result;
                
                // Verificar se é JSON (ficha exportada)
                let dados = conteudo;
                let isJson = false;
                
                try {
                    const json = JSON.parse(conteudo);
                    if (json.personagem || json.nome || Array.isArray(json)) {
                        isJson = true;
                        dados = json;
                    }
                } catch (err) {
                    isJson = false;
                }
                
                // Processar dependendo do formato
                if (isJson) {
                    this.processarJsonFicha(dados);
                } else {
                    this.processarTxtFicha(conteudo);
                }
                
                // Atualizar hint
                if (hint) {
                    hint.textContent = `✅ ${file.name} (${isJson ? 'JSON' : 'TXT'})`;
                    hint.className = 'import-upload-hint arquivo-carregado';
                }
                
                // Limpar input
                input.value = '';
                
            } catch (error) {
                console.error('Erro ao ler arquivo:', error);
                if (hint) {
                    hint.textContent = '❌ Erro ao ler arquivo: ' + error.message;
                    hint.className = 'import-upload-hint';
                }
            }
        };
        
        reader.onerror = () => {
            if (hint) {
                hint.textContent = '❌ Erro ao ler o arquivo';
                hint.className = 'import-upload-hint';
            }
        };
        
        reader.readAsText(file);
    }

    // ===== PROCESSAR JSON FICHA =====
    processarJsonFicha(dados) {
        if (Array.isArray(dados)) {
            dados.forEach(item => this.importarPersonagemJson(item));
            this.mostrarSucesso(`${dados.length} personagens importados do arquivo!`);
            this.salvarParty();
            return;
        }
        
        this.importarPersonagemJson(dados);
        this.mostrarSucesso(`Personagem "${dados.nome || 'desconhecido'}" importado com sucesso!`);
        this.salvarParty();
    }

    // ===== IMPORTAR PERSONAGEM DO JSON =====
    importarPersonagemJson(data) {
        const personagem = {
            nome: data.nome || data.personagem || 'Sem nome',
            jogador: data.jogador || '',
            raca: data.raca || '',
            classe: data.classe || '',
            vinculo: data.vinculo || '',
            elementoPrimario: data.elementoPrimario || '',
            elementoSecundario: data.elementoSecundario || '',
            vidaMaxima: data.vidaMaxima || 80,
            defesa: data.defesa || 0,
            evasiva: data.evasiva || 0,
            precisao: data.precisao || 10,
            letalidade: data.letalidade || 1,
            penetracao: data.penetracao || 0,
            toleranciaMaxima: data.toleranciaMaxima || 18,
            dadoDano: data.dadoDano || 'd6',
            modificador: data.modificador || 0,
            pericias: data.pericias || this.inicializarPericias(),
            habilidades: data.habilidades || [],
            equipamentos: data.equipamentos || [],
            historia: data.historia || '',
            observacoes: data.observacoes || ''
        };
        
        // Garantir que habilidades tenham os campos necessários
        personagem.habilidades = personagem.habilidades.map(h => ({
            id: h.id || Math.random(),
            nome: h.nombre || h.nome || 'Habilidade',
            tipo: h.tipo || 'normal',
            dano: h.dano || '?',
            elemento: h.elemento || '?',
            alvo: h.alvo || 'Individual',
            custo: h.custo || 0,
            descricao: h.descricao || '',
            condicao: h.condicao || null
        }));
        
        this.adicionarPersonagem(personagem);
    }

    // ===== PROCESSAR TXT FICHA =====
    processarTxtFicha(conteudo) {
        const resultado = window.parseFicha ? window.parseFicha(conteudo) : null;
        
        if (!resultado || !resultado.sucesso) {
            const erros = resultado?.erros || ['Erro ao processar a ficha.'];
            this.mostrarErro('Erro ao importar: ' + erros.join(' | '));
            return;
        }
        
        const personagem = resultado.personagem;
        if (!personagem) {
            this.mostrarErro('Não foi possível extrair os dados da ficha.');
            return;
        }
        
        this.adicionarPersonagem(personagem);
        this.salvarParty();
        
        if (resultado.avisos && resultado.avisos.length > 0) {
            this.mostrarAviso('Importado com avisos: ' + resultado.avisos.join(' | '));
        } else {
            this.mostrarSucesso(`Personagem "${personagem.nome}" importado com sucesso!`);
        }
    }

    // ===== INICIALIZAR PERÍCIAS =====
    inicializarPericias() {
        const pericias = {};
        const nomes = window.NOMES_PERICIA || {};
        for (let key in nomes) {
            pericias[key] = 0;
        }
        return pericias;
    }

    // ===== CARREGAR TEMPLATES =====
    carregarTemplates() {
        const select = this.elementos.selectTemplate;
        if (!select) return;
        
        select.innerHTML = '<option value="">-- Selecione um template --</option>';
        
        const templates = window.TEMPLATES || {};
        for (let nome in templates) {
            const option = document.createElement('option');
            option.value = nome;
            const dados = templates[nome];
            option.textContent = `${nome} (Def ${dados.defesa}, Eva ${dados.evasiva}, Vida ${dados.vida})`;
            select.appendChild(option);
        }
        
        if (window.CONFIG?.TEMPLATE_PADRAO) {
            select.value = window.CONFIG.TEMPLATE_PADRAO;
            this.aplicarTemplate();
        }
    }

    // ===== APLICAR TEMPLATE =====
    aplicarTemplate() {
        const select = this.elementos.selectTemplate;
        if (!select) return;
        
        const nome = select.value;
        if (!nome) return;
        
        const templates = window.TEMPLATES || {};
        const dados = templates[nome];
        if (!dados) return;
        
        this.elementos.inputNome.value = nome;
        this.elementos.inputDefesa.value = dados.defesa;
        this.elementos.inputEvasiva.value = dados.evasiva;
        this.elementos.inputVida.value = dados.vida;
        
        this.inimigo.nome = nome;
        this.inimigo.defesa = dados.defesa;
        this.inimigo.evasiva = dados.evasiva;
        this.inimigo.vida = dados.vida;
        
        if (this.debug) {
            console.log(`📋 Template aplicado: ${nome}`);
        }
    }

    // ===== IMPORTAR FICHA =====
    importarFicha() {
        const textarea = this.elementos.textareaFicha;
        if (!textarea) return;
        
        const texto = textarea.value;
        if (!texto || texto.trim() === '') {
            this.mostrarErro('Cole o texto da ficha antes de importar, ou use o upload de arquivo.');
            return;
        }
        
        this.processarTxtFicha(texto);
        textarea.value = '';
        this.salvarParty();
    }

    // ===== ADICIONAR PERSONAGEM =====
    adicionarPersonagem(personagem) {
        this.personagens.push(personagem);
        this.renderizarParty();
        this.atualizarContador();
    }

    // ===== REMOVER PERSONAGEM =====
    removerPersonagem(index) {
        if (index < 0 || index >= this.personagens.length) return;
        
        const nome = this.personagens[index].nome;
        this.personagens.splice(index, 1);
        this.renderizarParty();
        this.atualizarContador();
        
        if (this.personagens.length === 0) {
            this.limparResultados();
        }
        
        this.mostrarSucesso(`Personagem "${nome}" removido.`);
        this.salvarParty();
    }

    // ===== RENDERIZAR PARTY =====
    renderizarParty() {
        const lista = this.elementos.listaParty;
        if (!lista) return;
        
        if (this.personagens.length === 0) {
            lista.innerHTML = `
                <div class="party-empty">
                    <p>Nenhum personagem na party.</p>
                    <p style="font-size: 0.8rem; opacity: 0.6;">Importe fichas para começar.</p>
                </div>
            `;
            return;
        }
        
        let html = '';
        this.personagens.forEach((p, index) => {
            const nomeClasse = window.NOMES_CLASSES?.[p.classe] || p.classe || '?';
            const nomeRaca = window.NOMES_RACAS?.[p.raca] || p.raca || '?';
            
            html += `
                <div class="party-item">
                    <div class="party-item-info">
                        <span class="party-item-nome">${p.nome || 'Sem nome'}</span>
                        <span class="party-item-classe">${nomeClasse}</span>
                        <span class="party-item-raca">${nomeRaca}</span>
                    </div>
                    <button class="btn-danger btn-sm" data-index="${index}">✕</button>
                </div>
            `;
        });
        
        lista.innerHTML = html;
        
        lista.querySelectorAll('.btn-danger').forEach(btn => {
            btn.addEventListener('click', () => {
                const index = parseInt(btn.dataset.index);
                this.removerPersonagem(index);
            });
        });
    }

    // ===== ATUALIZAR CONTADOR =====
    atualizarContador() {
        const contador = this.elementos.contadorParty;
        if (contador) {
            contador.textContent = this.personagens.length;
        }
    }

    // ===== LIMPAR TEXTO =====
    limparTexto() {
        const textarea = this.elementos.textareaFicha;
        if (textarea) {
            textarea.value = '';
        }
        const hint = this.elementos.uploadHint;
        if (hint) {
            hint.textContent = 'Nenhum arquivo selecionado';
            hint.className = 'import-upload-hint';
        }
        const uploadArea = this.elementos.uploadArea;
        if (uploadArea) {
            uploadArea.classList.remove('invalido');
        }
        const uploadInput = this.elementos.uploadInput;
        if (uploadInput) {
            uploadInput.value = '';
        }
    }

    // ===== LIMPAR PARTY =====
    limparParty() {
        if (this.personagens.length === 0) return;
        
        if (!confirm('Tem certeza que deseja remover todos os personagens?')) return;
        
        this.personagens = [];
        this.renderizarParty();
        this.atualizarContador();
        this.limparResultados();
        this.salvarParty();
        
        this.mostrarSucesso('Party limpa com sucesso!');
    }

    // ===== LIMPAR RESULTADOS =====
    limparResultados() {
        this.resultado = null;
        this.elementos.divResultados.innerHTML = `
            <div class="party-empty">
                <p>Nenhum resultado para exibir.</p>
                <p style="font-size: 0.8rem; opacity: 0.6;">Configure o inimigo e clique em "Simular".</p>
            </div>
        `;
    }

    // ===== SALVAR PARTY =====
    salvarParty() {
        try {
            const dados = this.personagens.map(p => ({
                nome: p.nome,
                jogador: p.jogador,
                raca: p.raca,
                classe: p.classe,
                vinculo: p.vinculo,
                elementoPrimario: p.elementoPrimario,
                elementoSecundario: p.elementoSecundario,
                vidaMaxima: p.vidaMaxima,
                defesa: p.defesa,
                evasiva: p.evasiva,
                precisao: p.precisao,
                letalidade: p.letalidade,
                penetracao: p.penetracao,
                toleranciaMaxima: p.toleranciaMaxima,
                dadoDano: p.dadoDano,
                modificador: p.modificador,
                pericias: p.pericias,
                habilidades: p.habilidades,
                equipamentos: p.equipamentos,
                historia: p.historia,
                observacoes: p.observacoes
            }));
            localStorage.setItem('partyPowerEyes', JSON.stringify(dados));
        } catch (e) {
            console.warn('Erro ao salvar party:', e);
        }
    }

    // ===== CARREGAR PARTY SALVA =====
    carregarPartySalva() {
        try {
            const dados = localStorage.getItem('partyPowerEyes');
            if (!dados) return;
            
            const personagens = JSON.parse(dados);
            if (!Array.isArray(personagens) || personagens.length === 0) return;
            
            this.personagens = personagens;
            this.renderizarParty();
            this.atualizarContador();
            
            if (this.debug) {
                console.log(`📂 Party carregada: ${personagens.length} personagens`);
            }
        } catch (e) {
            console.warn('Erro ao carregar party:', e);
        }
    }

    // ===== SIMULAR =====
    simular() {
        if (this.personagens.length === 0) {
            this.mostrarErro('Adicione pelo menos um personagem à party.');
            return;
        }
        
        this.inimigo.nome = this.elementos.inputNome.value || 'Inimigo';
        this.inimigo.defesa = parseInt(this.elementos.inputDefesa.value) || 0;
        this.inimigo.evasiva = parseInt(this.elementos.inputEvasiva.value) || 0;
        this.inimigo.vida = parseInt(this.elementos.inputVida.value) || 1;
        
        if (this.inimigo.vida <= 0) {
            this.mostrarErro('O inimigo precisa ter vida maior que 0.');
            return;
        }
        
        const motor = new MotorCombate();
        this.resultado = motor.simular(this.personagens, this.inimigo);
        
        if (!this.resultado.sucesso) {
            this.mostrarErro(this.resultado.erro || 'Erro na simulação.');
            return;
        }
        
        this.renderizarResultados(this.resultado);
        this.coletarDados(this.resultado);
        this.mostrarSucesso('Simulação concluída!');
    }

    // ===== RENDERIZAR RESULTADOS =====
    renderizarResultados(resultado) {
        this.renderizarMetricas(resultado);
        this.renderizarTabelaDPR(resultado);
        this.renderizarAnaliseDefesa(resultado);
        this.renderizarAnaliseClasse(resultado);
        this.renderizarSobrevivencia(resultado);
        this.renderizarRecomendacoes(resultado);
    }

    // ===== RENDERIZAR MÉTRICAS =====
    renderizarMetricas(resultado) {
        const container = this.elementos.divMetricas;
        if (!container) return;
        
        const vitoria = resultado.vitoria;
        const rodadas = resultado.rodadas === Infinity ? '∞' : resultado.rodadas;
        
        container.innerHTML = `
            <div class="metricas-grid">
                <div class="metrica-card">
                    <span class="valor">${resultado.dprTotal.toFixed(2)}</span>
                    <span class="label">DPR Total</span>
                </div>
                <div class="metrica-card">
                    <span class="valor">${rodadas}</span>
                    <span class="label">Rodadas Estimadas</span>
                </div>
                <div class="metrica-card ${vitoria ? 'vitoria' : 'derrota'}">
                    <span class="valor">${vitoria ? '✅ Sim' : '❌ Não'}</span>
                    <span class="label">Vitória</span>
                </div>
            </div>
        `;
    }

    // ===== RENDERIZAR TABELA DPR =====
    renderizarTabelaDPR(resultado) {
        const container = this.elementos.tabelaDPR;
        if (!container) return;
        
        if (!resultado.detalhes || resultado.detalhes.length === 0) {
            container.innerHTML = '<p style="color: var(--text-secondary);">Nenhum dado disponível.</p>';
            return;
        }
        
        let html = `
            <table class="tabela-dpr">
                <thead>
                    <tr>
                        <th>Personagem</th>
                        <th>Classe</th>
                        <th>DPR</th>
                        <th>Acerto</th>
                        <th>Dano</th>
                        <th>Penetração</th>
                    </tr>
                </thead>
                <tbody>
        `;
        
        resultado.detalhes.forEach(d => {
            const nomeClasse = window.NOMES_CLASSES?.[d.classe] || d.classe || '?';
            html += `
                <tr>
                    <td>${d.nome || '?'}</td>
                    <td>${nomeClasse}</td>
                    <td class="dpr-destaque">${d.dpr.toFixed(2)}</td>
                    <td>${(d.chanceAcerto * 100).toFixed(0)}%</td>
                    <td>${d.danoEfetivo.toFixed(2)}</td>
                    <td>${d.penetracao || 0}</td>
                </tr>
            `;
        });
        
        html += '</tbody></table>';
        container.innerHTML = html;
    }

    // ===== RENDERIZAR ANÁLISE POR DEFESA =====
    renderizarAnaliseDefesa(resultado) {
        const container = this.elementos.divAnaliseDefesa;
        if (!container) return;
        
        if (!resultado.analisePorDefesa || resultado.analisePorDefesa.length === 0) {
            container.innerHTML = '<p style="color: var(--text-secondary);">Nenhum dado disponível.</p>';
            return;
        }
        
        let html = '<div class="analise-defesa">';
        resultado.analisePorDefesa.forEach(item => {
            html += `
                <div class="analise-defesa-item">
                    <span class="defesa">Def ${item.defesa}</span>
                    <span class="dpr">${item.dprTotal.toFixed(2)}</span>
                </div>
            `;
        });
        html += '</div>';
        
        container.innerHTML = html;
    }

    // ===== RENDERIZAR ANÁLISE POR CLASSE =====
    renderizarAnaliseClasse(resultado) {
        const container = this.elementos.divAnaliseClasse;
        if (!container) return;
        
        if (!resultado.analisePorClasse || Object.keys(resultado.analisePorClasse).length === 0) {
            container.innerHTML = '<p style="color: var(--text-secondary);">Nenhum dado disponível.</p>';
            return;
        }
        
        let html = '<div class="analise-defesa">';
        for (let classe in resultado.analisePorClasse) {
            const dados = resultado.analisePorClasse[classe];
            const nomeClasse = window.NOMES_CLASSES?.[classe] || classe;
            html += `
                <div class="analise-defesa-item" style="grid-column: span 2;">
                    <span class="defesa">${nomeClasse}</span>
                    <span class="dpr">DPR: ${dados.dprMedio.toFixed(2)} (${dados.count}x)</span>
                    <span style="font-size: 0.6rem; color: var(--text-secondary);">
                        Acerto: ${(dados.acertoMedio * 100).toFixed(0)}%
                    </span>
                </div>
            `;
        }
        html += '</div>';
        
        container.innerHTML = html;
    }

    // ===== RENDERIZAR SOBREVIVÊNCIA =====
    renderizarSobrevivencia(resultado) {
        const container = this.elementos.divSobrevivencia;
        if (!container) return;
        
        if (!resultado.sobrevivencia) {
            container.innerHTML = '<p style="color: var(--text-secondary);">Nenhum dado disponível.</p>';
            return;
        }
        
        const s = resultado.sobrevivencia;
        const rodadas = s.rodadasSobrevivencia === Infinity ? '∞' : s.rodadasSobrevivencia;
        
        container.innerHTML = `
            <div class="metricas-grid" style="grid-template-columns: 1fr 1fr 1fr;">
                <div class="metrica-card">
                    <span class="valor">${s.vidaTotal}</span>
                    <span class="label">Vida Total</span>
                </div>
                <div class="metrica-card">
                    <span class="valor">${s.danoPorRodada.toFixed(2)}</span>
                    <span class="label">Dano/rodada do Inimigo</span>
                </div>
                <div class="metrica-card">
                    <span class="valor">${rodadas}</span>
                    <span class="label">Rodadas de Sobrevivência</span>
                </div>
            </div>
        `;
    }

    // ===== RENDERIZAR RECOMENDAÇÕES =====
    renderizarRecomendacoes(resultado) {
        const container = this.elementos.divRecomendacoes;
        if (!container) return;
        
        if (!resultado.recomendacoes || resultado.recomendacoes.length === 0) {
            container.innerHTML = '<p style="color: var(--text-secondary);">Nenhuma recomendação disponível.</p>';
            return;
        }
        
        let html = '<div class="recomendacoes">';
        resultado.recomendacoes.forEach(rec => {
            const nivel = rec.nivel || 'sugestao';
            html += `
                <div class="recomendacao ${nivel}">
                    <span class="tag">${this.getTagNivel(nivel)}</span>
                    ${rec.texto}
                </div>
            `;
        });
        html += '</div>';
        
        container.innerHTML = html;
    }

    // ===== GET TAG NÍVEL =====
    getTagNivel(nivel) {
        const mapa = {
            'critica': '🚨 CRÍTICA',
            'importante': '⚠️ IMPORTANTE',
            'sugestao': '💡 SUGESTÃO'
        };
        return mapa[nivel] || '💡';
    }

    // ===== COLETAR DADOS =====
    coletarDados(resultado) {
        if (!window.CONFIG?.COLETAR_DADOS) return;
        
        this.enviarDiscord(resultado);
        this.enviarGoogleForms(resultado);
        this.salvarHistorico(resultado);
    }

    // ===== ENVIAR PARA DISCORD =====
    enviarDiscord(resultado) {
        const url = window.CONFIG?.DISCORD_WEBHOOK_URL;
        if (!url || url.includes('SEU_ID')) return;
        
        const vitoria = resultado.vitoria ? '✅ VITÓRIA' : '❌ DERROTA';
        const rodadas = resultado.rodadas === Infinity ? '∞' : resultado.rodadas;
        
        let membros = '';
        resultado.detalhes.forEach(d => {
            const nomeClasse = window.NOMES_CLASSES?.[d.classe] || d.classe || '?';
            membros += `- ${d.nome} (${nomeClasse}): ${d.dpr.toFixed(2)} DPR (${(d.chanceAcerto * 100).toFixed(0)}% acerto)\n`;
        });
        
        const payload = {
            embeds: [{
                title: '⚔️ Simulação de Combate - Power Eyes',
                color: resultado.vitoria ? 0x2e7d32 : 0xc62828,
                fields: [
                    {
                        name: '🎯 Inimigo',
                        value: `${resultado.inimigo.nome} (Def ${resultado.inimigo.defesa}, Eva ${resultado.inimigo.evasiva}, Vida ${resultado.inimigo.vida})`,
                        inline: false
                    },
                    {
                        name: '📊 DPR Total',
                        value: `${resultado.dprTotal.toFixed(2)}`,
                        inline: true
                    },
                    {
                        name: '⏱️ Rodadas',
                        value: `${rodadas}`,
                        inline: true
                    },
                    {
                        name: '🏆 Resultado',
                        value: vitoria,
                        inline: true
                    },
                    {
                        name: `👥 Membros (${resultado.party.length})`,
                        value: membros || 'Nenhum membro',
                        inline: false
                    }
                ],
                footer: {
                    text: `Simulação em ${new Date().toLocaleString()}`
                }
            }]
        };
        
        fetch(url, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(payload)
        }).catch(e => console.warn('Erro ao enviar para Discord:', e));
    }

    // ===== ENVIAR PARA GOOGLE FORMS =====
    enviarGoogleForms(resultado) {
        const url = window.CONFIG?.GOOGLE_FORM_URL;
        if (!url || url.includes('SEU_ID')) return;
        
        const formData = new FormData();
        formData.append('entry.1', new Date().toISOString());
        formData.append('entry.2', resultado.party.map(p => p.nome).join(', '));
        formData.append('entry.3', resultado.party.map(p => p.classe).join(', '));
        formData.append('entry.4', resultado.party.length.toString());
        formData.append('entry.5', resultado.inimigo.nome);
        formData.append('entry.6', resultado.inimigo.defesa.toString());
        formData.append('entry.7', resultado.inimigo.evasiva.toString());
        formData.append('entry.8', resultado.inimigo.vida.toString());
        formData.append('entry.9', resultado.dprTotal.toFixed(2));
        formData.append('entry.10', resultado.rodadas.toString());
        formData.append('entry.11', resultado.vitoria ? 'Sim' : 'Não');
        
        fetch(url, {
            method: 'POST',
            mode: 'no-cors',
            body: formData
        }).catch(e => console.warn('Erro ao enviar para Google Forms:', e));
    }

    // ===== SALVAR HISTÓRICO =====
    salvarHistorico(resultado) {
        try {
            const historico = JSON.parse(localStorage.getItem('historicoSimulacoes') || '[]');
            historico.push({
                timestamp: new Date().toISOString(),
                party: resultado.party,
                inimigo: resultado.inimigo,
                dprTotal: resultado.dprTotal,
                rodadas: resultado.rodadas,
                vitoria: resultado.vitoria
            });
            
            if (historico.length > 100) {
                historico.splice(0, historico.length - 100);
            }
            
            localStorage.setItem('historicoSimulacoes', JSON.stringify(historico));
        } catch (e) {
            console.warn('Erro ao salvar histórico:', e);
        }
    }

    // ===== COPIAR RELATÓRIO =====
    copiarRelatorio() {
        if (!this.resultado) {
            this.mostrarErro('Nenhum resultado para copiar.');
            return;
        }
        
        const relatorio = this.formatarRelatorio(this.resultado);
        
        navigator.clipboard.writeText(relatorio).then(() => {
            this.mostrarSucesso('Relatório copiado para a área de transferência!');
        }).catch(() => {
            const textarea = document.createElement('textarea');
            textarea.value = relatorio;
            document.body.appendChild(textarea);
            textarea.select();
            document.execCommand('copy');
            document.body.removeChild(textarea);
            this.mostrarSucesso('Relatório copiado para a área de transferência!');
        });
    }

    // ===== BAIXAR RELATÓRIO =====
    baixarRelatorio() {
        if (!this.resultado) {
            this.mostrarErro('Nenhum resultado para baixar.');
            return;
        }
        
        const relatorio = this.formatarRelatorio(this.resultado);
        const blob = new Blob([relatorio], { type: 'text/plain;charset=utf-8' });
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        const data = new Date().toISOString().slice(0, 10);
        a.download = `simulacao_power_eyes_${data}.txt`;
        a.click();
        URL.revokeObjectURL(url);
        
        this.mostrarSucesso('Relatório baixado com sucesso!');
    }

    // ===== EXPORTAR CSV =====
    exportarCSV() {
        if (!this.resultado || !this.resultado.detalhes) {
            this.mostrarErro('Nenhum resultado para exportar.');
            return;
        }
        
        let csv = 'Data,Nome,Classe,DPR,ChanceAcerto,DanoEfetivo,Penetracao\n';
        const data = new Date().toISOString().slice(0, 10);
        
        this.resultado.detalhes.forEach(d => {
            const nomeClasse = window.NOMES_CLASSES?.[d.classe] || d.classe || '?';
            csv += `${data},${d.nome},${nomeClasse},${d.dpr.toFixed(2)},${(d.chanceAcerto * 100).toFixed(0)}%,${d.danoEfetivo.toFixed(2)},${d.penetracao}\n`;
        });
        
        const blob = new Blob([csv], { type: 'text/csv;charset=utf-8' });
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = `simulacao_power_eyes_${data}.csv`;
        a.click();
        URL.revokeObjectURL(url);
        
        this.mostrarSucesso('CSV exportado com sucesso!');
    }

    // ===== FORMATAR RELATÓRIO =====
    formatarRelatorio(resultado) {
        const vitoria = resultado.vitoria ? 'SIM ✅' : 'NÃO ❌';
        const rodadas = resultado.rodadas === Infinity ? '∞ (nunca)' : resultado.rodadas;
        
        let texto = '';
        texto += '='.repeat(60) + '\n';
        texto += '  POWER EYES - RELATÓRIO DE SIMULAÇÃO\n';
        texto += '='.repeat(60) + '\n\n';
        
        texto += `📅 Data: ${new Date().toLocaleString()}\n\n`;
        
        texto += '👥 PARTY\n';
        texto += '-'.repeat(40) + '\n';
        resultado.party.forEach(p => {
            const nomeClasse = window.NOMES_CLASSES?.[p.classe] || p.classe || '?';
            const nomeRaca = window.NOMES_RACAS?.[p.raca] || p.raca || '?';
            texto += `  ${p.nome} (${nomeClasse} - ${nomeRaca})\n`;
        });
        texto += `  Total: ${resultado.party.length} personagens\n\n`;
        
        texto += '🎯 INIMIGO\n';
        texto += '-'.repeat(40) + '\n';
        texto += `  Nome: ${resultado.inimigo.nome}\n`;
        texto += `  Defesa: ${resultado.inimigo.defesa}\n`;
        texto += `  Evasiva: ${resultado.inimigo.evasiva}\n`;
        texto += `  Vida: ${resultado.inimigo.vida}\n\n`;
        
        texto += '📊 RESULTADOS\n';
        texto += '-'.repeat(40) + '\n';
        texto += `  DPR Total: ${resultado.dprTotal.toFixed(2)}\n`;
        texto += `  Rodadas Estimadas: ${rodadas}\n`;
        texto += `  Vitória: ${vitoria}\n\n`;
        
        texto += '🔍 DETALHES POR PERSONAGEM\n';
        texto += '-'.repeat(40) + '\n';
        resultado.detalhes.forEach(d => {
            const nomeClasse = window.NOMES_CLASSES?.[d.classe] || d.classe || '?';
            texto += `  ${d.nome} (${nomeClasse})\n`;
            texto += `    DPR: ${d.dpr.toFixed(2)}\n`;
            texto += `    Chance de Acerto: ${(d.chanceAcerto * 100).toFixed(0)}%\n`;
            texto += `    Dano Efetivo: ${d.danoEfetivo.toFixed(2)}\n`;
            texto += `    Penetração: ${d.penetracao}\n\n`;
        });
        
        texto += '💡 RECOMENDAÇÕES\n';
        texto += '-'.repeat(40) + '\n';
        if (resultado.recomendacoes && resultado.recomendacoes.length > 0) {
            resultado.recomendacoes.forEach(rec => {
                const tag = this.getTagNivel(rec.nivel || 'sugestao');
                texto += `  ${tag} ${rec.texto}\n`;
            });
        } else {
            texto += '  Nenhuma recomendação disponível.\n';
        }
        
        texto += '\n' + '='.repeat(60) + '\n';
        texto += '  Relatório gerado pelo Power Eyes - Simulador de Combate\n';
        texto += '='.repeat(60) + '\n';
        
        return texto;
    }

    // ===== MENSAGENS =====
    mostrarErro(mensagem) {
        alert('❌ ' + mensagem);
    }
    
    mostrarSucesso(mensagem) {
        alert('✅ ' + mensagem);
    }
    
    mostrarAviso(mensagem) {
        alert('⚠️ ' + mensagem);
    }
}

// ===== INICIALIZAR UI =====
let uiInstance = null;

function iniciarUI() {
    if (!uiInstance) {
        uiInstance = new UI();
    }
    return uiInstance;
}

// ===== EXPORTAÇÃO GLOBAL =====
window.UI = UI;
window.iniciarUI = iniciarUI;

// ===== INICIALIZAR AUTOMATICAMENTE =====
if (document.readyState === 'complete') {
    setTimeout(iniciarUI, 100);
} else {
    document.addEventListener('DOMContentLoaded', iniciarUI);
}

if (window.CONFIG?.DEBUG) {
    console.log('🖥️ UI Power Eyes carregada com sucesso!');
    console.log('✅ Interface pronta para uso.');
}