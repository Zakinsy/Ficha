// ========================================
// POWER EYES - SIMULADOR DE COMBATE
// ARQUIVO: config.js
// DESCRIÇÃO: Configurações centrais do sistema
// ========================================

// ===== CONFIGURAÇÕES GERAIS =====
const CONFIG = {
    // ===== VERSÃO =====
    VERSAO: '1.0.0',
    
    // ===== COLETA DE DADOS =====
    // Ligar/desligar a coleta automática de dados
    COLETAR_DADOS: true,
    
    // Discord Webhook (substitua pelos seus dados)
    DISCORD_WEBHOOK_URL: 'https://discord.com/api/webhooks/SEU_ID/SEU_TOKEN',
    
    // Google Forms (substitua pelo seu ID)
    GOOGLE_FORM_URL: 'https://docs.google.com/forms/d/e/SEU_ID/formResponse',
    
    // ===== FÓRMULAS =====
    // Chance de acerto
    CHANCE_MINIMA: 0.05,   // 5% mínimo
    CHANCE_MAXIMA: 0.95,   // 95% máximo
    CHANCE_BASE: 0.5,      // Base para cálculo (50%)
    CHANCE_POR_PONTO: 0.05, // Cada ponto de diferença = 5%
    
    // Penetração
    PENETRACAO_CONVERSAO: 0.05, // 1 ponto = 5%
    
    // Dano mínimo
    DANO_MINIMO: 0,
    
    // ===== SIMULAÇÃO =====
    // Padrões
    TEMPLATE_PADRAO: 'Médio',
    DEFAULT_INIMIGO: {
        nome: 'Inimigo',
        defesa: 6,
        evasiva: 8,
        vida: 70
    },
    
    // ===== INTERFACE =====
    // Limites
    MAX_HABILIDADES: 5,
    MAX_PERICIA: 3,
    MIN_PERICIA: -3,
    TOTAL_PONTOS_PERICIA: 7,
    
    // ===== DEBUG =====
    DEBUG: true,  // Mostrar logs no console
};

// ===== TEMPLATES DE INIMIGOS =====
const TEMPLATES = {
    'Muito Frágil': {
        defesa: 0,
        evasiva: 6,
        vida: 10,
        descricao: 'Civil ou criatura muito pequena'
    },
    'Frágil': {
        defesa: 2,
        evasiva: 10,
        vida: 25,
        descricao: 'Assassino, Suporte ou Arqueiro'
    },
    'Médio-Leve': {
        defesa: 4,
        evasiva: 9,
        vida: 45,
        descricao: 'Lutador ou Soldado leve'
    },
    'Médio': {
        defesa: 6,
        evasiva: 8,
        vida: 70,
        descricao: 'Tank ou Cavaleiro'
    },
    'Médio-Pesado': {
        defesa: 8,
        evasiva: 9,
        vida: 90,
        descricao: 'Cavaleiro Elite'
    },
    'Elite': {
        defesa: 12,
        evasiva: 11,
        vida: 55,
        descricao: 'Inimigo de elite, bem treinado'
    },
    'Pesado': {
        defesa: 10,
        evasiva: 10,
        vida: 60,
        descricao: 'Boss Mediano ou Golem'
    },
    'Criatura Gigante': {
        defesa: 8,
        evasiva: 4,
        vida: 120,
        descricao: 'Criatura grande e resistente'
    },
    'Criatura Rápida': {
        defesa: 4,
        evasiva: 16,
        vida: 35,
        descricao: 'Criatura ágil e esquiva'
    },
    'Boss Mágico': {
        defesa: 6,
        evasiva: 12,
        vida: 45,
        descricao: 'Boss especialista em magia'
    },
    'Muito Pesado': {
        defesa: 14,
        evasiva: 12,
        vida: 40,
        descricao: 'Boss Pesado ou Dragão Jovem'
    },
    'Hiper-Pesado': {
        defesa: 18,
        evasiva: 14,
        vida: 30,
        descricao: 'Boss Lendário ou Dragão Ancião'
    },
    'Boss Final': {
        defesa: 20,
        evasiva: 15,
        vida: 50,
        descricao: 'Boss Final da campanha'
    }
};

