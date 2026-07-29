// ========================================
// POWER EYES - SIMULADOR DE COMBATE
// ARQUIVO: combate.js
// DESCRIÇÃO: Motor de combate com todas as fórmulas
// ========================================

// ===== CLASSE MOTOR DE COMBATE =====
class MotorCombate {
    
    // ===== CONSTRUTOR =====
    constructor() {
        this.debug = window.CONFIG?.DEBUG || false;
        this.chanceMinima = window.CONFIG?.CHANCE_MINIMA || 0.05;
        this.chanceMaxima = window.CONFIG?.CHANCE_MAXIMA || 0.95;
        this.penetracaoConversao = window.CONFIG?.PENETRACAO_CONVERSAO || 0.05;
        this.danoMinimo = window.CONFIG?.DANO_MINIMO || 0;
    }

    // ===== CALCULAR CHANCE DE ACERTO =====
    // Fórmula: 0.5 + (precisao - evasiva) * 0.05
    // Limitado entre 5% e 95%
    calcularChanceAcerto(precisao, evasiva) {
        // Validação
        precisao = Math.max(0, precisao);
        evasiva = Math.max(0, evasiva);
        
        // Cálculo
        let chance = 0.5 + (precisao - evasiva) * 0.05;
        
        // Limitar entre mínimo e máximo
        chance = Math.max(this.chanceMinima, Math.min(this.chanceMaxima, chance));
        
        if (this.debug) {
            console.log(`🎯 Chance de Acerto: Prec ${precisao} vs Eva ${evasiva} = ${(chance * 100).toFixed(1)}%`);
        }
        
        return chance;
    }

    // ===== CALCULAR DANO EFETIVO =====
    // Fórmulas:
    // defesaBase = max(0, defesaAlvo - letalidade)
    // defesaEfetiva = defesaBase * (1 - penetracao * 0.05)
    // danoFinal = max(0, danoBase - defesaEfetiva)
    calcularDanoEfetivo(danoBase, defesaAlvo, letalidade, penetracao) {
        // Validação
        danoBase = Math.max(0, danoBase);
        defesaAlvo = Math.max(0, defesaAlvo);
        letalidade = Math.max(0, letalidade);
        penetracao = Math.max(0, penetracao);
        
        // Passo 1: Defesa base após letalidade
        let defesaBase = Math.max(0, defesaAlvo - letalidade);
        
        // Passo 2: Penetração (1 ponto = 5%)
        let penetracaoPercent = penetracao * this.penetracaoConversao;
        penetracaoPercent = Math.min(1, penetracaoPercent); // Máximo 100%
        
        // Passo 3: Defesa efetiva
        let defesaEfetiva = defesaBase * (1 - penetracaoPercent);
        
        // Passo 4: Dano final
        let danoFinal = Math.max(this.danoMinimo, danoBase - defesaEfetiva);
        
        if (this.debug) {
            console.log(`⚔️ Dano Efetivo: ${danoBase.toFixed(2)} -> ${danoFinal.toFixed(2)} (Def ${defesaAlvo}, Let ${letalidade}, Pen ${penetracao})`);
        }
        
        return danoFinal;
    }

    // ===== CALCULAR DANO MÉDIO DO DADO =====
    calcularDanoMedio(dadoStr, modificador) {
        // Extrair o dado (ex: "2d6+3" -> "d6")
        const matchDado = dadoStr.match(/(d\d+)/);
        if (!matchDado) return 0;
        
        const dado = matchDado[1];
        
        // Extrair multiplicador (ex: "2d6" -> 2)
        const matchMult = dadoStr.match(/(\d+)d/);
        const multiplicador = matchMult ? parseInt(matchMult[1]) : 1;
        
        // Média do dado
        const mapaDados = {
            'd4': 2.5,
            'd6': 3.5,
            'd8': 4.5,
            'd10': 5.5,
            'd12': 6.5,
            'd20': 10.5
        };
        
        const mediaBase = mapaDados[dado] || 3.5;
        const mediaTotal = mediaBase * multiplicador;
        
        // Adicionar modificador
        const mod = parseInt(modificador) || 0;
        const resultado = mediaTotal + mod;
        
        if (this.debug) {
            console.log(`🎲 Dano Médio: ${dadoStr} = ${resultado.toFixed(2)}`);
        }
        
        return resultado;
    }

