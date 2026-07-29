// ========================================
// POWER EYES - HABILIDADES
// ========================================

window.HABILIDADES_RACIAIS = {
    elfo: [
        { nome: 'Flecha Arcana', dano: '2d6 + Conhecimento (+50%)', elemento: 'Luz', alvo: 'Individual', custo: 2, descricao: 'Dispara uma flecha feita de energia mágica pura.', condicao: '' },
        { nome: 'Passo Etéreo', dano: '0', elemento: '-', alvo: 'Individual', custo: 2, descricao: 'Ganha +5 Evasiva por 2 rodadas.', condicao: '' },
        { nome: 'Cura Arcana', dano: '0', elemento: 'Luz', alvo: 'Individual', custo: 2, descricao: 'Cura um aliado em 3d6 de Vida.', condicao: '' },
        { nome: 'Explosão Mágica', dano: '3d6 + Técnica (+50%)', elemento: 'Normal', alvo: 'Área', custo: 3, descricao: 'Libera uma explosão de energia mágica ao redor de si mesmo.', condicao: '' },
        { nome: 'Olhos da Floresta', dano: '0', elemento: '-', alvo: 'Individual', custo: 1, descricao: 'Ganha +5 Precisão por 3 rodadas.', condicao: '' }
    ],
    fada: [
        { nome: 'Poeira de Fadas', dano: '0', elemento: 'Luz', alvo: 'Área', custo: 2, descricao: 'Concede +3 de dano a aliados ou -3 de Precisão a inimigos por 2 rodadas.', condicao: '' },
        { nome: 'Luz Curativa', dano: '0', elemento: 'Luz', alvo: 'Área', custo: 3, descricao: 'Cura todos os aliados em 2d8 de Vida.', condicao: '' },
        { nome: 'Ilusão', dano: '0', elemento: 'Sombra', alvo: 'Individual', custo: 2, descricao: 'Reduz a Precisão do inimigo em -4 por 2 rodadas.', condicao: '' },
        { nome: 'Rajada de Vento', dano: '1d8 + Controle', elemento: 'Ar', alvo: 'Individual', custo: 2, descricao: 'Cria uma rajada de vento que empurra o inimigo para trás.', condicao: '' },
        { nome: 'Escudo de Luz', dano: '0', elemento: 'Luz', alvo: 'Individual', custo: 2, descricao: 'Absorve 12 pontos de dano em um aliado.', condicao: '' }
    ],
    yangylien: [
        { nome: 'Julgamento Divino', dano: '2d8 + Determinação (ignora Defesa)', elemento: 'Luz', alvo: 'Individual', custo: 3, descricao: 'Invoca um raio de luz divina que ignora toda a Defesa.', condicao: 'Uma vez por combate' },
        { nome: 'Asas Protetoras', dano: '0', elemento: 'Luz', alvo: 'Individual', custo: 2, descricao: 'Absorve o dano do próximo ataque de um aliado.', condicao: '' },
        { nome: 'Benção Celestial', dano: '0', elemento: 'Luz', alvo: 'Área', custo: 3, descricao: 'Concede +3 de dano e +3 de Precisão para todos os aliados por 3 rodadas.', condicao: '' },
        { nome: 'Lança de Luz', dano: '2d6 + Pontaria (ignora Defesa)', elemento: 'Luz', alvo: 'Individual', custo: 2, descricao: 'Arremessa uma lança feita de luz pura que ignora Defesa.', condicao: '' },
        { nome: 'Presença Angelical', dano: '0', elemento: 'Luz', alvo: 'Área', custo: 2, descricao: 'Cura 2d8 de Vida de todos os aliados próximos.', condicao: '' },
        { nome: 'Forma Verdadeira', dano: '0', elemento: 'Luz', alvo: 'Individual', custo: 4, descricao: 'Revela sua forma angelical verdadeira. Ganha +4 em até 3 atributos diferentes por 3 rodadas.', condicao: 'Uma vez por combate' }
    ],
    trabokaka: [
        { nome: 'Mergulho Aéreo', dano: '2d6 + Pontaria', elemento: 'Ar', alvo: 'Individual', custo: 2, descricao: 'Mergulha do céu e ataca com suas garras.', condicao: '' },
        { nome: 'Chuva de Penas', dano: '2d4 + Pontaria', elemento: 'Ar', alvo: 'Área', custo: 2, descricao: 'Lança penas afiadas contra todos os inimigos próximos.', condicao: '' },
        { nome: 'Grito de Ataque', dano: '0', elemento: '-', alvo: 'Área', custo: 2, descricao: 'Concede +2 de dano para aliados por 2 rodadas.', condicao: '' },
        { nome: 'Esquiva Aérea', dano: '0', elemento: 'Ar', alvo: 'Individual', custo: 1, descricao: 'Ganha +4 de Evasiva por 1 rodada.', condicao: '' },
        { nome: 'Olho de Águia', dano: '0', elemento: '-', alvo: 'Individual', custo: 1, descricao: 'Ganha +3 de Precisão no próximo ataque.', condicao: '' }
    ],
    natfar: [
        { nome: 'Jato de Agua', dano: '2d4 + Controle', elemento: 'Água', alvo: 'Individual', custo: 2, descricao: 'Dispara um jato de água pressurizada contra o inimigo.', condicao: '' },
        { nome: 'Canto das Sereias', dano: '0', elemento: '-', alvo: 'Área', custo: 2, descricao: 'Canta uma melodia hipnótica que reduz a Precisão dos inimigos em -4 por 2 rodadas.', condicao: '' },
        { nome: 'Cauda Poderosa', dano: '1d10 + Atletismo', elemento: 'Água', alvo: 'Individual', custo: 2, descricao: 'Acerta o inimigo com sua cauda poderosa.', condicao: '' },
        { nome: 'Escudo de Água', dano: '0', elemento: 'Água', alvo: 'Individual', custo: 2, descricao: 'Cria um escudo de água que absorve 10 pontos de dano.', condicao: '' },
        { nome: 'Chamado do Mar', dano: '0', elemento: 'Água', alvo: 'Área', custo: 2, descricao: 'Conecta-se com o mar, curando 2d8 de Vida de todos os aliados.', condicao: '' }
    ],
    gsonae: [
        { nome: 'Invencao Explosiva', dano: '3d4 + Conhecimento', elemento: 'Fogo', alvo: 'Área', custo: 2, descricao: 'Lança uma de suas invenções explosivas contra o inimigo.', condicao: '' },
        { nome: 'Torre de Vigia', dano: '0', elemento: '-', alvo: 'Área', custo: 2, descricao: 'Constrói uma torre de vigia que concede +3 de Precisão para todos os aliados por 2 rodadas.', condicao: '' },
        { nome: 'Engenhoca Protetora', dano: '0', elemento: '-', alvo: 'Individual', custo: 2, descricao: 'Cria uma barreira tecnológica que reduz o dano recebido em -5 por 2 rodadas.', condicao: '' },
        { nome: 'Analise Rapida', dano: '0', elemento: '-', alvo: 'Área', custo: 2, descricao: 'Analisa o inimigo, concedendo +4 de dano para o grupo por 2 rodadas.', condicao: '' },
        { nome: 'Dispositivo de Cura', dano: '0', elemento: 'Luz', alvo: 'Individual', custo: 2, descricao: 'Usa um dispositivo de cura, restaurando 3d6 de Vida de um aliado.', condicao: '' }
    ],
    dragkkar: [
        { nome: 'Folego de Fogo', dano: '2d8 + Técnica', elemento: 'Fogo', alvo: 'Área', custo: 3, descricao: 'Expele uma rajada de fogo contra os inimigos.', condicao: '' },
        { nome: 'Garras Dracronicas', dano: '2d6 + Brutalidade', elemento: 'Normal', alvo: 'Individual', custo: 2, descricao: 'Ataca com suas garras afiadas.', condicao: '' },
        { nome: 'Voo Imponente', dano: '0', elemento: '-', alvo: 'Individual', custo: 2, descricao: 'Alça voo, ganhando +4 de Evasiva por 2 rodadas.', condicao: '' },
        { nome: 'Rugido de Dragão', dano: '0', elemento: '-', alvo: 'Área', custo: 2, descricao: 'Solta um rugido que reduz a Precisão de todos os inimigos em -3 por 2 rodadas.', condicao: '' },
        { nome: 'Escudo de Escamas', dano: '0', elemento: '-', alvo: 'Individual', custo: 2, descricao: 'Endurece suas escamas, reduzindo o dano recebido em -6 por 2 rodadas.', condicao: '' }
    ]
};

