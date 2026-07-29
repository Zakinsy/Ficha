// ========================================
// POWER EYES - SIMULADOR DE COMBATE
// ARQUIVO: parser.js
// DESCRIÇÃO: Parser de fichas do sistema Power Eyes
// ========================================

// ===== CLASSE PARSER =====
class ParserPowerEyes {
    
    // ===== CONSTRUTOR =====
    constructor() {
        this.erros = [];
        this.avisos = [];
        this.debug = CONFIG?.DEBUG || false;
    }

    // ===== MÉTODO PRINCIPAL =====
    parse(texto) {
        this.erros = [];
        this.avisos = [];
        
        if (!texto || texto.trim() === '') {
            this.erros.push('Texto da ficha vazio. Cole a ficha e tente novamente.');
            return null;
        }

        if (this.debug) {
            console.log('🔍 Iniciando parse da ficha...');
        }

        try {
            const linhas = texto.split('\n').map(l => l.trim());
            const personagem = this.extrairDados(linhas);
            
            if (!personagem) {
                this.erros.push('Falha ao extrair dados da ficha.');
                return null;
            }

            if (this.erros.length > 0) {
                console.warn('⚠️ Erros encontrados durante o parse:', this.erros);
                return null;
            }

            if (this.debug) {
                console.log('✅ Parse concluído com sucesso!');
                console.log('👤 Personagem:', personagem.nome);
                console.log('📋 Classe:', personagem.classe);
                console.log('🏷️ Raça:', personagem.raca);
            }

            return personagem;

        } catch (erro) {
            this.erros.push('Erro ao processar a ficha: ' + erro.message);
            console.error('❌ Erro no parse:', erro);
            return null;
        }
    }