    // ===== CALCULAR DPR INDIVIDUAL =====
    // DPR = danoEfetivo * chanceAcerto
    calcularDPR(personagem, inimigo) {
        // Validar personagem
        if (!personagem || !inimigo) {
            console.error('❌ Personagem ou inimigo inválido');
            return 0;
        }
        
        // Extrair dados do personagem
        const precisao = personagem.precisao || 10;
        const letalidade = personagem.letalidade || 1;
        const penetracao = personagem.penetracao || 0;
        const dadoDano = personagem.dadoDano || 'd6';
        const modificador = personagem.modificador || 0;
        
        // Extrair dados do inimigo
        const defesaAlvo = inimigo.defesa || 0;
        const evasivaAlvo = inimigo.evasiva || 0;
        
        // Calcular dano médio do dado
        const danoMedio = this.calcularDanoMedio(dadoDano, modificador);
        
        // Calcular chance de acerto
        const chanceAcerto = this.calcularChanceAcerto(precisao, evasivaAlvo);
        
        // Calcular dano efetivo
        const danoEfetivo = this.calcularDanoEfetivo(danoMedio, defesaAlvo, letalidade, penetracao);
        
        // Calcular DPR
        const dpr = danoEfetivo * chanceAcerto;
        
        // Retornar com detalhes
        return {
            dpr: dpr,
            danoMedio: danoMedio,
            danoEfetivo: danoEfetivo,
            chanceAcerto: chanceAcerto,
            precisao: precisao,
            letalidade: letalidade,
            penetracao: penetracao,
            defesaAlvo: defesaAlvo,
            evasivaAlvo: evasivaAlvo,
            nome: personagem.nome || 'Desconhecido',
            classe: personagem.classe || 'Desconhecida'
        };
    }

    // ===== CALCULAR DPR DO GRUPO =====
    calcularDPRGrupo(personagens, inimigo) {
        if (!personagens || personagens.length === 0) {
            console.warn('⚠️ Nenhum personagem no grupo');
            return {
                dprTotal: 0,
                detalhes: [],
                personagens: []
            };
        }
        
        const detalhes = [];
        let dprTotal = 0;
        
        personagens.forEach(p => {
            const resultado = this.calcularDPR(p, inimigo);
            detalhes.push(resultado);
            dprTotal += resultado.dpr;
        });
        
        if (this.debug) {
            console.log(`📊 DPR Total do Grupo: ${dprTotal.toFixed(2)} (${personagens.length} personagens)`);
        }
        
        return {
            dprTotal: dprTotal,
            detalhes: detalhes,
            personagens: personagens
        };
    }

    // ===== CALCULAR RODADAS =====
    calcularRodadas(vidaInimigo, dprTotal) {
        if (dprTotal <= 0) {
            return Infinity;
        }
        
        const rodadas = Math.ceil(vidaInimigo / dprTotal);
        
        if (this.debug) {
            console.log(`⏱️ Rodadas estimadas: ${rodadas} (Vida ${vidaInimigo} / DPR ${dprTotal.toFixed(2)})`);
        }
        
        return rodadas;
    }

    // ===== CALCULAR VITÓRIA =====
    calcularVitoria(rodadas, maxRodadas = 20) {
        return rodadas <= maxRodadas && rodadas !== Infinity;
    }