window.HABILIDADES_CLASSE = {
    tank: {
        normais: [
            { nome: 'Investida', dano: '2d6 + Brutalidade', elemento: 'Normal', alvo: 'Individual', custo: 2, descricao: 'O Tank corre em linha reta e atinge o inimigo com força.', condicao: '' },
            { nome: 'Postura Defensiva', dano: '0', elemento: '-', alvo: 'Individual', custo: 2, descricao: 'Aumenta a Defesa em +3 contra o próximo ataque por 1 rodada.', condicao: '' },
            { nome: 'Golpe no Chão', dano: '1d10 + Brutalidade', elemento: 'Terra', alvo: 'Área', custo: 2, descricao: 'Bate no chão, criando uma onda de choque.', condicao: '' },
            { nome: 'Enraizar', dano: '0', elemento: '-', alvo: 'Individual', custo: 2, descricao: 'Se enraíza no chão, ganhando +2 em Defesa e resistência a knockdown por 2 rodadas.', condicao: '' },
            { nome: 'Arremesso', dano: '1d8 + Pontaria', elemento: 'Normal', alvo: 'Individual', custo: 1, descricao: 'Arremessa um objeto contra um inimigo à distância.', condicao: '' },
            { nome: 'Grito de Batalha', dano: '0', elemento: '-', alvo: 'Área', custo: 2, descricao: 'Inspira aliados (+2 de dano por 2 rodadas).', condicao: '' },
            { nome: 'Presença Ameaçadora', dano: '0', elemento: '-', alvo: 'Individual', custo: 2, descricao: 'Reduz a Precisão do inimigo em -3 por 2 rodadas.', condicao: '' },
            { nome: 'Golpe Atordoante', dano: '1d6 + Brutalidade', elemento: 'Normal', alvo: 'Individual', custo: 1, descricao: 'Causa dano e atordoa o inimigo por 1 rodada.', condicao: '' },
            { nome: 'Resistência Natural', dano: '0', elemento: '-', alvo: 'Individual', custo: 2, descricao: 'Ignora os próximos 8 pontos de dano recebido.', condicao: '' },
            { nome: 'Arremesso Pesado', dano: '1d8 + Pontaria', elemento: 'Terra', alvo: 'Individual', custo: 2, descricao: 'Arremessa um objeto pesado contra um inimigo.', condicao: '' },
            { nome: 'Ordem', dano: '0', elemento: '-', alvo: 'Individual', custo: 2, descricao: 'Aumenta a Precisão de um aliado em +3 por 2 rodadas.', condicao: '' },
            { nome: 'Barricada', dano: '0', elemento: '-', alvo: 'Área', custo: 2, descricao: 'Constrói uma barricada que concede +3 Evasiva para o grupo por 2 rodadas.', condicao: '' },
            { nome: 'Vigor Recuperador', dano: '0', elemento: '-', alvo: 'Individual', custo: 3, descricao: 'Recupera 15 de Vida.', condicao: '' },
            { nome: 'Intimidação Massiva', dano: '0', elemento: '-', alvo: 'Área', custo: 2, descricao: 'Amedronta todos os inimigos próximos, fazendo-os perder a ação (CD 15).', condicao: '' },
            { nome: 'Impacto Corporal', dano: '2d4 + Acrobacia', elemento: 'Normal', alvo: 'Individual', custo: 2, descricao: 'Usa o peso do corpo para causar dano.', condicao: '' }
        ],
        especiais: [
            { nome: 'Muralha', dano: '0', elemento: '-', alvo: 'Individual', custo: 2, descricao: 'Absorve todo o dano que um aliado receberia na próxima rodada.', condicao: 'Mais de 50% de Vida' },
            { nome: 'Pisão', dano: '1d12 + Brutalidade (x2 contra caídos)', elemento: 'Terra', alvo: 'Individual', custo: 3, descricao: 'Pisa no inimigo vulnerável, atordoando-o por 2 rodadas.', condicao: '' },
            { nome: 'Esmagamento', dano: '2d8 + Brutalidade', elemento: 'Normal', alvo: 'Individual', custo: 3, descricao: 'Causa dano massivo e reduz a Defesa do inimigo em -2 permanentemente.', condicao: '' },
            { nome: 'Rotação', dano: '1d10 + Acrobacia', elemento: 'Normal', alvo: 'Área', custo: 3, descricao: 'Ataca todos os inimigos próximos e ganha +3 Evasiva por 2 rodadas.', condicao: '' },
            { nome: 'Último Esforço', dano: '3d10 + Brutalidade', elemento: 'Normal', alvo: 'Individual', custo: 5, descricao: 'Golpe desesperado. Se matar, recupera 20 de Vida.', condicao: 'Menos de 25% de Vida' }
        ]
    },
    lutador: {
        normais: [
            { nome: 'Soco', dano: '1d10 + Brutalidade', elemento: 'Normal', alvo: 'Individual', custo: 1, descricao: 'Desfere um soco poderoso.', condicao: '' },
            { nome: 'Chute Alto', dano: '1d8 + Acrobacia', elemento: 'Normal', alvo: 'Individual', custo: 1, descricao: 'Acerta o inimigo com um chute alto.', condicao: '' },
            { nome: 'Imobilização', dano: '1d6 + Brutalidade', elemento: 'Normal', alvo: 'Individual', custo: 2, descricao: 'Agarra o inimigo, imobilizando-o por 2 rodadas.', condicao: '' },
            { nome: 'Cruzado', dano: '1d12 + Brutalidade', elemento: 'Normal', alvo: 'Individual', custo: 2, descricao: 'Desfere um golpe cruzado devastador.', condicao: '' },
            { nome: 'Esquiva', dano: '0', elemento: '-', alvo: 'Individual', custo: 2, descricao: 'Ganha +3 de Evasiva contra o próximo ataque por 1 rodada.', condicao: '' },
            { nome: 'Salto', dano: '1d8 + Atletismo', elemento: 'Normal', alvo: 'Individual', custo: 2, descricao: 'Salta e ataca de cima.', condicao: '' },
            { nome: 'Quebra', dano: '1d10 + Brutalidade', elemento: 'Normal', alvo: 'Individual', custo: 2, descricao: 'Reduz a Defesa do inimigo em -3 por 2 rodadas.', condicao: '' },
            { nome: 'Chute Voador', dano: '1d10 + Atletismo', elemento: 'Normal', alvo: 'Individual', custo: 2, descricao: 'Corre e salta para desferir um chute voador.', condicao: '' },
            { nome: 'Finta', dano: '0', elemento: '-', alvo: 'Individual', custo: 2, descricao: 'Reduz a Evasiva do inimigo em -3 por 2 rodadas.', condicao: '' },
            { nome: 'Joelhada', dano: '1d8 + Brutalidade', elemento: 'Normal', alvo: 'Individual', custo: 1, descricao: 'Acerta o inimigo com uma joelhada.', condicao: '' },
            { nome: 'Contra-ataque', dano: '1d10 + Acrobacia', elemento: 'Normal', alvo: 'Individual', custo: 2, descricao: 'Desvia e contra-ataca com precisão.', condicao: '' },
            { nome: 'Preparação', dano: '0', elemento: '-', alvo: 'Individual', custo: 2, descricao: 'Ganha +3 de dano no próximo ataque.', condicao: '' },
            { nome: 'Soco no Estômago', dano: '2d4 + Brutalidade', elemento: 'Normal', alvo: 'Individual', custo: 2, descricao: 'Causa dano e atordoa o inimigo por 1 rodada.', condicao: '' },
            { nome: 'Chute Baixo', dano: '1d6 + Atletismo', elemento: 'Normal', alvo: 'Individual', custo: 1, descricao: 'Reduz a Evasiva do inimigo em -2 por 2 rodadas.', condicao: '' }
        ],
        especiais: [
            { nome: 'Sequência', dano: '3d4 + Atletismo', elemento: 'Normal', alvo: 'Individual', custo: 2, descricao: 'Ao acertar o primeiro golpe, entra em Frenesi e repete o ataque automaticamente contra o mesmo alvo até errar (máximo 5 golpes). Cada golpe consecutivo causa 3d4 + Atletismo.', condicao: '' },
            { nome: 'Leitura de Movimentos', dano: '0', elemento: '-', alvo: 'Individual', custo: 1, descricao: 'Ganha +3 para desviar e +3 de Precisão por 2 rodadas.', condicao: 'Não foi atacado na rodada anterior' },
            { nome: 'Golpe Duplo', dano: '2d6 + Brutalidade', elemento: 'Normal', alvo: 'Individual', custo: 2, descricao: 'Desfere dois golpes consecutivos.', condicao: 'Deve ter acertado o mesmo alvo na rodada anterior' },
            { nome: 'Chute na Cabeça', dano: '1d12 + Acrobacia', elemento: 'Normal', alvo: 'Individual', custo: 3, descricao: 'Causa dano massivo e atordoa o inimigo por 2 rodadas.', condicao: 'Inimigo com menos de 50% de Vida ou Evasiva -3' },
            { nome: 'Fúria Marcial', dano: '1d8 + Brutalidade (+1d4 acumulativo)', elemento: 'Normal', alvo: 'Individual', custo: 3, descricao: 'Causa dano crescente a cada acerto consecutivo no mesmo inimigo (+1d4 por acerto, máximo +3d4).', condicao: 'Menos de 50% de Vida' },
            { nome: 'Golpe Final', dano: '3d8 + Brutalidade (x2 se <20% de Vida)', elemento: 'Normal', alvo: 'Individual', custo: 5, descricao: 'Golpe final. Se matar o inimigo, recupera 15 de Vida.', condicao: 'Uma vez por combate' }
        ]
    },
    assassino: {
        normais: [
            { nome: 'Ataque Furtivo', dano: '2d6 + Furtividade', elemento: 'Sombra', alvo: 'Individual', custo: 2, descricao: 'Ataca das sombras causando dano extra.', condicao: '' },
            { nome: 'Adaga Envenenada', dano: '1d6 + Técnica', elemento: 'Sangue', alvo: 'Individual', custo: 2, descricao: 'Causa dano adicional por veneno (1d6 por 3 rodadas).', condicao: '' },
            { nome: 'Golpe Preciso', dano: '1d10 + Pontaria', elemento: 'Normal', alvo: 'Individual', custo: 2, descricao: 'Mira em um ponto vital do inimigo.', condicao: '' },
            { nome: 'Sombras', dano: '0', elemento: 'Sombra', alvo: 'Individual', custo: 2, descricao: 'Fica invisível por 2 rodadas.', condicao: '' },
            { nome: 'Corte Rápido', dano: '3d4 + Acrobacia', elemento: 'Normal', alvo: 'Individual', custo: 2, descricao: 'Cortes rápidos e precisos.', condicao: '' },
            { nome: 'Distração', dano: '0', elemento: '-', alvo: 'Individual', custo: 2, descricao: 'Reduz a Precisão do inimigo em -3 por 2 rodadas.', condicao: '' },
            { nome: 'Ataque pelas Costas', dano: '3d6 + Furtividade', elemento: 'Sombra', alvo: 'Individual', custo: 3, descricao: 'Ataque pelas costas causando dano massivo.', condicao: '' },
            { nome: 'Lâmina Envenenada', dano: '1d8 + Técnica', elemento: 'Sangue', alvo: 'Individual', custo: 3, descricao: 'Veneno (1d8 por 3 rodadas).', condicao: '' },
            { nome: 'Salto das Sombras', dano: '2d4 + Acrobacia', elemento: 'Sombra', alvo: 'Individual', custo: 2, descricao: 'Salta das sombras e ataca o inimigo.', condicao: '' },
            { nome: 'Pontaria Letal', dano: '2d8 + Pontaria', elemento: 'Normal', alvo: 'Individual', custo: 2, descricao: 'Arremessa uma adaga com precisão mortal.', condicao: '' },
            { nome: 'Camuflagem', dano: '0', elemento: 'Sombra', alvo: 'Individual', custo: 2, descricao: 'Ganha +4 para ataques furtivos por 2 rodadas.', condicao: '' },
            { nome: 'Corte Arterial', dano: '2d6 + Pontaria', elemento: 'Sangue', alvo: 'Individual', custo: 3, descricao: 'Sangramento (1d8 por 3 rodadas).', condicao: '' },
            { nome: 'Desaparecer', dano: '0', elemento: 'Sombra', alvo: 'Individual', custo: 2, descricao: 'Evita o próximo ataque e ganha invisibilidade.', condicao: '' },
            { nome: 'Falsidade', dano: '0', elemento: '-', alvo: 'Individual', custo: 2, descricao: 'Engana o inimigo, fazendo-o atacar um aliado fantasma (CD 15).', condicao: '' },
            { nome: 'Esquivar e Atacar', dano: '2d4 + Acrobacia', elemento: 'Normal', alvo: 'Individual', custo: 2, descricao: 'Desvia de um ataque e contra-ataca.', condicao: '' }
        ],
        especiais: [
            { nome: 'Golpe na Nuca', dano: '2d8 + Brutalidade', elemento: 'Normal', alvo: 'Individual', custo: 2, descricao: 'Acerta a nuca do inimigo, atordoando-o por 2 rodadas.', condicao: 'Posição furtiva' },
            { nome: 'Precisão Cirúrgica', dano: '1d12 + Pontaria', elemento: 'Normal', alvo: 'Individual', custo: 3, descricao: 'Acerta um ponto fraco com precisão absoluta.', condicao: 'Observou o inimigo por 1 rodada sem atacar' },
            { nome: 'Veneno Lento', dano: '1d4 + Técnica', elemento: 'Sangue', alvo: 'Individual', custo: 2, descricao: 'Veneno que causa 1d10 de dano por 3 rodadas. Acumula (+1d6 por ataque).', condicao: 'Acertou o mesmo alvo na rodada anterior' },
            { nome: 'Sombra Mortal', dano: '3d8 + Furtividade', elemento: 'Sombra', alvo: 'Área', custo: 4, descricao: 'Ataca todos os inimigos próximos e recupera 8 de Vida por acerto.', condicao: 'Menos de 50% de Vida ou matou um inimigo nos últimos 2 turnos' },
            { nome: 'Execução', dano: '4d6 + Pontaria', elemento: 'Normal', alvo: 'Individual', custo: 5, descricao: 'Golpe mortal. Se matar o inimigo, recupera 15 de Vida e fica invisível por 2 rodadas.', condicao: 'Alvo com menos de 25% de Vida. Uma vez por combate' }
        ]
    },
    artilheiro: {
        normais: [
            { nome: 'Tiro Preciso', dano: '2d6 + Pontaria', elemento: 'Normal', alvo: 'Individual', custo: 1, descricao: 'Dispara um tiro preciso no inimigo.', condicao: '' },
            { nome: 'Mira Focal', dano: '0', elemento: '-', alvo: 'Individual', custo: 1, descricao: 'Ganha +3 de Precisão. Se o próximo ataque for crítico, dano x3.', condicao: '' },
            { nome: 'Tiro Duplo', dano: '2d8 + Pontaria', elemento: 'Normal', alvo: 'Individual', custo: 2, descricao: 'Dispara dois tiros consecutivos.', condicao: '' },
            { nome: 'Tiro de Cobertura', dano: '0', elemento: '-', alvo: 'Individual', custo: 1, descricao: 'Dá +3 de Evasiva para um aliado por 2 rodadas.', condicao: '' },
            { nome: 'Tiro na Cabeça', dano: '3d6 + Pontaria', elemento: 'Normal', alvo: 'Individual', custo: 3, descricao: 'Mira na cabeça do inimigo. Crítico causa dano máximo + rolagem extra.', condicao: '' },
            { nome: 'Recarga Rápida', dano: '0', elemento: '-', alvo: 'Individual', custo: 1, descricao: 'Ganha +2 de dano. Acumulável até 3 vezes.', condicao: '' },
            { nome: 'Tiro Atordoante', dano: '1d8 + Pontaria', elemento: 'Normal', alvo: 'Individual', custo: 2, descricao: 'Atordoa o inimigo, fazendo-o perder a ação (CD 15).', condicao: '' },
            { nome: 'Observação', dano: '0', elemento: '-', alvo: 'Individual', custo: 1, descricao: 'Identifica fraquezas (+3 de dano). Se acertar o ataque, +1d8 de dano extra.', condicao: '' },
            { nome: 'Tiro de Precisão Mágica', dano: '2d8 + Técnica', elemento: 'Luz', alvo: 'Individual', custo: 2, descricao: 'Ignora 4 pontos de Defesa.', condicao: '' },
            { nome: 'Posicionamento', dano: '0', elemento: '-', alvo: 'Individual', custo: 1, descricao: 'Ganha +3 de Precisão e +2 de dano por 2 rodadas.', condicao: '' },
            { nome: 'Tiro Explosivo', dano: '2d10 + Pontaria', elemento: 'Fogo', alvo: 'Área', custo: 3, descricao: 'Dispara um tiro com munição explosiva causando dano em área.', condicao: '' },
            { nome: 'Manutenção de Arma', dano: '0', elemento: '-', alvo: 'Individual', custo: 1, descricao: 'Ganha +3 de dano por 3 rodadas.', condicao: '' },
            { nome: 'Disparo Supressivo', dano: '1d8 + Pontaria', elemento: 'Normal', alvo: 'Área', custo: 2, descricao: 'Reduz a Precisão dos inimigos em -3 por 2 rodadas.', condicao: '' },
            { nome: 'Tiro Cego', dano: '2d4 + Intuição', elemento: 'Normal', alvo: 'Individual', custo: 2, descricao: 'Dispara sem mirar. Se acertar, é crítico automaticamente.', condicao: '' },
            { nome: 'Disparo Rápido', dano: '3d4 + Pontaria', elemento: 'Normal', alvo: 'Individual', custo: 2, descricao: 'Dispara vários tiros rápidos. Cada acerto concede +2 de dano acumulativo para o próximo uso (máximo +6).', condicao: '' }
        ],
        especiais: [
            { nome: 'Mira Telescópica', dano: '+2d10 no próximo ataque', elemento: '-', alvo: 'Individual', custo: 2, descricao: 'Identifica fraquezas. Próximo ataque ignora 5 Defesa.', condicao: 'Passar 1 rodada sem se mover ou atacar' },
            { nome: 'Tiro Envenenado', dano: '1d10 + Técnica', elemento: 'Sangue', alvo: 'Individual', custo: 2, descricao: 'Veneno (1d8 por 3 rodadas). Acumula com outros efeitos (+1d6).', condicao: 'Munição especial ou veneno preparado' },
            { nome: 'Análise de Fraqueza', dano: '0', elemento: '-', alvo: 'Individual', custo: 1, descricao: 'Identifica pontos fracos. Todos os ataques causam +3 de dano por 4 rodadas.', condicao: 'Observou o inimigo por 1 rodada' },
            { nome: 'Tiro de Oportunidade', dano: '2d10 + Pontaria', elemento: 'Normal', alvo: 'Individual', custo: 3, descricao: 'Dano dobrado se o aliado acertou um crítico.', condicao: 'Aliado acertou ataque corpo a corpo no mesmo inimigo na rodada atual' },
            { nome: 'Disparo Mortal', dano: '4d8 + Pontaria', elemento: 'Normal', alvo: 'Individual', custo: 5, descricao: 'Disparo com toda precisão. Se matar, recupera 15 de Vida e ganha +3 de Precisão.', condicao: 'Uma vez por combate. Acertou pelo menos 2 ataques no mesmo alvo antes' }
        ]
    },
    suporte: {
        normais: [
            { nome: 'Ataque Mágico', dano: '1d8 + Conhecimento', elemento: 'Normal', alvo: 'Individual', custo: 2, descricao: 'Dispara um projétil mágico no inimigo.', condicao: '' },
            { nome: 'Raio de Luz', dano: '2d6 + Conhecimento', elemento: 'Luz', alvo: 'Individual', custo: 2, descricao: 'Dispara um raio de luz. Dano dobrado contra Trevas/Sombra.', condicao: '' },
            { nome: 'Explosão Arcana', dano: '2d4 + Técnica', elemento: 'Normal', alvo: 'Área', custo: 3, descricao: 'Libera uma explosão de energia arcana ao redor de si mesmo.', condicao: '' },
            { nome: 'Jato de Luz', dano: '1d10 + Controle', elemento: 'Luz', alvo: 'Individual', custo: 2, descricao: 'Causa dano e cega o inimigo por 2 rodadas (-3 Precisão).', condicao: '' },
            { nome: 'Purga', dano: '2d8 + Encantamento', elemento: 'Luz', alvo: 'Individual', custo: 3, descricao: 'Canaliza energia purificadora. Dano dobrado contra mortos-vivos, demônios e trevas.', condicao: '' },
            { nome: 'Cura Leve', dano: '0', elemento: 'Luz', alvo: 'Individual', custo: 3, descricao: 'Cura um aliado em 2d8 de Vida.', condicao: '' },
            { nome: 'Fortalecer Aliado', dano: '0', elemento: 'Luz', alvo: 'Individual', custo: 2, descricao: 'Concede +3 de dano a um aliado por 3 rodadas.', condicao: '' },
            { nome: 'Purificação', dano: '0', elemento: 'Luz', alvo: 'Individual', custo: 2, descricao: 'Remove veneno e doenças de um aliado.', condicao: '' },
            { nome: 'Benção', dano: '0', elemento: 'Luz', alvo: 'Individual', custo: 2, descricao: 'Concede +3 de Precisão a um aliado por 3 rodadas.', condicao: '' },
            { nome: 'Cura em Área', dano: '0', elemento: 'Luz', alvo: 'Área', custo: 3, descricao: 'Cura todos os aliados em 2d6 de Vida.', condicao: '' },
            { nome: 'Restauração', dano: '0', elemento: 'Luz', alvo: 'Individual', custo: 3, descricao: 'Cura um aliado em 3d6 de Vida.', condicao: '' },
            { nome: 'Canalizar Energia', dano: '0', elemento: '-', alvo: 'Individual', custo: 3, descricao: 'Concede +4 de dano no próximo ataque de um aliado.', condicao: '' },
            { nome: 'Fortalecer Espírito', dano: '0', elemento: '-', alvo: 'Individual', custo: 2, descricao: 'Concede +3 de Determinação a um aliado por 3 rodadas.', condicao: '' },
            { nome: 'Palavra de Poder', dano: '0', elemento: 'Sombra', alvo: 'Individual', custo: 2, descricao: 'Reduz a Defesa do inimigo em -3 por 3 rodadas.', condicao: '' },
            { nome: 'Debilitar Inimigo', dano: '0', elemento: 'Sombra', alvo: 'Individual', custo: 2, descricao: 'Reduz a Precisão do inimigo em -3 por 3 rodadas.', condicao: '' },
            { nome: 'Maldição', dano: '0', elemento: 'Sombra', alvo: 'Individual', custo: 2, descricao: 'Reduz a Evasiva do inimigo em -3 por 3 rodadas.', condicao: '' },
            { nome: 'Silêncio', dano: '0', elemento: '-', alvo: 'Individual', custo: 3, descricao: 'Impede o uso de habilidades mágicas por 2 rodadas (CD 15).', condicao: '' },
            { nome: 'Cegueira', dano: '0', elemento: 'Luz', alvo: 'Individual', custo: 2, descricao: 'Reduz a Precisão do inimigo em -4 por 2 rodadas.', condicao: '' },
            { nome: 'Escudo Mágico', dano: '0', elemento: 'Luz', alvo: 'Individual', custo: 2, descricao: 'Reduz o dano recebido em -5 no próximo ataque.', condicao: '' },
            { nome: 'Proteção em Área', dano: '0', elemento: 'Luz', alvo: 'Área', custo: 3, descricao: 'Reduz o dano recebido em -3 por 2 rodadas para todos os aliados.', condicao: '' },
            { nome: 'Barreira de Luz', dano: '0', elemento: 'Luz', alvo: 'Área', custo: 3, descricao: 'Reduz o dano mágico recebido em -6 por 2 rodadas para todos os aliados.', condicao: '' },
            { nome: 'Vigor Divino', dano: '0', elemento: '-', alvo: 'Individual', custo: 2, descricao: 'Concede +3 de Vigor e reduz o dano recebido em -3 por 3 rodadas.', condicao: '' }
        ],
        especiais: [
            { nome: 'Escudo Sagrado', dano: '0', elemento: 'Luz', alvo: 'Individual', custo: 4, descricao: 'Absorve 15 de dano e concede +3 de Defesa por 3 rodadas.', condicao: 'Pelo menos 50% de Tolerância disponível' },
            { nome: 'Marca da Fragilidade', dano: '1d8 + Encantamento', elemento: 'Sombra', alvo: 'Individual', custo: 4, descricao: 'Inimigo sofre 1d8 de dano e fica com -3 de Defesa e -3 de Evasiva por 4 rodadas. O próximo ataque de um aliado causa +3d6 de dano.', condicao: 'Acertou uma habilidade de Agressão na rodada anterior' },
            { nome: 'Juízo Final', dano: '4d8 + Conhecimento', elemento: 'Luz', alvo: 'Individual', custo: 5, descricao: 'Causa dano massivo. Se matar o inimigo, todos os aliados recuperam 15 de Vida e ganham +3 de dano permanente pelo resto do combate.', condicao: 'Uma vez por combate. Inimigo com menos de 30% de Vida' }
        ]
    }
};