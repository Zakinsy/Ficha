// ========================================
// POWER EYES - SIMULADOR DE COMBATE
// ARQUIVO: coleta.js
// DESCRIÇÃO: Coleta de dados para Discord, Google Forms e localStorage
// ========================================

// ===== CLASSE COLETOR =====
class ColetorDados {
    
    // ===== CONSTRUTOR =====
    constructor() {
        this.debug = window.CONFIG?.DEBUG || false;
        this.coletarAtivo = window.CONFIG?.COLETAR_DADOS !== false;
        this.discordUrl = window.CONFIG?.DISCORD_WEBHOOK_URL || '';
        this.googleFormUrl = window.CONFIG?.GOOGLE_FORM_URL || '';
        
        this.historico = [];
        this.carregarHistorico();
        
        if (this.debug) {
            console.log('📊 Coletor de Dados inicializado');
            console.log(`  - Coleta ativa: ${this.coletarAtivo}`);
            console.log(`  - Discord: ${this.discordUrl ? '✅ Configurado' : '❌ Não configurado'}`);
            console.log(`  - Google Forms: ${this.googleFormUrl ? '✅ Configurado' : '❌ Não configurado'}`);
            console.log(`  - Histórico: ${this.historico.length} registros`);
        }
    }

    // ===== CARREGAR HISTÓRICO =====
    carregarHistorico() {
        try {
            const dados = localStorage.getItem('historicoSimulacoes');
            if (dados) {
                this.historico = JSON.parse(dados);
            }
        } catch (e) {
            console.warn('Erro ao carregar histórico:', e);
            this.historico = [];
        }
    }

    // ===== SALVAR HISTÓRICO =====
    salvarHistorico() {
        try {
            // Manter apenas os últimos 100 registros
            if (this.historico.length > 100) {
                this.historico = this.historico.slice(-100);
            }
            localStorage.setItem('historicoSimulacoes', JSON.stringify(this.historico));
        } catch (e) {
            console.warn('Erro ao salvar histórico:', e);
        }
    }

    // ===== COLETAR SIMULAÇÃO =====
    coletar(resultado) {
        if (!this.coletarAtivo) {
            if (this.debug) console.log('📊 Coleta desativada');
            return;
        }

        if (!resultado || !resultado.sucesso) {
            if (this.debug) console.log('📊 Resultado inválido, pulando coleta');
            return;
        }

        // Preparar dados
        const dados = this.prepararDados(resultado);
        
        // Salvar no localStorage
        this.salvarNoHistorico(dados);
        
        // Enviar para Discord
        if (this.discordUrl && !this.discordUrl.includes('SEU_ID')) {
            this.enviarDiscord(dados);
        }
        
        // Enviar para Google Forms
        if (this.googleFormUrl && !this.googleFormUrl.includes('SEU_ID')) {
            this.enviarGoogleForms(dados);
        }

        if (this.debug) {
            console.log('📊 Dados coletados com sucesso!');
        }
    }

    // ===== PREPARAR DADOS =====
    prepararDados(resultado) {
        const dados = {
            timestamp: new Date().toISOString(),
            data: new Date().toLocaleString(),
            
            // Party
            party: {
                quantidade: resultado.party ? resultado.party.length : 0,
                nomes: resultado.party ? resultado.party.map(p => p.nome).join(', ') : '',
                classes: resultado.party ? resultado.party.map(p => p.classe).join(', ') : '',
                racas: resultado.party ? resultado.party.map(p => p.raca).join(', ') : ''
            },
            
            // Inimigo
            inimigo: {
                nome: resultado.inimigo ? resultado.inimigo.nome : 'Desconhecido',
                defesa: resultado.inimigo ? resultado.inimigo.defesa : 0,
                evasiva: resultado.inimigo ? resultado.inimigo.evasiva : 0,
                vida: resultado.inimigo ? resultado.inimigo.vida : 0
            },
            
            // Resultados
            resultados: {
                dprTotal: resultado.dprTotal || 0,
                rodadas: resultado.rodadas === Infinity ? 'Infinito' : resultado.rodadas,
                vitoria: resultado.vitoria ? 'Sim' : 'Não'
            },
            
            // Detalhes por personagem
            detalhes: resultado.detalhes ? resultado.detalhes.map(d => ({
                nome: d.nome || 'Desconhecido',
                classe: d.classe || 'Desconhecida',
                dpr: d.dpr || 0,
                chanceAcerto: d.chanceAcerto || 0,
                danoEfetivo: d.danoEfetivo || 0,
                penetracao: d.penetracao || 0
            })) : []
        };

        return dados;
    }