    // ===== SIMULAÇÃO COMPLETA =====
    simular(personagens, inimigo) {
        if (!personagens || personagens.length === 0) {
            return {
                sucesso: false,
                erro: 'Nenhum personagem no grupo'
            };
        }
        
        if (!inimigo || inimigo.vida <= 0) {
            return {
                sucesso: false,
                erro: 'Inimigo inválido ou sem vida'
            };
        }
        
        // Calcular DPR do grupo
        const resultadoDPR = this.calcularDPRGrupo(personagens, inimigo);
        const dprTotal = resultadoDPR.dprTotal;
        const detalhes = resultadoDPR.detalhes;
        
        // Calcular rodadas
        const rodadas = this.calcularRodadas(inimigo.vida, dprTotal);
        
        // Calcular vitória
        const vitoria = this.calcularVitoria(rodadas);
        
        // Preparar resultado
        const resultado = {
            sucesso: true,
            timestamp: new Date().toISOString(),
            party: personagens.map(p => ({
                nome: p.nome,
                classe: p.classe,
                raca: p.raca
            })),
            inimigo: {
                nome: inimigo.nome || 'Inimigo',
                defesa: inimigo.defesa || 0,
                evasiva: inimigo.evasiva || 0,
                vida: inimigo.vida || 0
            },
            dprTotal: dprTotal,
            rodadas: rodadas,
            vitoria: vitoria,
            detalhes: detalhes,
            analisePorDefesa: this.analisarPorDefesa(personagens),
            analisePorClasse: this.analisarPorClasse(detalhes),
            sobrevivencia: this.calcularSobrevivencia(personagens, inimigo),
            recomendacoes: this.gerarRecomendacoes(detalhes, dprTotal, rodadas, personagens)
        };
        
        if (this.debug) {
            console.log('✅ Simulação concluída!');
            console.log(`📊 DPR Total: ${dprTotal.toFixed(2)}`);
            console.log(`⏱️ Rodadas: ${rodadas}`);
            console.log(`🏆 Vitória: ${vitoria ? 'Sim' : 'Não'}`);
        }
        
        return resultado;
    }

    // ===== ANALISAR POR DEFESA =====
    analisarPorDefesa(personagens) {
        const resultados = [];
        
        // Valores de defesa de 0 a 20
        for (let defesa = 0; defesa <= 20; defesa += 2) {
            const inimigoTeste = {
                defesa: defesa,
                evasiva: 10,  // Evasiva fixa para comparação
                vida: 100
            };
            
            const resultado = this.calcularDPRGrupo(personagens, inimigoTeste);
            
            resultados.push({
                defesa: defesa,
                dprTotal: resultado.dprTotal,
                detalhes: resultado.detalhes
            });
        }
        
        return resultados;
    }

    // ===== ANALISAR POR CLASSE =====
    analisarPorClasse(detalhes) {
        const porClasse = {};
        
        detalhes.forEach(d => {
            const classe = d.classe || 'Desconhecida';
            if (!porClasse[classe]) {
                porClasse[classe] = {
                    totalDPR: 0,
                    count: 0,
                    totalAcerto: 0,
                    totalDano: 0
                };
            }
            
            porClasse[classe].totalDPR += d.dpr;
            porClasse[classe].totalAcerto += d.chanceAcerto;
            porClasse[classe].totalDano += d.danoEfetivo;
            porClasse[classe].count++;
        });
        
        // Calcular médias
        for (let classe in porClasse) {
            const dados = porClasse[classe];
            dados.dprMedio = dados.totalDPR / dados.count;
            dados.acertoMedio = dados.totalAcerto / dados.count;
            dados.danoMedio = dados.totalDano / dados.count;
        }
        
        return porClasse;
    }

    // ===== CALCULAR SOBREVIVÊNCIA =====
    calcularSobrevivencia(personagens, inimigo) {
        // Estimar dano do inimigo (configurável)
        const danoInimigo = 10; // Dano médio do inimigo
        const precisaoInimigo = 10; // Precisão do inimigo
        
        // Calcular evasiva média da party
        let evasivaTotal = 0;
        let vidaTotal = 0;
        
        personagens.forEach(p => {
            evasivaTotal += p.evasiva || 0;
            vidaTotal += p.vidaMaxima || 80;
        });
        
        const evasivaMedia = evasivaTotal / personagens.length;
        
        // Chance do inimigo acertar
        const chanceAcertoInimigo = this.calcularChanceAcerto(precisaoInimigo, evasivaMedia);
        
        // Dano médio por rodada do inimigo
        const danoPorRodada = danoInimigo * chanceAcertoInimigo;
        
        // Rodadas de sobrevivência
        const rodadasSobrevivencia = danoPorRodada > 0 ? Math.floor(vidaTotal / danoPorRodada) : Infinity;
        
        if (this.debug) {
            console.log(`🛡️ Sobrevivência: ${rodadasSobrevivencia} rodadas (Vida ${vidaTotal}, Dano ${danoPorRodada.toFixed(2)})`);
        }
        
        return {
            vidaTotal: vidaTotal,
            evasivaMedia: evasivaMedia,
            chanceAcertoInimigo: chanceAcertoInimigo,
            danoPorRodada: danoPorRodada,
            rodadasSobrevivencia: rodadasSobrevivencia
        };
    }