// ===== MAPEAMENTO DE NOMES (para exibição) =====
const NOMES_RACAS = {
    elfo: 'Elfo',
    fada: 'Fada',
    yangylien: 'Yangylien',
    trabokaka: 'Trabokaka',
    natfar: 'Natfar',
    gsonae: 'Gsonae',
    dragkkar: 'Dragkkar'
};

const NOMES_CLASSES = {
    tank: 'Tank',
    lutador: 'Lutador',
    assassino: 'Assassino',
    artilheiro: 'Artilheiro',
    suporte: 'Suporte'
};

const NOMES_VINCULOS = {
    mente: 'Mente (Mago)',
    corpo: 'Corpo (Feiticeiro)',
    alma: 'Alma (Bruxo)',
    externo: 'Externo (Canalizador)',
    desvinculado: 'Desvinculado'
};

const NOMES_ELEMENTOS = {
    normal: 'Normal',
    fogo: 'Fogo',
    agua: 'Agua',
    ar: 'Ar',
    terra: 'Terra',
    luz: 'Luz',
    sombra: 'Sombra',
    raio: 'Raio',
    lava: 'Lava',
    gelo: 'Gelo',
    magma: 'Magma',
    sangue: 'Sangue',
    metal: 'Metal',
    cristal: 'Cristal',
    som: 'Som',
    eter: 'Eter',
    criacao: 'Criacao',
    vazio: 'Vazio'
};

const NOMES_PERICIA = {
    atletismo: 'Atletismo',
    acrobacia: 'Acrobacia',
    brutalidade: 'Brutalidade',
    furtividade: 'Furtividade',
    vigor: 'Vigor',
    conhecimento: 'Conhecimento',
    tecnica: 'Tecnica',
    controle: 'Controle',
    encantamento: 'Encantamento',
    sintonia: 'Sintonia',
    persuasao: 'Persuasao',
    intimidacao: 'Intimidacao',
    enganacao: 'Enganacao',
    diplomacia: 'Diplomacia',
    manipulacao: 'Manipulacao',
    pontaria: 'Pontaria',
    tatica: 'Tatica',
    fortificacao: 'Fortificacao',
    sobrevivencia: 'Sobrevivencia',
    lideranca: 'Lideranca',
    percepcao: 'Percepcao',
    sanidade: 'Sanidade',
    determinacao: 'Determinacao',
    intuicao: 'Intuicao',
    memoria: 'Memoria'
};

// ===== PERÍCIAS POR CATEGORIA =====
const PERICIAS_POR_CATEGORIA = {
    'Fisicas': ['atletismo', 'acrobacia', 'brutalidade', 'furtividade', 'vigor'],
    'Magicas': ['conhecimento', 'tecnica', 'controle', 'encantamento', 'sintonia'],
    'Sociais': ['persuasao', 'intimidacao', 'enganacao', 'diplomacia', 'manipulacao'],
    'Belicas': ['pontaria', 'tatica', 'fortificacao', 'sobrevivencia', 'lideranca'],
    'Mentais': ['percepcao', 'sanidade', 'determinacao', 'intuicao', 'memoria']
};

// ===== DADOS DAS CLASSES (atributos base) =====
const DADOS_CLASSES = {
    tank: {
        nome: 'Tank',
        vida: '120 + 2d6',
        defesa: 7,
        evasiva: 8,
        precisao: 10,
        letalidade: 1,
        penetracao: 7,  // 35%
        tolerancia: 18,
        dadoDano: 'd12',
        modificador: 2
    },
    lutador: {
        nome: 'Lutador',
        vida: '90 + 2d6',
        defesa: 5,
        evasiva: 9,
        precisao: 13,
        letalidade: 1,
        penetracao: 7,  // 35%
        tolerancia: 18,
        dadoDano: 'd10',
        modificador: 1
    },
    assassino: {
        nome: 'Assassino',
        vida: '60 + 2d6',
        defesa: 2,
        evasiva: 14,
        precisao: 16,
        letalidade: 3,
        penetracao: 5,  // 25%
        tolerancia: 18,
        dadoDano: 'd10',
        modificador: 1
    },
    artilheiro: {
        nome: 'Artilheiro',
        vida: '70 + 2d6',
        defesa: 3,
        evasiva: 12,
        precisao: 14,
        letalidade: 1,
        penetracao: 11, // 55%
        tolerancia: 18,
        dadoDano: 'd10',
        modificador: 1
    },
    suporte: {
        nome: 'Suporte',
        vida: '80 + 2d6',
        defesa: 3,
        evasiva: 10,
        precisao: 12,
        letalidade: 1,
        penetracao: 3,  // 15%
        tolerancia: 18,
        dadoDano: 'd6',
        modificador: 0
    }
};