    // ===== SALVAR NO HISTÓRICO =====
    salvarNoHistorico(dados) {
        this.historico.push({
            timestamp: dados.timestamp,
            data: dados.data,
            party_quantidade: dados.party.quantidade,
            party_nomes: dados.party.nomes,
            party_classes: dados.party.classes,
            inimigo_nome: dados.inimigo.nome,
            inimigo_defesa: dados.inimigo.defesa,
            inimigo_evasiva: dados.inimigo.evasiva,
            inimigo_vida: dados.inimigo.vida,
            dpr_total: dados.resultados.dprTotal,
            rodadas: dados.resultados.rodadas,
            vitoria: dados.resultados.vitoria,
            detalhes: dados.detalhes
        });
        
        this.salvarHistorico();
    }

    // ===== ENVIAR PARA DISCORD =====
    enviarDiscord(dados) {
        if (!this.discordUrl || this.discordUrl.includes('SEU_ID')) {
            if (this.debug) console.log('📊 Discord não configurado');
            return;
        }

        // Formatar membros
        let membros = '';
        if (dados.detalhes && dados.detalhes.length > 0) {
            dados.detalhes.forEach(d => {
                const nomeClasse = window.NOMES_CLASSES?.[d.classe] || d.classe || '?';
                membros += `- ${d.nome} (${nomeClasse}): ${d.dpr.toFixed(2)} DPR (${(d.chanceAcerto * 100).toFixed(0)}% acerto)\n`;
            });
        } else {
            membros = 'Nenhum membro detalhado';
        }

        const vitoria = dados.resultados.vitoria === 'Sim' ? '✅ VITÓRIA' : '❌ DERROTA';
        const cor = dados.resultados.vitoria === 'Sim' ? 0x2e7d32 : 0xc62828;

        const payload = {
            embeds: [{
                title: '⚔️ Simulação de Combate - Power Eyes',
                color: cor,
                fields: [
                    {
                        name: '🎯 Inimigo',
                        value: `${dados.inimigo.nome} (Def ${dados.inimigo.defesa}, Eva ${dados.inimigo.evasiva}, Vida ${dados.inimigo.vida})`,
                        inline: false
                    },
                    {
                        name: '📊 DPR Total',
                        value: `${dados.resultados.dprTotal.toFixed(2)}`,
                        inline: true
                    },
                    {
                        name: '⏱️ Rodadas',
                        value: `${dados.resultados.rodadas}`,
                        inline: true
                    },
                    {
                        name: '🏆 Resultado',
                        value: vitoria,
                        inline: true
                    },
                    {
                        name: `👥 Party (${dados.party.quantidade})`,
                        value: membros || 'Nenhum membro',
                        inline: false
                    }
                ],
                footer: {
                    text: `Simulação em ${dados.data}`
                }
            }]
        };

        // Enviar
        fetch(this.discordUrl, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify(payload)
        })
        .then(response => {
            if (this.debug) {
                if (response.ok) {
                    console.log('📊 Discord: Mensagem enviada com sucesso!');
                } else {
                    console.warn('📊 Discord: Erro ao enviar mensagem:', response.status);
                }
            }
        })
        .catch(e => {
            if (this.debug) console.warn('📊 Discord: Erro de conexão:', e);
        });
    }

    // ===== ENVIAR PARA GOOGLE FORMS =====
    enviarGoogleForms(dados) {
        if (!this.googleFormUrl || this.googleFormUrl.includes('SEU_ID')) {
            if (this.debug) console.log('📊 Google Forms não configurado');
            return;
        }

        const formData = new FormData();
        
        // Mapeamento de campos (ajustar conforme o formulário)
        formData.append('entry.1', dados.timestamp);
        formData.append('entry.2', dados.party.nomes);
        formData.append('entry.3', dados.party.classes);
        formData.append('entry.4', dados.party.quantidade.toString());
        formData.append('entry.5', dados.inimigo.nome);
        formData.append('entry.6', dados.inimigo.defesa.toString());
        formData.append('entry.7', dados.inimigo.evasiva.toString());
        formData.append('entry.8', dados.inimigo.vida.toString());
        formData.append('entry.9', dados.resultados.dprTotal.toFixed(2));
        formData.append('entry.10', dados.resultados.rodadas.toString());
        formData.append('entry.11', dados.resultados.vitoria);
        
        // Detalhes dos personagens (como texto)
        let detalhesTexto = '';
        dados.detalhes.forEach(d => {
            detalhesTexto += `${d.nome} (${d.classe}): DPR ${d.dpr.toFixed(2)}, Acerto ${(d.chanceAcerto * 100).toFixed(0)}%\n`;
        });
        formData.append('entry.12', detalhesTexto);

        // Enviar (modo no-cors para evitar bloqueios)
        fetch(this.googleFormUrl, {
            method: 'POST',
            mode: 'no-cors',
            body: formData
        })
        .catch(e => {
            if (this.debug) console.warn('📊 Google Forms: Erro de conexão:', e);
        });
    }

    // ===== EXPORTAR HISTÓRICO =====
    exportarHistorico() {
        if (this.historico.length === 0) {
            alert('Nenhum histórico disponível para exportar.');
            return;
        }

        let texto = '';
        texto += '='.repeat(80) + '\n';
        texto += '  POWER EYES - HISTÓRICO DE SIMULAÇÕES\n';
        texto += '='.repeat(80) + '\n\n';

        this.historico.forEach((item, index) => {
            texto += `--- SIMULAÇÃO #${index + 1} ---\n`;
            texto += `  Data: ${item.data}\n`;
            texto += `  Party: ${item.party_quantidade} personagens\n`;
            texto += `  Inimigo: ${item.inimigo_nome} (Def ${item.inimigo_defesa}, Eva ${item.inimigo_evasiva}, Vida ${item.inimigo_vida})\n`;
            texto += `  DPR Total: ${item.dpr_total.toFixed(2)}\n`;
            texto += `  Rodadas: ${item.rodadas}\n`;
            texto += `  Vitória: ${item.vitoria}\n`;
            texto += '\n';
        });

        texto += '='.repeat(80) + '\n';
        texto += `  Total de simulações: ${this.historico.length}\n`;
        texto += '='.repeat(80) + '\n';

        // Baixar
        const blob = new Blob([texto], { type: 'text/plain;charset=utf-8' });
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        const data = new Date().toISOString().slice(0, 10);
        a.download = `historico_simulacoes_${data}.txt`;
        a.click();
        URL.revokeObjectURL(url);

        if (this.debug) console.log('📊 Histórico exportado com sucesso!');
    }

    // ===== LIMPAR HISTÓRICO =====
    limparHistorico() {
        if (this.historico.length === 0) return;
        
        if (!confirm('Tem certeza que deseja limpar todo o histórico?')) return;
        
        this.historico = [];
        this.salvarHistorico();
        
        if (this.debug) console.log('📊 Histórico limpo com sucesso!');
    }

    // ===== OBTER ESTATÍSTICAS =====
    getEstatisticas() {
        if (this.historico.length === 0) {
            return {
                total: 0,
                vitorias: 0,
                derrotas: 0,
                taxaVitoria: 0,
                dprMedio: 0,
                rodadasMedia: 0,
                inimigosMaisComuns: {}
            };
        }

        let vitorias = 0;
        let dprTotal = 0;
        let rodadasTotal = 0;
        let inimigos = {};

        this.historico.forEach(item => {
            if (item.vitoria === 'Sim') vitorias++;
            dprTotal += item.dpr_total || 0;
            rodadasTotal += typeof item.rodadas === 'number' ? item.rodadas : 0;
            
            const nome = item.inimigo_nome || 'Desconhecido';
            inimigos[nome] = (inimigos[nome] || 0) + 1;
        });

        const total = this.historico.length;
        const derrotas = total - vitorias;

        // Ordenar inimigos
        const inimigosOrdenados = Object.keys(inimigos)
            .sort((a, b) => inimigos[b] - inimigos[a])
            .slice(0, 5);

        const inimigosTop = {};
        inimigosOrdenados.forEach(nome => {
            inimigosTop[nome] = inimigos[nome];
        });

        return {
            total: total,
            vitorias: vitorias,
            derrotas: derrotas,
            taxaVitoria: total > 0 ? (vitorias / total * 100) : 0,
            dprMedio: total > 0 ? (dprTotal / total) : 0,
            rodadasMedia: total > 0 ? (rodadasTotal / total) : 0,
            inimigosMaisComuns: inimigosTop
        };
    }

    // ===== MOSTRAR ESTATÍSTICAS =====
    mostrarEstatisticas() {
        const stats = this.getEstatisticas();
        
        if (stats.total === 0) {
            alert('Nenhuma simulação no histórico.');
            return;
        }

        let msg = '';
        msg += '📊 ESTATÍSTICAS DO HISTÓRICO\n';
        msg += '='.repeat(40) + '\n\n';
        msg += `  Total de simulações: ${stats.total}\n`;
        msg += `  Vitórias: ${stats.vitorias}\n`;
        msg += `  Derrotas: ${stats.derrotas}\n`;
        msg += `  Taxa de Vitória: ${stats.taxaVitoria.toFixed(1)}%\n`;
        msg += `  DPR Médio: ${stats.dprMedio.toFixed(2)}\n`;
        msg += `  Rodadas Médias: ${stats.rodadasMedia.toFixed(1)}\n\n`;
        
        msg += '  🎯 Inimigos Mais Comuns:\n';
        for (let nome in stats.inimigosMaisComuns) {
            msg += `    - ${nome}: ${stats.inimigosMaisComuns[nome]}x\n`;
        }
        
        alert(msg);
    }
}

// ===== FUNÇÕES DE ATALHO =====

// Função para coletar dados de uma simulação
function coletarSimulacao(resultado) {
    const coletor = new ColetorDados();
    coletor.coletar(resultado);
    return coletor;
}

// Função para exportar histórico
function exportarHistorico() {
    const coletor = new ColetorDados();
    coletor.exportarHistorico();
}

// Função para mostrar estatísticas
function mostrarEstatisticas() {
    const coletor = new ColetorDados();
    coletor.mostrarEstatisticas();
}

// Função para limpar histórico
function limparHistorico() {
    const coletor = new ColetorDados();
    coletor.limparHistorico();
}

// ===== EXPORTAÇÃO GLOBAL =====
window.ColetorDados = ColetorDados;
window.coletarSimulacao = coletarSimulacao;
window.exportarHistorico = exportarHistorico;
window.mostrarEstatisticas = mostrarEstatisticas;
window.limparHistorico = limparHistorico;

// Log de inicialização
if (window.CONFIG?.DEBUG) {
    console.log('📊 Coletor de Dados Power Eyes carregado com sucesso!');
    console.log('✅ Coletor pronto para uso.');
}