    // ===== GERAR RECOMENDAÇÕES =====
    gerarRecomendacoes(detalhes, dprTotal, rodadas, personagens) {
        const recomendacoes = [];
        
        if (!detalhes || detalhes.length === 0) {
            return ['Nenhum dado disponível para recomendações.'];
        }
        
        // 1. ANÁLISE DE DPR BAIXO
        const dprMedio = dprTotal / detalhes.length;
        detalhes.forEach(d => {
            if (d.dpr < dprMedio * 0.7) {
                recomendacoes.push({
                    nivel: 'critica',
                    texto: `${d.nome} está com DPR abaixo da média do grupo (${d.dpr.toFixed(2)} vs ${dprMedio.toFixed(2)}). Considere aumentar Precisão ou Penetração.`
                });
            }
        });
        
        // 2. ANÁLISE DE CHANCE DE ACERTO
        detalhes.forEach(d => {
            if (d.chanceAcerto < 0.5) {
                recomendacoes.push({
                    nivel: 'importante',
                    texto: `${d.nome} tem chance de acerto baixa (${(d.chanceAcerto * 100).toFixed(0)}%). Aumente Precisão ou use habilidades que reduzam a Evasiva do inimigo.`
                });
            }
        });
        
        // 3. ANÁLISE DE DANO EFETIVO
        detalhes.forEach(d => {
            if (d.danoMedio > 5 && d.dpr / d.danoMedio < 0.3) {
                recomendacoes.push({
                    nivel: 'importante',
                    texto: `${d.nome} tem bom dano (${d.danoMedio.toFixed(2)}) mas baixo acerto. Foque em aumentar Precisão para aproveitar melhor o dano.`
                });
            }
        });
        
        // 4. ANÁLISE DE DURAÇÃO DO COMBATE
        if (rodadas > 5 && rodadas !== Infinity) {
            recomendacoes.push({
                nivel: 'sugestao',
                texto: `Combate estimado em ${rodadas} rodadas. Considere adicionar mais dano ao grupo ou usar habilidades que reduzam a defesa do inimigo.`
            });
        }
        
        // 5. ANÁLISE DE COMPOSIÇÃO
        if (personagens) {
            const temTank = personagens.some(p => p.classe === 'tank' || p.classe === 'Tank');
            const temSuporte = personagens.some(p => p.classe === 'suporte' || p.classe === 'Suporte');
            
            if (!temTank) {
                recomendacoes.push({
                    nivel: 'sugestao',
                    texto: 'Nenhum Tank no grupo. Considere adicionar um personagem com alta Defesa e Evasiva para proteger a party.'
                });
            }
            if (!temSuporte) {
                recomendacoes.push({
                    nivel: 'sugestao',
                    texto: 'Nenhum Suporte no grupo. Considere adicionar cura e buffs para aumentar a sobrevivência da party.'
                });
            }
        }
        
        // 6. ANÁLISE DE RODADAS INFINITAS
        if (rodadas === Infinity) {
            recomendacoes.push({
                nivel: 'critica',
                texto: 'O grupo não consegue causar dano suficiente para vencer este inimigo. Considere mudar a composição ou aumentar significativamente o dano.'
            });
        }
        
        // Limitar a 5 recomendações
        if (recomendacoes.length > 5) {
            return recomendacoes.slice(0, 5);
        }
        
        if (recomendacoes.length === 0) {
            recomendacoes.push({
                nivel: 'sugestao',
                texto: 'O grupo parece bem equilibrado! Continue assim.'
            });
        }
        
        return recomendacoes;
    }