// ===== BÔNUS DE RAÇA E VÍNCULO =====
const BONUS_RACA = {
    elfo: { percepcao: 2, conhecimento: 1, vigor: -1, brutalidade: -1 },
    fada: { furtividade: 2, encantamento: 1, brutalidade: -1, vigor: -1 },
    yangylien: { lideranca: 2, determinacao: 1, enganacao: -1, furtividade: -1 },
    trabokaka: { percepcao: 2, pontaria: 1, furtividade: -1, diplomacia: -1 },
    natfar: { atletismo: 2, sobrevivencia: 1, furtividade: -1, vigor: -1 },
    gsonae: { conhecimento: 2, tatica: 1, vigor: -1, brutalidade: -1 },
    dragkkar: { intimidacao: 2, vigor: 1, furtividade: -1, diplomacia: -1 }
};

const BONUS_VINCULO = {
    mente: { conhecimento: 2, tecnica: 1, vigor: -1, atletismo: -1 },
    corpo: {},
    alma: { determinacao: 1 },
    externo: {},
    desvinculado: { vigor: 1, sanidade: 1, determinacao: 1, conhecimento: -1, encantamento: -1 }
};

// ===== MÉDIA DOS DADOS =====
function mediaDado(dado) {
    const mapa = {
        'd4': 2.5,
        'd6': 3.5,
        'd8': 4.5,
        'd10': 5.5,
        'd12': 6.5,
        'd20': 10.5
    };
    return mapa[dado] || 3.5;
}

// ===== EXPORTAÇÃO (para uso em outros arquivos) =====
// Como estamos usando HTML puro com <script>, as variáveis ficam no escopo global
// Para organizar, vamos expor tudo em um objeto global

const POWER_EYES_CONFIG = {
    CONFIG: CONFIG,
    TEMPLATES: TEMPLATES,
    NOMES_RACAS: NOMES_RACAS,
    NOMES_CLASSES: NOMES_CLASSES,
    NOMES_VINCULOS: NOMES_VINCULOS,
    NOMES_ELEMENTOS: NOMES_ELEMENTOS,
    NOMES_PERICIA: NOMES_PERICIA,
    PERICIAS_POR_CATEGORIA: PERICIAS_POR_CATEGORIA,
    DADOS_CLASSES: DADOS_CLASSES,
    BONUS_RACA: BONUS_RACA,
    BONUS_VINCULO: BONUS_VINCULO,
    mediaDado: mediaDado
};

// Também expor individualmente para compatibilidade
window.CONFIG = CONFIG;
window.TEMPLATES = TEMPLATES;
window.NOMES_RACAS = NOMES_RACAS;
window.NOMES_CLASSES = NOMES_CLASSES;
window.NOMES_VINCULOS = NOMES_VINCULOS;
window.NOMES_ELEMENTOS = NOMES_ELEMENTOS;
window.NOMES_PERICIA = NOMES_PERICIA;
window.PERICIAS_POR_CATEGORIA = PERICIAS_POR_CATEGORIA;
window.DADOS_CLASSES = DADOS_CLASSES;
window.BONUS_RACA = BONUS_RACA;
window.BONUS_VINCULO = BONUS_VINCULO;
window.mediaDado = mediaDado;

// Log de inicialização
if (CONFIG.DEBUG) {
    console.log('⚙️ Power Eyes - Configurações carregadas');
    console.log('📦 Versão:', CONFIG.VERSAO);
    console.log('📋 Templates disponíveis:', Object.keys(TEMPLATES).length);
    console.log('✅ Configuração concluída!');
}