    // ===== EXTRAIR DADOS PRINCIPAIS =====
    extrairDados(linhas) {
        const personagem = {
            nome: '',
            jogador: '',
            raca: '',
            classe: '',
            vinculo: '',
            elementoPrimario: '',
            elementoSecundario: '',
            vidaMaxima: 0,
            defesa: 0,
            evasiva: 0,
            precisao: 0,
            letalidade: 0,
            penetracao: 0,
            toleranciaMaxima: 0,
            dadoDano: 'd6',
            modificador: 0,
            pericias: this.inicializarPericias(),
            habilidades: [],
            equipamentos: [],
            historia: '',
            observacoes: ''
        };

        let secaoAtual = '';
        let dentroPericias = false;
        let dentroHabilidades = false;
        let dentroEquipamentos = false;
        let dentroHistoria = false;
        let dentroObservacoes = false;
        let linhaHistoria = [];
        let linhaObservacoes = [];

        for (let i = 0; i < linhas.length; i++) {
            const linha = linhas[i];
            
            if (!linha || linha.match(/^[=\-—~]/)) continue;

            // ===== IDENTIFICAR SEÇÕES =====
            if (linha.match(/IDENTIDADE DO HEROI|IDENTIDADE DO HERÓI/i)) {
                secaoAtual = 'identidade';
                continue;
            }
            if (linha.match(/ATRIBUTOS DA CLASSE|ATRIBUTOS DA CLASSE/i)) {
                secaoAtual = 'atributos';
                continue;
            }
            if (linha.match(/PERICIAS|PERÍCIAS/i)) {
                secaoAtual = 'pericias';
                dentroPericias = true;
                continue;
            }
            if (linha.match(/HABILIDADES/i)) {
                secaoAtual = 'habilidades';
                dentroHabilidades = true;
                continue;
            }
            if (linha.match(/EQUIPAMENTOS/i)) {
                secaoAtual = 'equipamentos';
                dentroEquipamentos = true;
                continue;
            }
            if (linha.match(/HISTORIA|HISTÓRIA/i)) {
                secaoAtual = 'historia';
                dentroHistoria = true;
                continue;
            }
            if (linha.match(/OBSERVACOES|OBSERVAÇÕES/i)) {
                secaoAtual = 'observacoes';
                dentroObservacoes = true;
                continue;
            }

            switch (secaoAtual) {
                case 'identidade':
                    this.processarIdentidade(linha, personagem);
                    break;
                case 'atributos':
                    this.processarAtributos(linha, personagem);
                    break;
                case 'pericias':
                    this.processarPericias(linha, personagem);
                    break;
                case 'habilidades':
                    this.processarHabilidades(linha, personagem);
                    break;
                case 'equipamentos':
                    this.processarEquipamentos(linha, personagem);
                    break;
                case 'historia':
                    if (dentroHistoria && !linha.match(/OBSERVACOES|OBSERVAÇÕES/i)) {
                        linhaHistoria.push(linha);
                    }
                    break;
                case 'observacoes':
                    if (dentroObservacoes && !linha.match(/FICHA GERADA|Ficha gerada/i)) {
                        linhaObservacoes.push(linha);
                    }
                    break;
            }
        }

        personagem.historia = linhaHistoria.join('\n').trim();
        personagem.observacoes = linhaObservacoes.join('\n').trim();

        this.validarPersonagem(personagem);

        return personagem;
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

    // ===== EXTRAIR VALOR DE UMA LINHA (MÉTODO ROBUSTO) =====
    extrairValor(linha) {
        let texto = linha.trim();
        
        // Se a linha não tiver conteúdo, retorna vazio
        if (!texto) return '';
        
        // ===== MÉTODO 1: Extrair após ":" ou "：" =====
        let match = texto.match(/^[^:：]+[:：]\s*(.+)$/);
        if (match && match[1].trim()) {
            return match[1].trim();
        }
        
        // ===== MÉTODO 2: Extrair após ":" com múltiplos espaços =====
        match = texto.match(/^[^:：]+[:：]+\s*(.+)$/);
        if (match && match[1].trim()) {
            return match[1].trim();
        }
        
        // ===== MÉTODO 3: Separar por múltiplos espaços =====
        // Ex: "Nome do Personagem:             Aric"
        const partes = texto.split(/\s{2,}/);
        if (partes.length >= 2) {
            // A última parte não vazia é o valor
            for (let i = partes.length - 1; i >= 0; i--) {
                if (partes[i].trim()) {
                    return partes[i].trim();
                }
            }
        }
        
        // ===== MÉTODO 4: Tentar encontrar ":" manualmente =====
        const idx = texto.indexOf(':');
        if (idx > 0 && idx < texto.length - 1) {
            const valor = texto.substring(idx + 1).trim();
            if (valor) return valor;
        }
        
        // ===== MÉTODO 5: Tentar encontrar "：" manualmente =====
        const idx2 = texto.indexOf('：');
        if (idx2 > 0 && idx2 < texto.length - 1) {
            const valor = texto.substring(idx2 + 1).trim();
            if (valor) return valor;
        }
        
        return '';
    }

    // ===== PROCESSAR IDENTIDADE =====
    processarIdentidade(linha, personagem) {
        const valor = this.extrairValor(linha);
        if (!valor) return;

        if (linha.match(/Nome do Personagem|Nome do personagem/i)) {
            personagem.nome = valor;
        }
        else if (linha.match(/Nome do Jogador|Nome do jogador/i)) {
            personagem.jogador = valor;
        }
        else if (linha.match(/Raca|Raça|Raça:/i)) {
            const raca = valor.trim();
            let encontrado = false;
            for (let key in window.NOMES_RACAS || {}) {
                if (window.NOMES_RACAS[key].toLowerCase() === raca.toLowerCase()) {
                    personagem.raca = key;
                    encontrado = true;
                    break;
                }
            }
            if (!encontrado) personagem.raca = raca.toLowerCase();
        }
        else if (linha.match(/Classe:/i)) {
            const classe = valor.trim();
            let encontrado = false;
            for (let key in window.NOMES_CLASSES || {}) {
                if (window.NOMES_CLASSES[key].toLowerCase() === classe.toLowerCase()) {
                    personagem.classe = key;
                    encontrado = true;
                    break;
                }
            }
            if (!encontrado) personagem.classe = classe.toLowerCase();
        }
        else if (linha.match(/Vinculo Magico|Vínculo Mágico|Vinculo:/i)) {
            const vinculo = valor.trim();
            let encontrado = false;
            for (let key in window.NOMES_VINCULOS || {}) {
                if (window.NOMES_VINCULOS[key].toLowerCase().includes(vinculo.toLowerCase())) {
                    personagem.vinculo = key;
                    encontrado = true;
                    break;
                }
            }
            if (!encontrado) personagem.vinculo = vinculo.toLowerCase();
        }
        else if (linha.match(/Elemento Primario|Elemento Primário|Primario:/i)) {
            const elem = valor.trim();
            let encontrado = false;
            for (let key in window.NOMES_ELEMENTOS || {}) {
                if (window.NOMES_ELEMENTOS[key].toLowerCase() === elem.toLowerCase()) {
                    personagem.elementoPrimario = key;
                    encontrado = true;
                    break;
                }
            }
            if (!encontrado) personagem.elementoPrimario = elem.toLowerCase();
        }
        else if (linha.match(/Elemento Secundario|Elemento Secundário|Secundario:/i)) {
            const elem = valor.trim();
            if (elem.toLowerCase() !== 'nenhum' && elem.toLowerCase() !== 'none') {
                let encontrado = false;
                for (let key in window.NOMES_ELEMENTOS || {}) {
                    if (window.NOMES_ELEMENTOS[key].toLowerCase() === elem.toLowerCase()) {
                        personagem.elementoSecundario = key;
                        encontrado = true;
                        break;
                    }
                }
                if (!encontrado) personagem.elementoSecundario = elem.toLowerCase();
            }
        }
    }

    // ===== PROCESSAR ATRIBUTOS =====
    processarAtributos(linha, personagem) {
        const extrairNumero = (texto) => {
            const match = texto.match(/(\d+)/);
            return match ? parseInt(match[1]) : 0;
        };

        const extrairDado = (texto) => {
            const match = texto.match(/(d\d+)/);
            return match ? match[1] : 'd6';
        };

        const valor = this.extrairValor(linha);
        if (!valor) return;

        if (linha.match(/Vida:/i)) {
            const dado = extrairDado(valor);
            if (dado) personagem.dadoDano = dado;
            const num = extrairNumero(valor);
            personagem.vidaMaxima = num || 80;
        }
        else if (linha.match(/Defesa:/i)) {
            personagem.defesa = extrairNumero(valor);
        }
        else if (linha.match(/Evasiva:/i)) {
            personagem.evasiva = extrairNumero(valor);
        }
        else if (linha.match(/Precisão|Precisao:/i)) {
            personagem.precisao = extrairNumero(valor);
        }
        else if (linha.match(/Letalidade:/i)) {
            personagem.letalidade = extrairNumero(valor);
        }
        else if (linha.match(/Penetração|Penetracao:/i)) {
            personagem.penetracao = extrairNumero(valor) || 0;
        }
        else if (linha.match(/Tolerância|Tolerancia:/i)) {
            personagem.toleranciaMaxima = extrairNumero(valor);
        }
        else if (linha.match(/Dado de Dano|Dado:/i)) {
            const dado = extrairDado(valor);
            if (dado) personagem.dadoDano = dado;
        }
        else if (linha.match(/Modificador:/i)) {
            const match = valor.match(/[+-]?\d+/);
            if (match) personagem.modificador = parseInt(match[0]);
        }
    }

    // ===== PROCESSAR PERÍCIAS =====
    processarPericias(linha, personagem) {
        // Formato: "Atletismo: +0 -> total: +0"
        // ou "Atletismo: +0 (bonus: +2) -> total: +2"
        // ou "Atletismo: +0"
        
        let match = linha.match(/^([a-zA-ZÀ-ú]+)\s*[:]?\s*([+-]?\d+)/);
        
        if (!match) {
            // Tenta extrair no formato "Atletismo +0"
            match = linha.match(/^([a-zA-ZÀ-ú]+)\s+([+-]?\d+)/);
        }
        
        if (match) {
            const nome = match[1].toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '');
            const valor = parseInt(match[2]);
            
            let chave = null;
            for (let key in window.NOMES_PERICIA || {}) {
                const nomeKey = key.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '');
                if (nomeKey === nome) {
                    chave = key;
                    break;
                }
            }
            
            if (chave && personagem.pericias[chave] !== undefined) {
                personagem.pericias[chave] = valor;
            }
        }
    }

    // ===== PROCESSAR HABILIDADES =====
    processarHabilidades(linha, personagem) {
        const match = linha.match(/^(\d+)\.\s*(.+?)(?:\s*\[(.+?)\])?$/);
        
        if (match) {
            const nome = match[2].trim();
            const tipo = match[3] ? match[3].toLowerCase() : 'normal';
            
            let habilidade = this.encontrarHabilidade(nome, personagem.raca, personagem.classe);
            
            if (habilidade) {
                if (!match[3]) {
                    if (habilidade.tipo) {
                        // Já tem tipo definido
                    } else if (habilidade.racial) {
                        habilidade.tipo = 'racial';
                    } else if (habilidade.especial) {
                        habilidade.tipo = 'especial';
                    } else {
                        habilidade.tipo = 'normal';
                    }
                }
                
                if (!habilidade.id) {
                    habilidade.id = personagem.habilidades.length + 1;
                }
                
                personagem.habilidades.push(habilidade);
            } else {
                personagem.habilidades.push({
                    id: personagem.habilidades.length + 1,
                    nome: nome,
                    tipo: match[3] ? match[3].toLowerCase() : 'normal',
                    dano: '?',
                    elemento: '?',
                    alvo: 'Individual',
                    custo: 0,
                    descricao: 'Habilidade não encontrada no banco de dados',
                    condicao: null
                });
                
                this.avisos.push('Habilidade não encontrada: "' + nome + '"');
            }
        }
    }

    // ===== ENCONTRAR HABILIDADE =====
    encontrarHabilidade(nome, raca, classe) {
        if (raca && window.HABILIDADES_RACIAIS && window.HABILIDADES_RACIAIS[raca]) {
            for (let h of window.HABILIDADES_RACIAIS[raca]) {
                if (h.nome.toLowerCase() === nome.toLowerCase()) {
                    return { ...h, tipo: 'racial', racial: true };
                }
            }
        }
        
        if (classe && window.HABILIDADES_CLASSE && window.HABILIDADES_CLASSE[classe]) {
            const dadosClasse = window.HABILIDADES_CLASSE[classe];
            
            if (dadosClasse.normais) {
                for (let h of dadosClasse.normais) {
                    if (h.nome.toLowerCase() === nome.toLowerCase()) {
                        return { ...h, tipo: 'normal' };
                    }
                }
            }
            
            if (dadosClasse.especiais) {
                for (let h of dadosClasse.especiais) {
                    if (h.nome.toLowerCase() === nome.toLowerCase()) {
                        return { ...h, tipo: 'especial', especial: true };
                    }
                }
            }
        }
        
        return null;
    }

    // ===== PROCESSAR EQUIPAMENTOS =====
    processarEquipamentos(linha, personagem) {
        const match = linha.match(/^(\d+)\.\s*(.+)$/);
        if (match) {
            personagem.equipamentos.push(match[2].trim());
        } else if (linha && !linha.match(/EQUIPAMENTOS/i) && !linha.match(/Nenhum equipamento/i)) {
            if (personagem.equipamentos.length > 0) {
                const ultimo = personagem.equipamentos.length - 1;
                personagem.equipamentos[ultimo] += ' ' + linha;
            }
        }
    }

    // ===== VALIDAR PERSONAGEM =====
    validarPersonagem(personagem) {
        if (!personagem.nome || personagem.nome === 'Sem nome' || personagem.nome === '') {
            this.erros.push('Nome do personagem não encontrado');
        }
        
        if (!personagem.jogador || personagem.jogador === 'Sem jogador' || personagem.jogador === '') {
            this.avisos.push('Nome do jogador não encontrado');
        }
        
        if (!personagem.raca) {
            this.erros.push('Raça não encontrada');
        } else {
            const racaValida = window.NOMES_RACAS && window.NOMES_RACAS[personagem.raca];
            if (!racaValida) {
                this.avisos.push('Raça "' + personagem.raca + '" pode não ser válida');
            }
        }
        
        if (!personagem.classe) {
            this.erros.push('Classe não encontrada');
        } else {
            const dadosClasse = window.DADOS_CLASSES && window.DADOS_CLASSES[personagem.classe];
            if (!dadosClasse) {
                let encontrado = false;
                for (let key in window.NOMES_CLASSES || {}) {
                    if (window.NOMES_CLASSES[key].toLowerCase() === personagem.classe.toLowerCase()) {
                        personagem.classe = key;
                        encontrado = true;
                        break;
                    }
                }
                if (!encontrado) {
                    this.erros.push('Classe inválida: "' + personagem.classe + '"');
                }
            }
        }
        
        let totalPericias = 0;
        for (let key in personagem.pericias) {
            totalPericias += personagem.pericias[key] || 0;
        }
        
        if (totalPericias > 7) {
            this.avisos.push('Total de pontos em perícias (' + totalPericias + ') excede o limite de 7');
        }
        
        if (personagem.habilidades.length === 0) {
            this.avisos.push('Nenhuma habilidade selecionada');
        } else {
            const temRacial = personagem.habilidades.some(h => h.tipo === 'racial');
            if (!temRacial) {
                this.avisos.push('Nenhuma habilidade racial selecionada. Pelo menos 1 é obrigatória.');
            }
        }
    }

    // ===== MÉTODOS DE RELATÓRIO =====
    getErros() {
        return this.erros;
    }

    getAvisos() {
        return this.avisos;
    }

    temErros() {
        return this.erros.length > 0;
    }

    temAvisos() {
        return this.avisos.length > 0;
    }

    formatarRelatorio() {
        let relatorio = '';
        
        if (this.erros.length > 0) {
            relatorio += '❌ ERROS ENCONTRADOS:\n';
            this.erros.forEach(e => relatorio += '  - ' + e + '\n');
            relatorio += '\n';
        }
        
        if (this.avisos.length > 0) {
            relatorio += '⚠️ AVISOS:\n';
            this.avisos.forEach(a => relatorio += '  - ' + a + '\n');
            relatorio += '\n';
        }
        
        if (!relatorio) {
            relatorio = '✅ Ficha importada com sucesso! Nenhum erro ou aviso encontrado.';
        }
        
        return relatorio;
    }
}

// ===== FUNÇÃO DE ATALHO =====
function parseFicha(texto) {
    const parser = new ParserPowerEyes();
    const resultado = parser.parse(texto);
    return {
        personagem: resultado,
        erros: parser.getErros(),
        avisos: parser.getAvisos(),
        relatorio: parser.formatarRelatorio(),
        sucesso: !parser.temErros()
    };
}

// ===== EXPORTAÇÃO GLOBAL =====
window.ParserPowerEyes = ParserPowerEyes;
window.parseFicha = parseFicha;

if (window.CONFIG?.DEBUG) {
    console.log('📄 Parser Power Eyes carregado com sucesso!');
    console.log('🔧 Parser pronto para uso.');
}