    // ===== SIMULAÇÃO COM TURNOS (OPÇÃO AVANÇADA) =====
    simularTurnos(personagens, inimigo, maxRodadas = 20) {
        if (!personagens || personagens.length === 0) {
            return {
                sucesso: false,
                erro: 'Nenhum personagem no grupo'
            };
        }
        
        // Preparar dados
        const dadosPersonagens = personagens.map(p => {
            const resultado = this.calcularDPR(p, inimigo);
            return {
                ...p,
                chanceAcerto: resultado.chanceAcerto,
                danoEfetivo: resultado.danoEfetivo
            };
        });
        
        let rodada = 0;
        let vidaAtual = inimigo.vida || 0;
        let danoTotal = 0;
        let historicoRodadas = [];
        
        while (rodada < maxRodadas && vidaAtual > 0) {
            rodada++;
            let danoRodada = 0;
            
            // Cada personagem ataca
            dadosPersonagens.forEach(p => {
                // Rolar chance de acerto
                if (Math.random() < p.chanceAcerto) {
                    // Rolar dano (simplificado - usa o dano efetivo médio)
                    const variacao = 0.8 + Math.random() * 0.4; // ±20%
                    const dano = p.danoEfetivo * variacao;
                    danoRodada += dano;
                }
            });
            
            vidaAtual -= danoRodada;
            danoTotal += danoRodada;
            historicoRodadas.push({
                rodada: rodada,
                dano: danoRodada,
                vidaRestante: Math.max(0, vidaAtual)
            });
        }
        
        return {
            sucesso: true,
            rodadas: rodada,
            vitoria: vidaAtual <= 0,
            danoTotal: danoTotal,
            vidaRestante: Math.max(0, vidaAtual),
            historico: historicoRodadas,
            personagens: dadosPersonagens,
            inimigo: inimigo
        };
    }

    // ===== SIMULAÇÃO EM LOTE =====
    simularLote(personagens, inimigo, iteracoes = 1000) {
        let vitorias = 0;
        let rodadasTotal = 0;
        let rodadasArray = [];
        
        for (let i = 0; i < iteracoes; i++) {
            const resultado = this.simularTurnos(personagens, inimigo);
            if (resultado.sucesso) {
                if (resultado.vitoria) vitorias++;
                rodadasTotal += resultado.rodadas;
                rodadasArray.push(resultado.rodadas);
            }
        }
        
        // Calcular estatísticas
        rodadasArray.sort((a, b) => a - b);
        const p50 = rodadasArray[Math.floor(iteracoes * 0.5)] || 0;
        const p75 = rodadasArray[Math.floor(iteracoes * 0.75)] || 0;
        const p90 = rodadasArray[Math.floor(iteracoes * 0.9)] || 0;
        const media = rodadasTotal / (iteracoes || 1);
        
        return {
            iteracoes: iteracoes,
            taxaVitoria: vitorias / iteracoes,
            rodadasMedia: media,
            rodadasP50: p50,
            rodadasP75: p75,
            rodadasP90: p90,
            vitorias: vitorias,
            derrotas: iteracoes - vitorias
        };
    }
}

// ===== FUNÇÕES DE ATALHO =====

// Função rápida para simular um combate
function simularCombate(personagens, inimigo) {
    const motor = new MotorCombate();
    return motor.simular(personagens, inimigo);
}

// Função rápida para calcular DPR de um personagem
function calcularDPR(personagem, inimigo) {
    const motor = new MotorCombate();
    return motor.calcularDPR(personagem, inimigo);
}

// ===== EXPORTAÇÃO GLOBAL =====
window.MotorCombate = MotorCombate;
window.simularCombate = simularCombate;
window.calcularDPR = calcularDPR;

// Log de inicialização
if (window.CONFIG?.DEBUG) {
    console.log('⚔️ Motor de Combate Power Eyes carregado com sucesso!');
    console.log('📊 Fórmulas:');
    console.log('  - Chance de Acerto: 0.5 + (precisao - evasiva) * 0.05');
    console.log('  - Dano Efetivo: max(0, dano - max(0, defesa - letalidade) * (1 - penetracao * 0.05))');
    console.log('  - DPR: danoEfetivo * chanceAcerto');
    console.log('✅ Motor pronto para uso.');
}