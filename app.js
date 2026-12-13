// ============================================================================
// INVERX - BANCO DE DADOS COMPLETO DE PARÂMETROS E CÓDIGOS DE ERRO
// Todas as marcas e modelos com descrições detalhadas de cada parâmetro
// Baseado em manuais de programação oficiais de cada fabricante
// ============================================================================

const MARCAS = [
    { id: 'weg', nome: 'WEG', icone: 'W' },
    { id: 'siemens', nome: 'Siemens', icone: 'S' },
    { id: 'schneider', nome: 'Schneider', icone: 'S' },
    { id: 'abb', nome: 'ABB', icone: 'A' },
    { id: 'danfoss', nome: 'Danfoss', icone: 'D' },
    { id: 'mitsubishi', nome: 'Mitsubishi', icone: 'M' },
    { id: 'yaskawa', nome: 'Yaskawa', icone: 'Y' },
    { id: 'allenbradley', nome: 'Allen-Bradley', icone: 'A' },
    { id: 'delta', nome: 'Delta', icone: 'D' },
    { id: 'omron', nome: 'Omron', icone: 'O' }
];

// ============================================================================
// PARÂMETROS DE PARAMETRIZAÇÃO - TODOS OS CÓDIGOS COM DESCRIÇÃO DETALHADA
// Estrutura: { marca: { modelo: [ { codigo, descricao, faixa, padrao, unidade } ] } }
// ============================================================================

const PARAMETRIZACAO = {

    // ========================================================================
    // WEG - Linha CFW
    // ========================================================================
    weg: {
        'CFW500': [
            { codigo: 'P0000', descricao: 'Senha de acesso aos parâmetros. Define o nível de liberação para visualização e alteração dos parâmetros do inversor.', faixa: '0 a 9999', padrao: '0', unidade: '-' },
            { codigo: 'P0001', descricao: 'Status do inversor. Indica o estado atual do equipamento (ex.: pronto, em marcha, falha).', faixa: 'Somente leitura', padrao: '-', unidade: '-' },
            { codigo: 'P0002', descricao: 'Frequência de saída em Hz. Valor da frequência aplicada ao motor no instante.', faixa: 'Somente leitura', padrao: '-', unidade: 'Hz' },
            { codigo: 'P0003', descricao: 'Velocidade do motor em RPM. Velocidade estimada ou medida do eixo do motor.', faixa: 'Somente leitura', padrao: '-', unidade: 'RPM' },
            { codigo: 'P0004', descricao: 'Tensão do barramento CC. Tensão contínua interna do inversor.', faixa: 'Somente leitura', padrao: '-', unidade: 'V' },
            { codigo: 'P0005', descricao: 'Temperatura do dissipador (heat sink). Temperatura dos IGBTs.', faixa: 'Somente leitura', padrao: '-', unidade: '°C' },
            { codigo: 'P0013', descricao: 'Corrente de saída em Amperes. Corrente fornecida ao motor.', faixa: 'Somente leitura', padrao: '-', unidade: 'A' },
            { codigo: 'P0100', descricao: 'Tempo de rampa de aceleração. Tempo para o inversor ir de 0 Hz à frequência máxima.', faixa: '0,1 a 999,9 s', padrao: '5,0 s', unidade: 's' },
            { codigo: 'P0101', descricao: 'Tempo de rampa de desaceleração. Tempo para o inversor ir da frequência máxima a 0 Hz.', faixa: '0,1 a 999,9 s', padrao: '10,0 s', unidade: 's' },
            { codigo: 'P0102', descricao: 'Tempo de rampa de aceleração 2. Segunda rampa de aceleração selecionável por entrada digital.', faixa: '0,1 a 999,9 s', padrao: '5,0 s', unidade: 's' },
            { codigo: 'P0103', descricao: 'Tempo de rampa de desaceleração 2. Segunda rampa de desaceleração selecionável por entrada digital.', faixa: '0,1 a 999,9 s', padrao: '10,0 s', unidade: 's' },
            { codigo: 'P0104', descricao: 'Tipo de rampa. Seleciona entre rampa linear ou rampa S (suavizada).', faixa: '0 = Linear, 1 = Rampa S', padrao: '0', unidade: '-' },
            { codigo: 'P0105', descricao: 'Seleção 1ª/2ª rampa. Define a fonte de comando para ativar a segunda rampa de aceleração/desaceleração.', faixa: '0 a 6', padrao: '2', unidade: '-' },
            { codigo: 'P0133', descricao: 'Referência de frequência mínima. Limite inferior da referência de frequência aplicada a qualquer fonte.', faixa: '0,0 a 300,0 Hz', padrao: '3,0 Hz', unidade: 'Hz' },
            { codigo: 'P0134', descricao: 'Referência de frequência máxima. Limite superior da referência de frequência aplicada a qualquer fonte.', faixa: '0,0 a 300,0 Hz', padrao: '66,0 Hz', unidade: 'Hz' },
            { codigo: 'P0135', descricao: 'Corrente máxima de saída. Corrente nominal máxima que o inversor pode fornecer.', faixa: 'Somente leitura', padrao: '-', unidade: 'A' },
            { codigo: 'P0156', descricao: 'Corrente nominal do motor para proteção térmica. Valor da corrente nominal do motor usada na proteção contra sobrecarga.', faixa: '0 a 999,9 A', padrao: 'Conforme modelo', unidade: 'A' },
            { codigo: 'P0157', descricao: 'Fator de serviço do motor. Fator multiplicador da corrente nominal para cálculo da sobrecarga.', faixa: '0,00 a 2,00', padrao: '1,00', unidade: '-' },
            { codigo: 'P0158', descricao: 'Classe de proteção térmica do motor. Define a curva de proteção contra sobrecarga do motor.', faixa: '0 a 20', padrao: '10', unidade: '-' },
            { codigo: 'P0202', descricao: 'Modo de controle do inversor. Seleciona o tipo de controle (V/f escalar, vetorial sensorless, vetorial com encoder).', faixa: '0=V/f linear, 1=V/f quadratico, 3=Vetorial sensorless, 4=Vetorial com encoder, 5=VVW', padrao: '0', unidade: '-' },
            { codigo: 'P0296', descricao: 'Tensão nominal da rede de alimentação. Tensão da rede elétrica conectada ao inversor.', faixa: 'Conforme modelo', padrao: 'Conforme modelo', unidade: 'V' },
            { codigo: 'P0314', descricao: 'Timeout de comunicação serial. Tempo máximo sem comunicação antes de gerar falha.', faixa: '0 a 9999', padrao: '0', unidade: 'ms' },
            { codigo: 'P0221', descricao: 'Fonte da referência de velocidade 1. Define de onde vem o sinal de referência de velocidade.', faixa: '0 a 15', padrao: '1', unidade: '-' },
            { codigo: 'P0222', descricao: 'Fonte da referência de velocidade 2. Segunda fonte de referência selecionável.', faixa: '0 a 15', padrao: '0', unidade: '-' },
            { codigo: 'P0263', descricao: 'Função da entrada digital 1. Define a função atribuída ao terminal DI1 (ex.: Gira/Parada).', faixa: '0 a 99', padrao: '1', unidade: '-' },
            { codigo: 'P0264', descricao: 'Função da entrada digital 2. Define a função atribuída ao terminal DI2.', faixa: '0 a 99', padrao: '2', unidade: '-' },
            { codigo: 'P0265', descricao: 'Função da entrada digital 3. Define a função atribuída ao terminal DI3.', faixa: '0 a 99', padrao: '3', unidade: '-' },
            { codigo: 'P0270', descricao: 'Função da entrada digital 6. Define a função atribuída ao terminal DI6.', faixa: '0 a 99', padrao: '6', unidade: '-' },
            { codigo: 'P0275', descricao: 'Saída digital responsável por indicação de falha. Define qual saída relé indica falha do inversor.', faixa: '0 a 99', padrao: '13', unidade: '-' },
            { codigo: 'P0399', descricao: 'Tensão nominal do motor. Tensão de placa do motor conectado.', faixa: 'Conforme modelo', padrao: 'Conforme modelo', unidade: 'V' },
            { codigo: 'P0400', descricao: 'Corrente nominal do motor. Corrente de placa do motor.', faixa: '0 a 999,9 A', padrao: 'Conforme modelo', unidade: 'A' },
            { codigo: 'P0401', descricao: 'RPM nominal do motor. Velocidade nominal do motor da placa.', faixa: '0 a 9999 RPM', padrao: 'Conforme modelo', unidade: 'RPM' },
            { codigo: 'P0402', descricao: 'Frequência nominal do motor. Frequência de placa do motor (50 ou 60 Hz).', faixa: '0 a 300,0 Hz', padrao: '60,0 Hz', unidade: 'Hz' },
            { codigo: 'P0403', descricao: 'Potência nominal do motor. Potência de placa do motor.', faixa: '0 a 999,9 kW', padrao: 'Conforme modelo', unidade: 'kW' },
            { codigo: 'P0500', descricao: 'Função de frenagem DC. Habilita ou desabilita a frenagem por injeção de corrente contínua.', faixa: '0 a 3', padrao: '0', unidade: '-' },
            { codigo: 'P0501', descricao: 'Tempo de frenagem DC. Duração da injeção de corrente DC ao parar.', faixa: '0 a 999,9 s', padrao: '0,0 s', unidade: 's' },
            { codigo: 'P0204', descricao: 'Reset de parâmetros para padrão de fábrica. Restaura todos os valores originais do inversor.', faixa: '0 a 9', padrao: '0', unidade: '-' }
        ],
        'CFW300': [
            { codigo: 'P0000', descricao: 'Senha de acesso aos parâmetros. Libera ou bloqueia a edição dos parâmetros.', faixa: '0 a 9999', padrao: '0', unidade: '-' },
            { codigo: 'P0100', descricao: 'Tempo de rampa de aceleração. Tempo para acelerar de 0 Hz à frequência máxima.', faixa: '0,1 a 999,9 s', padrao: '5,0 s', unidade: 's' },
            { codigo: 'P0101', descricao: 'Tempo de rampa de desaceleração. Tempo para desacelerar da frequência máxima a 0 Hz.', faixa: '0,1 a 999,9 s', padrao: '10,0 s', unidade: 's' },
            { codigo: 'P0133', descricao: 'Frequência mínima de operação.', faixa: '0,0 a 300,0 Hz', padrao: '3,0 Hz', unidade: 'Hz' },
            { codigo: 'P0134', descricao: 'Frequência máxima de operação.', faixa: '0,0 a 300,0 Hz', padrao: '66,0 Hz', unidade: 'Hz' },
            { codigo: 'P0202', descricao: 'Modo de controle (V/f linear, V/f quadrático, vetorial sensorless).', faixa: '0 a 5', padrao: '0', unidade: '-' },
            { codigo: 'P0296', descricao: 'Tensão nominal da rede.', faixa: 'Conforme modelo', padrao: 'Conforme modelo', unidade: 'V' },
            { codigo: 'P0156', descricao: 'Corrente nominal do motor para proteção térmica.', faixa: '0 a 999,9 A', padrao: 'Conforme modelo', unidade: 'A' },
            { codigo: 'P0263', descricao: 'Função da entrada digital 1 (DI1).', faixa: '0 a 99', padrao: '1', unidade: '-' },
            { codigo: 'P0275', descricao: 'Saída digital - indicação de falha.', faixa: '0 a 99', padrao: '13', unidade: '-' },
            { codigo: 'P0204', descricao: 'Reset de parâmetros para padrão de fábrica.', faixa: '0 a 9', padrao: '0', unidade: '-' }
        ],
        'CFW11': [
            { codigo: 'P0202', descricao: 'Modo de controle do inversor (Vectrue Technology). Seleciona V/f escalar, VVW sensorless ou vetorial com encoder.', faixa: '0 a 5', padrao: '0', unidade: '-' },
            { codigo: 'P0135', descricao: 'Corrente de saída em tempo real.', faixa: 'Somente leitura', padrao: '-', unidade: 'A' },
            { codigo: 'P0004', descricao: 'Tensão do barramento CC em tempo real.', faixa: 'Somente leitura', padrao: '-', unidade: 'V' },
            { codigo: 'P0100', descricao: 'Rampa de aceleração principal.', faixa: '0,1 a 999,9 s', padrao: '5,0 s', unidade: 's' },
            { codigo: 'P0101', descricao: 'Rampa de desaceleração principal.', faixa: '0,1 a 999,9 s', padrao: '10,0 s', unidade: 's' },
            { codigo: 'P0296', descricao: 'Tensão da rede de alimentação.', faixa: 'Conforme modelo', padrao: 'Conforme modelo', unidade: 'V' },
            { codigo: 'P0204', descricao: 'Reset de parâmetros para padrão de fábrica.', faixa: '0 a 9', padrao: '0', unidade: '-' }
        ],
        'CFW700': [
            { codigo: 'P0100', descricao: 'Tempo de rampa de aceleração.', faixa: '0,1 a 999,9 s', padrao: '5,0 s', unidade: 's' },
            { codigo: 'P0101', descricao: 'Tempo de rampa de desaceleração.', faixa: '0,1 a 999,9 s', padrao: '10,0 s', unidade: 's' },
            { codigo: 'P0202', descricao: 'Modo de controle do inversor.', faixa: '0 a 5', padrao: '0', unidade: '-' },
            { codigo: 'P0296', descricao: 'Tensão nominal da rede.', faixa: 'Conforme modelo', padrao: 'Conforme modelo', unidade: 'V' },
            { codigo: 'P0156', descricao: 'Corrente nominal do motor para proteção térmica.', faixa: '0 a 999,9 A', padrao: 'Conforme modelo', unidade: 'A' },
            { codigo: 'P0204', descricao: 'Reset de parâmetros para padrão de fábrica.', faixa: '0 a 9', padrao: '0', unidade: '-' }
        ]
    },

    // ========================================================================
    // SIEMENS - Sinamics G120 / V20 / Micromaster
    // ========================================================================
    siemens: {
        'G120': [
            { codigo: 'p0003', descricao: 'Nível de acesso ao usuário. Define quais parâmetros estão visíveis e editáveis.', faixa: '0 a 4', padrao: '1', unidade: '-' },
            { codigo: 'p0010', descricao: 'Comissão rápida (Quick Commissioning). Inicia o processo de configuração inicial do motor.', faixa: '0 a 30', padrao: '0', unidade: '-' },
            { codigo: 'p0970', descricao: 'Reset de parâmetros. Restaura valores de fábrica.', faixa: '0 a 9', padrao: '0', unidade: '-' },
            { codigo: 'p0300', descricao: 'Seleção do tipo de motor. Define se o motor é assíncrono (indução) ou síncrono.', faixa: '0 a 2', padrao: '1', unidade: '-' },
            { codigo: 'p0304', descricao: 'Tensão nominal do motor. Tensão de placa do motor.', faixa: 'Conforme modelo', padrao: 'Conforme modelo', unidade: 'V' },
            { codigo: 'p0305', descricao: 'Corrente nominal do motor. Corrente de placa do motor.', faixa: '0 a 9999 A', padrao: 'Conforme modelo', unidade: 'A' },
            { codigo: 'p0307', descricao: 'Potência nominal do motor. Potência de placa do motor.', faixa: '0 a 9999 kW', padrao: 'Conforme modelo', unidade: 'kW' },
            { codigo: 'p0310', descricao: 'Frequência nominal do motor. Frequência de placa (50 ou 60 Hz).', faixa: '0 a 9999 Hz', padrao: '50 Hz', unidade: 'Hz' },
            { codigo: 'p0311', descricao: 'Frequência nominal do motor (RPM). Velocidade nominal de rotação.', faixa: '0 a 9999 RPM', padrao: 'Conforme modelo', unidade: 'RPM' },
            { codigo: 'p0312', descricao: 'RPM nominal do motor. Velocidade nominal do eixo.', faixa: '0 a 9999 RPM', padrao: 'Conforme modelo', unidade: 'RPM' },
            { codigo: 'p0335', descricao: 'Arrefecimento do motor. Define o método de refrigeração do motor.', faixa: '0 a 4', padrao: '0', unidade: '-' },
            { codigo: 'p1080', descricao: 'Velocidade mínima 1. Velocidade mínima de operação do motor.', faixa: '0 a p1082', padrao: '0 RPM', unidade: 'RPM' },
            { codigo: 'p1082', descricao: 'Velocidade máxima 1. Velocidade máxima de operação do motor.', faixa: 'p1080 a 9999', padrao: 'Conforme modelo', unidade: 'RPM' },
            { codigo: 'p1120', descricao: 'Tempo de rampa de aceleração (rampa de subida). Tempo para ir de 0 à velocidade máxima.', faixa: '0,000 a 999999 s', padrao: '10,000 s', unidade: 's' },
            { codigo: 'p1121', descricao: 'Tempo de rampa de desaceleração (rampa de descida). Tempo para ir da velocidade máxima a 0.', faixa: '0,000 a 999999 s', padrao: '10,000 s', unidade: 's' },
            { codigo: 'p1130', descricao: 'Aceleração inicial (suavização rampa). Tempo de arredondamento no início da aceleração.', faixa: '0,000 a 999999 s', padrao: '0,000 s', unidade: 's' },
            { codigo: 'p1131', descricao: 'Aceleração final (suavização rampa). Tempo de arredondamento no final da aceleração.', faixa: '0,000 a 999999 s', padrao: '0,000 s', unidade: 's' },
            { codigo: 'p1132', descricao: 'Desaceleração final (suavização rampa). Tempo de arredondamento no final da desaceleração.', faixa: '0,000 a 999999 s', padrao: '0,000 s', unidade: 's' },
            { codigo: 'p1133', descricao: 'Desaceleração inicial (suavização rampa). Tempo de arredondamento no início da desaceleração.', faixa: '0,000 a 999999 s', padrao: '0,000 s', unidade: 's' },
            { codigo: 'p1135', descricao: 'Tempo de rampa OFF3. Tempo de desaceleração para parada de emergência (OFF3).', faixa: '0,000 a 999999 s', padrao: '10,000 s', unidade: 's' },
            { codigo: 'p1300', descricao: 'Modo de controle (Open-loop/closed-loop operating mode). Seleciona V/f, vetorial sensorless ou vetorial com encoder.', faixa: '0 a 23', padrao: '0', unidade: '-' },
            { codigo: 'p1310', descricao: 'Aumento de tensão a 0 Hz (V/f). Tensão de compensação em baixa frequência.', faixa: '0 a 255 V', padrao: 'Conforme modelo', unidade: 'V' },
            { codigo: 'p1311', descricao: 'Aumento de tensão na aceleração (V/f). Tensão extra durante a rampa de aceleração.', faixa: '0 a 255 V', padrao: '0', unidade: 'V' },
            { codigo: 'p1312', descricao: 'Aumento de tensão na variação do setpoint (V/f).', faixa: '0 a 255 V', padrao: '0', unidade: 'V' },
            { codigo: 'p1501', descricao: 'Seleção do modo de controle de torque. Define se o controle é de velocidade ou torque.', faixa: '0 a 2', padrao: '0', unidade: '-' },
            { codigo: 'p1900', descricao: 'Identificação dos dados do motor. Executa medição automática dos parâmetros do motor.', faixa: '0 a 2', padrao: '0', unidade: '-' },
            { codigo: 'p1910', descricao: 'Seleção de teste do motor (autotuning). Define o tipo de identificação do motor.', faixa: '0 a 29', padrao: '0', unidade: '-' },
            { codigo: 'p3900', descricao: 'Fim da comissão rápida (end of quick commissioning). Finaliza o ajuste inicial e salva parâmetros do motor.', faixa: '0 a 1', padrao: '0', unidade: '-' },
            { codigo: 'p2200', descricao: 'Habilitação do controlador PID. Ativa ou desativa a função PID embutida.', faixa: '0 a 1', padrao: '0', unidade: '-' },
            { codigo: 'p0918', descricao: 'Endereço Profibus. Endereço de nó do drive na rede Profibus.', faixa: '0 a 126', padrao: '3', unidade: '-' },
            { codigo: 'r0000', descricao: 'Frequência de saída (read-only). Frequência aplicada ao motor no instante.', faixa: 'Somente leitura', padrao: '-', unidade: 'Hz' },
            { codigo: 'r0020', descricao: 'Frequência de referência (read-only). Frequência comandada ao inversor.', faixa: 'Somente leitura', padrao: '-', unidade: 'Hz' },
            { codigo: 'r0027', descricao: 'Corrente de saída (read-only). Corrente fornecida ao motor.', faixa: 'Somente leitura', padrao: '-', unidade: 'A' },
            { codigo: 'r0070', descricao: 'Tensão do barramento CC (read-only). Tensão contínua interna.', faixa: 'Somente leitura', padrao: '-', unidade: 'V' },
            { codigo: 'r0947', descricao: 'Código da última falha (read-only). Número do código de falha mais recente.', faixa: 'Somente leitura', padrao: '-', unidade: '-' },
            { codigo: 'r0949', descricao: 'Valor do erro da falha (read-only). Valor associado ao código de falha.', faixa: 'Somente leitura', padrao: '-', unidade: '-' },
            { codigo: 'r0948', descricao: 'Momento da ocorrência da falha (read-only). Timestamp da falha.', faixa: 'Somente leitura', padrao: '-', unidade: '-' },
            { codigo: 'P0952', descricao: 'Número de mensagens de falha armazenadas. Quantidade de falhas no histórico.', faixa: 'Somente leitura', padrao: '-', unidade: '-' }
        ],
        'V20': [
            { codigo: 'p0003', descricao: 'Nível de acesso ao usuário.', faixa: '0 a 4', padrao: '1', unidade: '-' },
            { codigo: 'p0010', descricao: 'Comissão rápida (quick commissioning).', faixa: '0 a 30', padrao: '0', unidade: '-' },
            { codigo: 'p0304', descricao: 'Tensão nominal do motor.', faixa: 'Conforme modelo', padrao: 'Conforme modelo', unidade: 'V' },
            { codigo: 'p0305', descricao: 'Corrente nominal do motor.', faixa: '0 a 9999 A', padrao: 'Conforme modelo', unidade: 'A' },
            { codigo: 'p0307', descricao: 'Potência nominal do motor.', faixa: '0 a 9999 kW', padrao: 'Conforme modelo', unidade: 'kW' },
            { codigo: 'p0311', descricao: 'Frequência nominal do motor.', faixa: '0 a 9999 Hz', padrao: '50 Hz', unidade: 'Hz' },
            { codigo: 'p1080', descricao: 'Velocidade mínima.', faixa: '0 a p1082', padrao: '0', unidade: 'RPM' },
            { codigo: 'p1082', descricao: 'Velocidade máxima.', faixa: 'p1080 a 9999', padrao: 'Conforme modelo', unidade: 'RPM' },
            { codigo: 'p1120', descricao: 'Tempo de rampa de aceleração.', faixa: '0,000 a 999999 s', padrao: '10,000 s', unidade: 's' },
            { codigo: 'p1121', descricao: 'Tempo de rampa de desaceleração.', faixa: '0,000 a 999999 s', padrao: '10,000 s', unidade: 's' },
            { codigo: 'p1300', descricao: 'Modo de controle (V/f, SLVC, etc).', faixa: '0 a 23', padrao: '0', unidade: '-' },
            { codigo: 'p1910', descricao: 'Autotuning do motor.', faixa: '0 a 29', padrao: '0', unidade: '-' },
            { codigo: 'p3900', descricao: 'Fim da comissão rápida.', faixa: '0 a 1', padrao: '0', unidade: '-' },
            { codigo: 'p0970', descricao: 'Reset de parâmetros para padrão de fábrica.', faixa: '0 a 9', padrao: '0', unidade: '-' }
        ],
        'G120C': [
            { codigo: 'p0003', descricao: 'Nível de acesso ao usuário.', faixa: '0 a 4', padrao: '1', unidade: '-' },
            { codigo: 'p0010', descricao: 'Comissão rápida.', faixa: '0 a 30', padrao: '0', unidade: '-' },
            { codigo: 'p0304', descricao: 'Tensão nominal do motor.', faixa: 'Conforme modelo', padrao: 'Conforme modelo', unidade: 'V' },
            { codigo: 'p0305', descricao: 'Corrente nominal do motor.', faixa: '0 a 9999 A', padrao: 'Conforme modelo', unidade: 'A' },
            { codigo: 'p0307', descricao: 'Potência nominal do motor.', faixa: '0 a 9999 kW', padrao: 'Conforme modelo', unidade: 'kW' },
            { codigo: 'p0311', descricao: 'Frequência nominal do motor.', faixa: '0 a 9999 Hz', padrao: '50 Hz', unidade: 'Hz' },
            { codigo: 'p1080', descricao: 'Velocidade mínima.', faixa: '0 a p1082', padrao: '0', unidade: 'RPM' },
            { codigo: 'p1082', descricao: 'Velocidade máxima.', faixa: 'p1080 a 9999', padrao: 'Conforme modelo', unidade: 'RPM' },
            { codigo: 'p1120', descricao: 'Tempo de rampa de aceleração.', faixa: '0,000 a 999999 s', padrao: '10,000 s', unidade: 's' },
            { codigo: 'p1121', descricao: 'Tempo de rampa de desaceleração.', faixa: '0,000 a 999999 s', padrao: '10,000 s', unidade: 's' },
            { codigo: 'p1300', descricao: 'Modo de controle.', faixa: '0 a 23', padrao: '0', unidade: '-' },
            { codigo: 'p1910', descricao: 'Autotuning do motor.', faixa: '0 a 29', padrao: '0', unidade: '-' },
            { codigo: 'p3900', descricao: 'Fim da comissão rápida.', faixa: '0 a 1', padrao: '0', unidade: '-' },
            { codigo: 'p0970', descricao: 'Reset de parâmetros para padrão de fábrica.', faixa: '0 a 9', padrao: '0', unidade: '-' }
        ]
    },

    // ========================================================================
    // SCHNEIDER ELECTRIC - Altivar
    // ========================================================================
    schneider: {
        'ATV320': [
            { codigo: 'bFr', descricao: '[Standard mot. freq] - Frequência padrão do motor. Seleciona 50 Hz IEC ou 60 Hz NEMA.', faixa: '[50Hz IEC] / [60Hz NEMA]', padrao: '[50Hz IEC]', unidade: 'Hz' },
            { codigo: 'tCC', descricao: '[2/3 wire control] - Tipo de controle por fios (2 fios ou 3 fios) para partida/parada.', faixa: '[2 wire] / [3 wire]', padrao: '[2 wire]', unidade: '-' },
            { codigo: 'Ctt', descricao: '[Motor control type] - Tipo de controle do motor (V/f padrão, escalar, vetorial).', faixa: '[Std] / [V/f]', padrao: '[Std]', unidade: '-' },
            { codigo: 'nPr', descricao: '[Rated motor power] - Potência nominal do motor da placa (kW).', faixa: 'Conforme modelo', padrao: 'Conforme modelo', unidade: 'kW' },
            { codigo: 'UnS', descricao: '[Rated motor volt.] - Tensão nominal do motor da placa (V).', faixa: 'Conforme modelo', padrao: 'Conforme modelo', unidade: 'V' },
            { codigo: 'nCr', descricao: '[Rated mot. current] - Corrente nominal do motor da placa (A).', faixa: 'Conforme modelo', padrao: 'Conforme modelo', unidade: 'A' },
            { codigo: 'FrS', descricao: '[Rated motor freq.] - Frequência nominal do motor da placa (Hz).', faixa: 'Conforme modelo', padrao: '50,0 Hz', unidade: 'Hz' },
            { codigo: 'nSP', descricao: '[Rated motor speed] - RPM nominal do motor da placa.', faixa: 'Conforme modelo', padrao: 'Conforme modelo', unidade: 'RPM' },
            { codigo: 'ItH', descricao: '[Mot. therm. current] - Corrente de proteção térmica do motor (A). Corrente de monitoramento da sobrecarga.', faixa: 'Conforme modelo', padrao: 'Conforme modelo', unidade: 'A' },
            { codigo: 'ACC', descricao: '[Acceleration] - Tempo de aceleração. Tempo para acelerar de velocidade zero à alta velocidade.', faixa: '0,0 a 999,9 s', padrao: '3,0 s', unidade: 's' },
            { codigo: 'dEC', descricao: '[Deceleration] - Tempo de desaceleração. Tempo para desacelerar da alta velocidade a zero.', faixa: '0,0 a 999,9 s', padrao: '3,0 s', unidade: 's' },
            { codigo: 'LSP', descricao: '[Low speed] - Velocidade baixa. Frequência mínima de referência.', faixa: '0 a HSP', padrao: '0 Hz', unidade: 'Hz' },
            { codigo: 'HSP', descricao: '[High speed] - Velocidade alta. Frequência máxima de referência.', faixa: 'LSP a tFr', padrao: '50 Hz', unidade: 'Hz' },
            { codigo: 'tFr', descricao: '[Max Frequency] - Frequência máxima. Limite absoluto de frequência de saída.', faixa: '0 a 599 Hz', padrao: '60 Hz', unidade: 'Hz' },
            { codigo: 'SdC1', descricao: '[Auto DC inj. level 1] - Nível de injeção automática de corrente DC para frenagem.', faixa: '0 a 1,4 x In', padrao: '0,7 x In', unidade: 'A' },
            { codigo: 'FCS', descricao: '[Restore config.] - Restauração de configuração. Retorna todos os parâmetros aos valores de fábrica.', faixa: '0 a 1', padrao: '0', unidade: '-' }
        ],
        'ATV340': [
            { codigo: 'ACC', descricao: '[Acceleration] - Tempo de aceleração.', faixa: '0,0 a 999,9 s', padrao: '3,0 s', unidade: 's' },
            { codigo: 'dEC', descricao: '[Deceleration] - Tempo de desaceleração.', faixa: '0,0 a 999,9 s', padrao: '3,0 s', unidade: 's' },
            { codigo: 'LSP', descricao: '[Low speed] - Velocidade baixa.', faixa: '0 a HSP', padrao: '0 Hz', unidade: 'Hz' },
            { codigo: 'HSP', descricao: '[High speed] - Velocidade alta.', faixa: 'LSP a tFr', padrao: '50 Hz', unidade: 'Hz' },
            { codigo: 'ItH', descricao: '[Mot. therm. current] - Corrente de proteção térmica do motor.', faixa: 'Conforme modelo', padrao: 'Conforme modelo', unidade: 'A' },
            { codigo: 'Ctt', descricao: '[Motor control type] - Tipo de controle do motor.', faixa: '[Std] / [V/f]', padrao: '[Std]', unidade: '-' },
            { codigo: 'FCS', descricao: '[Restore config.] - Restauração de configuração de fábrica.', faixa: '0 a 1', padrao: '0', unidade: '-' }
        ],
        'ATV630': [
            { codigo: 'ACC', descricao: '[Acceleration] - Tempo de aceleração.', faixa: '0,0 a 999,9 s', padrao: '3,0 s', unidade: 's' },
            { codigo: 'dEC', descricao: '[Deceleration] - Tempo de desaceleração.', faixa: '0,0 a 999,9 s', padrao: '3,0 s', unidade: 's' },
            { codigo: 'In', descricao: '[Rated motor current] - Corrente nominal do motor.', faixa: 'Conforme modelo', padrao: 'Conforme modelo', unidade: 'A' },
            { codigo: 'Ctt', descricao: '[Motor control type] - Tipo de controle do motor.', faixa: '[Std] / [V/f]', padrao: '[Std]', unidade: '-' },
            { codigo: 'HSP', descricao: '[High speed] - Velocidade alta.', faixa: 'LSP a tFr', padrao: '50 Hz', unidade: 'Hz' },
            { codigo: 'FCS', descricao: '[Restore config.] - Restauração de configuração de fábrica.', faixa: '0 a 1', padrao: '0', unidade: '-' }
        ]
    },

    // ========================================================================
    // ABB - ACS Series
    // ========================================================================
    abb: {
        'ACS580': [
            { codigo: '10.01', descricao: '[Ext1 start/stop source] - Fonte do comando de partida/parada externa 1.', faixa: 'Lista', padrao: 'DI1', unidade: '-' },
            { codigo: '10.02', descricao: '[Ext2 start/stop source] - Fonte do comando de partida/parada externa 2.', faixa: 'Lista', padrao: 'Não selecionado', unidade: '-' },
            { codigo: '20.01', descricao: '[Minimum frequency] - Limite mínimo de frequência de referência.', faixa: '-599,00 a 599,00 Hz', padrao: '0,00 Hz', unidade: 'Hz' },
            { codigo: '20.02', descricao: '[Maximum frequency] - Limite máximo de frequência de referência.', faixa: '-599,00 a 599,00 Hz', padrao: '50,00 Hz', unidade: 'Hz' },
            { codigo: '22.11', descricao: '[Ext1 speed ref1] - Primeira referência de velocidade externa 1.', faixa: 'Lista', padrao: 'AI1 scaled', unidade: '-' },
            { codigo: '22.12', descricao: '[Ext1 speed ref2] - Segunda referência de velocidade externa 1.', faixa: 'Lista', padrao: '0,000', unidade: '-' },
            { codigo: '23.11', descricao: '[Ramp set selection] - Seleção do conjunto de rampas (accel/decel 1 ou 2).', faixa: 'Lista', padrao: 'Acc/Dec time 1', unidade: '-' },
            { codigo: '23.12', descricao: '[Acceleration time 1] - Tempo de aceleração do conjunto 1.', faixa: '0,000 a 1800,000 s', padrao: '5,000 s', unidade: 's' },
            { codigo: '23.13', descricao: '[Deceleration time 1] - Tempo de desaceleração do conjunto 1.', faixa: '0,000 a 1800,000 s', padrao: '5,000 s', unidade: 's' },
            { codigo: '30.01', descricao: '[Min speed limit] - Limite mínimo de velocidade do motor.', faixa: '-30000,00 a 30000,00 rpm', padrao: '0,00 rpm', unidade: 'rpm' },
            { codigo: '30.02', descricao: '[Max speed limit] - Limite máximo de velocidade do motor.', faixa: '-30000,00 a 30000,00 rpm', padrao: 'Conforme modelo', unidade: 'rpm' },
            { codigo: '30.19', descricao: '[Par Mínimo 1] - Limite mínimo de torque 1.', faixa: '-1600,0 a 0,0 %', padrao: '-100,0 %', unidade: '%' },
            { codigo: '30.20', descricao: '[Par Máximo 1] - Limite máximo de torque 1.', faixa: '0,0 a 1600,0 %', padrao: '100,0 %', unidade: '%' },
            { codigo: '99.03', descricao: '[Tensão do motor] - Tensão nominal do motor da placa (V).', faixa: 'Conforme modelo', padrao: 'Conforme modelo', unidade: 'V' },
            { codigo: '99.04', descricao: '[Corrente do motor] - Corrente nominal do motor da placa (A).', faixa: 'Conforme modelo', padrao: 'Conforme modelo', unidade: 'A' },
            { codigo: '99.06', descricao: '[Potência do motor] - Potência nominal do motor da placa (kW).', faixa: 'Conforme modelo', padrao: 'Conforme modelo', unidade: 'kW' },
            { codigo: '99.07', descricao: '[Freq nominal motor] - Frequência nominal do motor da placa (Hz).', faixa: 'Conforme modelo', padrao: '50,00 Hz', unidade: 'Hz' },
            { codigo: '99.09', descricao: '[Veloc nominal motor] - RPM nominal do motor da placa.', faixa: 'Conforme modelo', padrao: 'Conforme modelo', unidade: 'RPM' },
            { codigo: '96.06', descricao: '[Parameter restore] - Restauração de parâmetros (reset fábrica).', faixa: '0 a 3', padrao: '0', unidade: '-' }
        ],
        'ACS880': [
            { codigo: '99.03', descricao: '[Tensão do motor] - Tensão nominal do motor da placa.', faixa: 'Conforme modelo', padrao: 'Conforme modelo', unidade: 'V' },
            { codigo: '99.04', descricao: '[Corrente do motor] - Corrente nominal do motor da placa.', faixa: 'Conforme modelo', padrao: 'Conforme modelo', unidade: 'A' },
            { codigo: '99.06', descricao: '[Potência do motor] - Potência nominal do motor da placa.', faixa: 'Conforme modelo', padrao: 'Conforme modelo', unidade: 'kW' },
            { codigo: '23.11', descricao: '[Referência de frequência] - Referência de velocidade/frequência.', faixa: 'Lista', padrao: '-', unidade: '-' },
            { codigo: '20.11', descricao: '[Limite mínimo de referência] - Valor mínimo de referência.', faixa: 'Conforme modelo', padrao: '0', unidade: '-' },
            { codigo: '20.12', descricao: '[Limite máximo de referência] - Valor máximo de referência.', faixa: 'Conforme modelo', padrao: 'Conforme modelo', unidade: '-' },
            { codigo: '96.06', descricao: '[Reset de parâmetros] - Restauração para padrão de fábrica.', faixa: '0 a 3', padrao: '0', unidade: '-' },
            { codigo: '04.11', descricao: '[Registro de falha - código] - Código da última falha registrada.', faixa: 'Somente leitura', padrao: '-', unidade: '-' },
            { codigo: '04.12', descricao: '[Registro de falha - valor] - Valor associado à última falha.', faixa: 'Somente leitura', padrao: '-', unidade: '-' }
        ],
        'ACS355': [
            { codigo: '99.04', descricao: '[Corrente nominal do motor] - Corrente de placa do motor.', faixa: 'Conforme modelo', padrao: 'Conforme modelo', unidade: 'A' },
            { codigo: '99.07', descricao: '[Frequência nominal] - Frequência de placa (50/60 Hz).', faixa: 'Conforme modelo', padrao: '50 Hz', unidade: 'Hz' },
            { codigo: '20.01', descricao: '[Referência mínima] - Limite mínimo de referência.', faixa: 'Conforme modelo', padrao: '0', unidade: '-' },
            { codigo: '20.02', descricao: '[Referência máxima] - Limite máximo de referência.', faixa: 'Conforme modelo', padrao: 'Conforme modelo', unidade: '-' },
            { codigo: '10.01', descricao: '[Seleção de modo de controle] - Modo de controle do motor.', faixa: 'Lista', padrao: '1', unidade: '-' }
        ]
    },

    // ========================================================================
    // DANFOSS - VLT / VACON
    // ========================================================================
    danfoss: {
        'FC301': [
            { codigo: '0-20', descricao: '[Linha do display] - Variável mostrada na linha principal do display LCP.', faixa: 'Lista', padrao: '0', unidade: '-' },
            { codigo: '0-21', descricao: '[Corrente máxima do inversor] - Corrente máxima nominal do equipamento.', faixa: 'Somente leitura', padrao: '-', unidade: 'A' },
            { codigo: '1-20', descricao: '[Tensão do motor] - Tensão nominal do motor da placa.', faixa: 'Conforme modelo', padrao: 'Conforme modelo', unidade: 'V' },
            { codigo: '1-22', descricao: '[Potência do motor] - Potência nominal do motor da placa (kW).', faixa: 'Conforme modelo', padrao: 'Conforme modelo', unidade: 'kW' },
            { codigo: '1-23', descricao: '[Frequência do motor] - Frequência nominal do motor da placa (Hz).', faixa: 'Conforme modelo', padrao: '50 Hz', unidade: 'Hz' },
            { codigo: '1-24', descricao: '[Corrente do motor] - Corrente nominal do motor da placa (A).', faixa: 'Conforme modelo', padrao: 'Conforme modelo', unidade: 'A' },
            { codigo: '1-25', descricao: '[RPM nominal do motor] - Velocidade nominal do motor da placa.', faixa: 'Conforme modelo', padrao: 'Conforme modelo', unidade: 'RPM' },
            { codigo: '3-02', descricao: '[Frequência mínima] - Frequência mínima de referência (Min Reference).', faixa: '0 a par. 3-03', padrao: '0 Hz', unidade: 'Hz' },
            { codigo: '3-03', descricao: '[Frequência máxima] - Frequência máxima de referência (Max Reference).', faixa: 'par. 3-02 a 1000 Hz', padrao: '50 Hz', unidade: 'Hz' },
            { codigo: '3-40', descricao: '[Ramp 1 Type] - Tipo de rampa 1 (Linear ou S-ramp).', faixa: '[Linear] / [S-ramp]', padrao: '[Linear]', unidade: '-' },
            { codigo: '3-41', descricao: '[Ramp 1 Ramp up Time] - Tempo de rampa de aceleração 1.', faixa: '0,00 a 3600,00 s', padrao: 'Conforme modelo', unidade: 's' },
            { codigo: '3-42', descricao: '[Ramp 1 Ramp down Time] - Tempo de rampa de desaceleração 1.', faixa: '0,00 a 3600,00 s', padrao: 'Conforme modelo', unidade: 's' },
            { codigo: '4-10', descricao: '[Velocidade do motor] - Velocidade de referência do motor.', faixa: 'Conforme modelo', padrao: '0 RPM', unidade: 'RPM' },
            { codigo: '15-00', descricao: '[Horas de funcionamento] - Total de horas ligado.', faixa: 'Somente leitura', padrao: '0 h', unidade: 'h' },
            { codigo: '15-03', descricao: '[Energizações] - Contador de energizações (power-ups).', faixa: 'Somente leitura', padrao: '0', unidade: '-' },
            { codigo: '14-22', descricao: '[Operation Mode] - Modo de operação (inclui reset fábrica).', faixa: 'Lista', padrao: '[0]', unidade: '-' }
        ],
        'FC302': [
            { codigo: '3-40', descricao: '[Ramp 1 Type] - Tipo de rampa 1.', faixa: '[Linear] / [S-ramp]', padrao: '[Linear]', unidade: '-' },
            { codigo: '3-41', descricao: '[Ramp 1 Ramp up Time] - Tempo de aceleração 1.', faixa: '0,00 a 3600,00 s', padrao: 'Conforme modelo', unidade: 's' },
            { codigo: '3-42', descricao: '[Ramp 1 Ramp down Time] - Tempo de desaceleração 1.', faixa: '0,00 a 3600,00 s', padrao: 'Conforme modelo', unidade: 's' },
            { codigo: '3-02', descricao: '[Frequência mínima] - Referência mínima.', faixa: '0 a par. 3-03', padrao: '0 Hz', unidade: 'Hz' },
            { codigo: '3-03', descricao: '[Frequência máxima] - Referência máxima.', faixa: 'par. 3-02 a 1000 Hz', padrao: '50 Hz', unidade: 'Hz' },
            { codigo: '15-03', descricao: '[Energizações] - Contador de energizações.', faixa: 'Somente leitura', padrao: '0', unidade: '-' },
            { codigo: '14-22', descricao: '[Modo de operação] - Inclui reset fábrica.', faixa: 'Lista', padrao: '[0]', unidade: '-' }
        ],
        'FC102': [
            { codigo: '3-40', descricao: '[Rampa aceleração] - Tipo/tempo de aceleração.', faixa: 'Lista / 0,00 a 3600,00 s', padrao: 'Conforme modelo', unidade: 's' },
            { codigo: '3-41', descricao: '[Rampa desaceleração] - Tipo/tempo de desaceleração.', faixa: 'Lista / 0,00 a 3600,00 s', padrao: 'Conforme modelo', unidade: 's' },
            { codigo: '3-02', descricao: '[Frequência mínima] - Referência mínima.', faixa: '0 a par. 3-03', padrao: '0 Hz', unidade: 'Hz' },
            { codigo: '3-03', descricao: '[Frequência máxima] - Referência máxima.', faixa: 'par. 3-02 a 1000 Hz', padrao: '50 Hz', unidade: 'Hz' },
            { codigo: '1-20', descricao: '[Linha do display] - Variável exibida no display.', faixa: 'Lista', padrao: '0', unidade: '-' },
            { codigo: '14-22', descricao: '[Reset fábrica] - Restauração de configuração.', faixa: 'Lista', padrao: '[0]', unidade: '-' }
        ]
    },

    // ========================================================================
    // MITSUBISHI ELECTRIC - FR Series
    // ========================================================================
    mitsubishi: {
        'FR-A800': [
            { codigo: 'Pr.0', descricao: '[Torque boost] - Aumento de torque. Tensão extra em baixa frequência para melhorar torque de partida no controle V/f.', faixa: '0 a 30 %', padrao: 'Conforme modelo', unidade: '%' },
            { codigo: 'Pr.1', descricao: '[Frequência máxima] - Frequência de saída máxima.', faixa: '0 a 590 Hz', padrao: '120 Hz', unidade: 'Hz' },
            { codigo: 'Pr.2', descricao: '[Frequência mínima] - Frequência de saída mínima.', faixa: '0 a 590 Hz', padrao: '0 Hz', unidade: 'Hz' },
            { codigo: 'Pr.3', descricao: '[Base frequency] - Frequência base. Frequência na qual a tensão nominal é atingida.', faixa: '0 a 590 Hz', padrao: '60 Hz', unidade: 'Hz' },
            { codigo: 'Pr.7', descricao: '[Tempo de aceleração] - Tempo para acelerar de 0 Hz à frequência base.', faixa: '0 a 3600 s', padrao: '5 s (até 7,5 kW) / 15 s (11 kW+)', unidade: 's' },
            { codigo: 'Pr.8', descricao: '[Tempo de desaceleração] - Tempo para desacelerar da frequência base a 0 Hz.', faixa: '0 a 3600 s', padrao: '5 s (até 7,5 kW) / 15 s (11 kW+)', unidade: 's' },
            { codigo: 'Pr.9', descricao: '[Proteção térmica eletrônica do motor] - Corrente para a proteção contra sobrecarga do motor (ETR).', faixa: '0 a 500 A', padrao: 'Corrente nominal do drive', unidade: 'A' },
            { codigo: 'Pr.14', descricao: '[Load pattern selection] - Seleção do tipo de carga (torque constante ou variável).', faixa: '0 a 5', padrao: '0', unidade: '-' },
            { codigo: 'Pr.570', descricao: '[Multi-rating setting] - Seleção da classe de capacidade de sobrecarga. Afeta valores padrão de Pr.0, 7, 8, 9.', faixa: '0 a 2', padrao: '0', unidade: '-' },
            { codigo: 'Pr.71', descricao: '[Motor type] - Tipo de motor (indução ou IM).', faixa: '0 a 7', padrao: '0', unidade: '-' },
            { codigo: 'Pr.79', descricao: '[Operation mode selection] - Seleção do modo de operação (PU, externo, rede, etc).', faixa: '0 a 4, 6, 7', padrao: '0', unidade: '-' },
            { codigo: 'Pr.160', descricao: '[User group] - Grupo de parâmetros do usuário (simplifica exibição).', faixa: '0, 1, 9999', padrao: '0', unidade: '-' },
            { codigo: 'Pr.80', descricao: '[Motor capacity] - Capacidade do motor para controle vetorial.', faixa: 'Conforme modelo', padrao: '9999', unidade: 'kW' },
            { codigo: 'Pr.81', descricao: '[Número de polos do motor] - Número de polos do motor para controle vetorial.', faixa: '2 a 128', padrao: '9999', unidade: 'polos' },
            { codigo: 'Pr.96', descricao: '[Auto tuning] - Executa a identificação automática dos parâmetros do motor.', faixa: '0 a 101', padrao: '0', unidade: '-' },
            { codigo: 'Pr.521', descricao: '[Output short circuit detection] - Detecção de curto-circuito na saída.', faixa: '0 a 1', padrao: '0', unidade: '-' },
            { codigo: 'Pr.ALLC', descricao: '[Reset de todos os parâmetros] - Limpa todos os parâmetros para valores de fábrica.', faixa: '0 a 1', padrao: '0', unidade: '-' }
        ],
        'FR-E800': [
            { codigo: 'Pr.0', descricao: '[Torque boost] - Aumento de torque em baixa frequência.', faixa: '0 a 30 %', padrao: 'Conforme modelo', unidade: '%' },
            { codigo: 'Pr.3', descricao: '[Base frequency] - Frequência base do motor.', faixa: '0 a 590 Hz', padrao: '60 Hz', unidade: 'Hz' },
            { codigo: 'Pr.7', descricao: '[Tempo de aceleração] - Tempo de rampa de aceleração.', faixa: '0 a 3600 s', padrao: '5 s', unidade: 's' },
            { codigo: 'Pr.8', descricao: '[Tempo de desaceleração] - Tempo de rampa de desaceleração.', faixa: '0 a 3600 s', padrao: '5 s', unidade: 's' },
            { codigo: 'Pr.9', descricao: '[Térmico eletrônico do motor] - Corrente de proteção contra sobrecarga.', faixa: '0 a 500 A', padrao: 'Conforme modelo', unidade: 'A' },
            { codigo: 'Pr.521', descricao: '[Detecção de curto-circuito de saída] - Habilita detecção separada de curto.', faixa: '0 a 1', padrao: '0', unidade: '-' },
            { codigo: 'Pr.ALLC', descricao: '[Reset fábrica] - Limpa todos os parâmetros.', faixa: '0 a 1', padrao: '0', unidade: '-' }
        ],
        'FR-D700': [
            { codigo: 'Pr.0', descricao: '[Torque boost] - Aumento de torque.', faixa: '0 a 30 %', padrao: 'Conforme modelo', unidade: '%' },
            { codigo: 'Pr.3', descricao: '[Base frequency] - Frequência base.', faixa: '0 a 590 Hz', padrao: '60 Hz', unidade: 'Hz' },
            { codigo: 'Pr.7', descricao: '[Tempo de aceleração] - Rampa de aceleração.', faixa: '0 a 3600 s', padrao: '5 s', unidade: 's' },
            { codigo: 'Pr.8', descricao: '[Tempo de desaceleração] - Rampa de desaceleração.', faixa: '0 a 3600 s', padrao: '5 s', unidade: 's' },
            { codigo: 'Pr.9', descricao: '[Proteção térmica] - Corrente de proteção do motor.', faixa: '0 a 500 A', padrao: 'Conforme modelo', unidade: 'A' },
            { codigo: 'Pr.ALLC', descricao: '[Reset fábrica] - Limpa todos os parâmetros.', faixa: '0 a 1', padrao: '0', unidade: '-' }
        ]
    },

    // ========================================================================
    // YASKAWA - V1000 / GA700 / A1000
    // ========================================================================
    yaskawa: {
        'V1000': [
            { codigo: 'b1-01', descricao: '[Referência de frequência] - Fonte da referência de frequência (teclado, terminal, rede).', faixa: '0 a 3', padrao: '0', unidade: '-' },
            { codigo: 'b1-02', descricao: '[Comando de partida/parada] - Fonte do comando Run/Stop.', faixa: '0 a 3', padrao: '0', unidade: '-' },
            { codigo: 'C1-01', descricao: '[Tempo de aceleração 1] - Tempo de rampa de aceleração principal.', faixa: '0,0 a 600,0 s', padrao: '10,0 s', unidade: 's' },
            { codigo: 'C1-02', descricao: '[Tempo de desaceleração 1] - Tempo de rampa de desaceleração principal.', faixa: '0,0 a 600,0 s', padrao: '10,0 s', unidade: 's' },
            { codigo: 'E1-01', descricao: '[Tensão de entrada] - Tensão de alimentação do inversor.', faixa: 'Conforme modelo', padrao: 'Conforme modelo', unidade: 'V' },
            { codigo: 'E1-03', descricao: '[Seleção de padrão V/f] - Tipo de curva V/f.', faixa: '0 a F', padrao: '0', unidade: '-' },
            { codigo: 'E1-04', descricao: '[Frequência máxima] - Frequência máxima de saída.', faixa: '40,0 a 400,0 Hz', padrao: '60,0 Hz', unidade: 'Hz' },
            { codigo: 'E1-05', descricao: '[Tensão máxima] - Tensão máxima de saída.', faixa: '1,0 a 510,0 V', padrao: 'Conforme modelo', unidade: 'V' },
            { codigo: 'E1-06', descricao: '[Frequência base] - Frequência na qual a tensão máxima é atingida.', faixa: '0,0 a E1-04', padrao: '60,0 Hz', unidade: 'Hz' },
            { codigo: 'E1-09', descricao: '[Frequência mínima] - Frequência mínima de saída.', faixa: '0,0 a 599,0 Hz', padrao: '0,0 Hz', unidade: 'Hz' },
            { codigo: 'L2-01', descricao: '[Detecção de subtensão] - Habilita/desabilita detecção de subtensão CC.', faixa: '0 a 1', padrao: '0', unidade: '-' },
            { codigo: 'L2-05', descricao: '[Nível de detecção de subtensão CC] - Limite de tensão para detecção de Uv1.', faixa: '150 a 420 V', padrao: 'Conforme modelo', unidade: 'V' },
            { codigo: 'L3-04', descricao: '[Prevenção de sobretensão na desaceleração] - Ativa supressão de sobretensão (ov) ao desacelerar.', faixa: '0 a 1', padrao: '1', unidade: '-' },
            { codigo: 'n001', descricao: '[Corrente nominal do motor] - Corrente de placa do motor.', faixa: 'Conforme modelo', padrao: 'Conforme modelo', unidade: 'A' },
            { codigo: 'A-01', descricao: '[Inicialização] - Reset de parâmetros para padrão de fábrica.', faixa: '0 a 1', padrao: '0', unidade: '-' }
        ],
        'GA700': [
            { codigo: 'C1-01', descricao: '[Tempo de aceleração 1] - Tempo de rampa de aceleração principal.', faixa: '0,0 a 600,0 s', padrao: '10,0 s', unidade: 's' },
            { codigo: 'C1-02', descricao: '[Tempo de desaceleração 1] - Tempo de rampa de desaceleração principal.', faixa: '0,0 a 600,0 s', padrao: '10,0 s', unidade: 's' },
            { codigo: 'E1-04', descricao: '[Frequência máxima] - Frequência máxima de saída.', faixa: '40,0 a 400,0 Hz', padrao: '60,0 Hz', unidade: 'Hz' },
            { codigo: 'L2-05', descricao: '[Nível de detecção de subtensão CC] - Limite para detecção de Uv1.', faixa: '150 a 420 V', padrao: 'Conforme modelo', unidade: 'V' },
            { codigo: 'L3-04', descricao: '[Prevenção de sobretensão na desaceleração] - Supressão de sobretensão (ov).', faixa: '0 a 1', padrao: '1', unidade: '-' },
            { codigo: 'b1-01', descricao: '[Referência de frequência] - Fonte da referência de frequência.', faixa: '0 a 3', padrao: '0', unidade: '-' },
            { codigo: 'b1-02', descricao: '[Comando Run/Stop] - Fonte do comando de partida/parada.', faixa: '0 a 3', padrao: '0', unidade: '-' },
            { codigo: 'A-01', descricao: '[Inicialização] - Reset de parâmetros para padrão de fábrica.', faixa: '0 a 1', padrao: '0', unidade: '-' }
        ],
        'A1000': [
            { codigo: 'C1-01', descricao: '[Tempo de aceleração 1] - Tempo de rampa de aceleração.', faixa: '0,0 a 600,0 s', padrao: '10,0 s', unidade: 's' },
            { codigo: 'C1-02', descricao: '[Tempo de desaceleração 1] - Tempo de rampa de desaceleração.', faixa: '0,0 a 600,0 s', padrao: '10,0 s', unidade: 's' },
            { codigo: 'E1-04', descricao: '[Frequência máxima] - Frequência máxima de saída.', faixa: '40,0 a 400,0 Hz', padrao: '60,0 Hz', unidade: 'Hz' },
            { codigo: 'L2-05', descricao: '[Nível de subtensão] - Limite de detecção de Uv1.', faixa: '150 a 420 V', padrao: 'Conforme modelo', unidade: 'V' },
            { codigo: 'L3-04', descricao: '[Prevenção de sobretensão na desaceleração] - Supressão de sobretensão.', faixa: '0 a 1', padrao: '1', unidade: '-' }
        ]
    },

    // ========================================================================
    // ALLEN-BRADLEY (ROCKWELL) - PowerFlex
    // ========================================================================
    allenbradley: {
        'PowerFlex 525': [
            { codigo: 'b001', descricao: '[Output Freq] - Frequência de saída atual do inversor (somente leitura).', faixa: 'Somente leitura', padrao: '-', unidade: 'Hz' },
            { codigo: 'b002', descricao: '[Commanded Freq] - Frequência de referência comandada (somente leitura).', faixa: 'Somente leitura', padrao: '-', unidade: 'Hz' },
            { codigo: 'b003', descricao: '[Output Current] - Corrente de saída atual (somente leitura).', faixa: 'Somente leitura', padrao: '-', unidade: 'A' },
            { codigo: 'b004', descricao: '[Output Voltage] - Tensão de saída atual (somente leitura).', faixa: 'Somente leitura', padrao: '-', unidade: 'V' },
            { codigo: 'b005', descricao: '[DC Bus Voltage] - Tensão do barramento CC (somente leitura).', faixa: 'Somente leitura', padrao: '-', unidade: 'V' },
            { codigo: 'b007', descricao: '[Fault 1 Code] - Código da última falha (somente leitura).', faixa: 'Somente leitura', padrao: '-', unidade: '-' },
            { codigo: 'P030', descricao: '[Language] - Idioma do display do teclado.', faixa: 'Lista', padrao: 'English', unidade: '-' },
            { codigo: 'P031', descricao: '[Motor NP Volts] - Tensão nominal do motor da placa (V).', faixa: 'Conforme modelo', padrao: 'Conforme modelo', unidade: 'V' },
            { codigo: 'P032', descricao: '[Motor NP Hertz] - Frequência nominal do motor da placa (Hz).', faixa: 'Conforme modelo', padrao: '60 Hz', unidade: 'Hz' },
            { codigo: 'P033', descricao: '[Motor OL Current] - Corrente de proteção contra sobrecarga do motor (A).', faixa: 'Conforme modelo', padrao: 'Conforme modelo', unidade: 'A' },
            { codigo: 'P034', descricao: '[Motor NP FLA] - Corrente total de carga plena do motor (A).', faixa: 'Conforme modelo', padrao: 'Conforme modelo', unidade: 'A' },
            { codigo: 'P035', descricao: '[Motor NP Poles] - Número de polos do motor.', faixa: 'Conforme modelo', padrao: 'Conforme modelo', unidade: 'polos' },
            { codigo: 'P036', descricao: '[NP RPM] - Velocidade nominal do motor da placa (RPM).', faixa: 'Conforme modelo', padrao: 'Conforme modelo', unidade: 'RPM' },
            { codigo: 'P037', descricao: '[Motor NP Power] - Potência nominal do motor da placa.', faixa: 'Conforme modelo', padrao: 'Conforme modelo', unidade: 'kW/HP' },
            { codigo: 'P038', descricao: '[Voltage Class] - Classe de tensão do inversor.', faixa: 'Lista', padrao: 'Conforme modelo', unidade: '-' },
            { codigo: 'P039', descricao: '[Torque Perf Mode] - Modo de desempenho de torque (V/f ou vetorial).', faixa: 'Lista', padrao: '0', unidade: '-' },
            { codigo: 'P040', descricao: '[Autotune] - Executa autotuning do motor.', faixa: '0 a 2', padrao: '0', unidade: '-' },
            { codigo: 'P041', descricao: '[Accel Time 1] - Tempo de aceleração 1.', faixa: '0,00 a 600,00 s', padrao: '10,00 s', unidade: 's' },
            { codigo: 'P042', descricao: '[Decel Time 1] - Tempo de desaceleração 1.', faixa: '0,00 a 600,00 s', padrao: '10,00 s', unidade: 's' },
            { codigo: 'P043', descricao: '[Minimum Freq] - Frequência mínima de operação.', faixa: '0,00 a P044', padrao: '0,00 Hz', unidade: 'Hz' },
            { codigo: 'P044', descricao: '[Maximum Freq] - Frequência máxima de operação.', faixa: 'P043 a 500,00 Hz', padrao: '60,00 Hz', unidade: 'Hz' },
            { codigo: 'P045', descricao: '[Stop Mode] - Modo de parada (rampa ou coast).', faixa: '0 a 1', padrao: '0', unidade: '-' },
            { codigo: 'P046', descricao: '[Start Source 1] - Fonte do comando de partida 1.', faixa: 'Lista', padrao: '1', unidade: '-' },
            { codigo: 'P047', descricao: '[Start Source 2] - Fonte do comando de partida 2.', faixa: 'Lista', padrao: '2', unidade: '-' },
            { codigo: 'P048', descricao: '[Start Source 3] - Fonte do comando de partida 3.', faixa: 'Lista', padrao: '5', unidade: '-' },
            { codigo: 'P049', descricao: '[Speed Reference 1] - Fonte da referência de velocidade 1.', faixa: 'Lista', padrao: '1', unidade: '-' },
            { codigo: 'P050', descricao: '[Speed Reference 2] - Fonte da referência de velocidade 2.', faixa: 'Lista', padrao: '2', unidade: '-' },
            { codigo: 'P051', descricao: '[Speed Reference 3] - Fonte da referência de velocidade 3.', faixa: 'Lista', padrao: '5', unidade: '-' },
            { codigo: 'P053', descricao: '[Reset defaults] - Restauração de parâmetros para padrão de fábrica.', faixa: '0 a 3', padrao: '0', unidade: '-' },
            { codigo: 'A530', descricao: '[Boost Select] - Seleção de aumento de torque (Custom V/Hz, VT, etc). Redefine a curva V/f.', faixa: '0 a 2', padrao: '0', unidade: '-' },
            { codigo: 'A531', descricao: '[Start Boost] - Aumento de tensão na partida (% de P031).', faixa: '0,0 a 25,0 %', padrao: '2,5 %', unidade: '%' },
            { codigo: 'A532', descricao: '[Break Voltage] - Tensão de quebra na curva V/f customizada (% de P031).', faixa: '0,0 a 100,0 %', padrao: '25,0 %', unidade: '%' },
            { codigo: 'A533', descricao: '[Break Frequency] - Frequência de quebra na curva V/f customizada.', faixa: '0,0 a P044', padrao: 'Conforme modelo', unidade: 'Hz' },
            { codigo: 'A534', descricao: '[Maximum Voltage] - Tensão máxima de saída (% de P031).', faixa: '0,0 a 100,0 %', padrao: '100,0 %', unidade: '%' },
            { codigo: 'A576', descricao: '[Output Ph Loss Config] - Configuração de detecção de perda de fase de saída.', faixa: '0 a 1', padrao: '0', unidade: '-' }
        ],
        'PowerFlex 527': [
            { codigo: 'P030', descricao: '[Language] - Idioma do display.', faixa: 'Lista', padrao: 'English', unidade: '-' },
            { codigo: 'P031', descricao: '[Motor NP Volts] - Tensão nominal do motor.', faixa: 'Conforme modelo', padrao: 'Conforme modelo', unidade: 'V' },
            { codigo: 'P032', descricao: '[Motor NP Hertz] - Frequência nominal do motor.', faixa: 'Conforme modelo', padrao: '60 Hz', unidade: 'Hz' },
            { codigo: 'P033', descricao: '[Motor OL Current] - Corrente de proteção contra sobrecarga.', faixa: 'Conforme modelo', padrao: 'Conforme modelo', unidade: 'A' },
            { codigo: 'P034', descricao: '[Motor NP FLA] - Corrente total de carga plena.', faixa: 'Conforme modelo', padrao: 'Conforme modelo', unidade: 'A' },
            { codigo: 'P035', descricao: '[Motor NP Poles] - Número de polos.', faixa: 'Conforme modelo', padrao: 'Conforme modelo', unidade: 'polos' },
            { codigo: 'P036', descricao: '[NP RPM] - Velocidade nominal do motor.', faixa: 'Conforme modelo', padrao: 'Conforme modelo', unidade: 'RPM' },
            { codigo: 'P039', descricao: '[Torque Perf Mode] - Modo de desempenho de torque.', faixa: 'Lista', padrao: '0', unidade: '-' },
            { codigo: 'P040', descricao: '[Autotune] - Autotuning do motor.', faixa: '0 a 2', padrao: '0', unidade: '-' },
            { codigo: 'P041', descricao: '[Accel Time 1] - Tempo de aceleração 1.', faixa: '0,00 a 600,00 s', padrao: '10,00 s', unidade: 's' },
            { codigo: 'P042', descricao: '[Decel Time 1] - Tempo de desaceleração 1.', faixa: '0,00 a 600,00 s', padrao: '10,00 s', unidade: 's' },
            { codigo: 'P043', descricao: '[Minimum Freq] - Frequência mínima.', faixa: '0,00 a P044', padrao: '0,00 Hz', unidade: 'Hz' },
            { codigo: 'P044', descricao: '[Maximum Freq] - Frequência máxima.', faixa: 'P043 a 500,00 Hz', padrao: '60,00 Hz', unidade: 'Hz' },
            { codigo: 'P045', descricao: '[Stop Mode] - Modo de parada.', faixa: '0 a 1', padrao: '0', unidade: '-' },
            { codigo: 'P046', descricao: '[Start Source 1] - Fonte do comando de partida 1.', faixa: 'Lista', padrao: '1', unidade: '-' },
            { codigo: 'P047', descricao: '[Start Source 2] - Fonte do comando de partida 2.', faixa: 'Lista', padrao: '2', unidade: '-' },
            { codigo: 'P048', descricao: '[Start Source 3] - Fonte do comando de partida 3.', faixa: 'Lista', padrao: '5', unidade: '-' },
            { codigo: 'P049', descricao: '[Speed Reference 1] - Fonte da referência de velocidade 1.', faixa: 'Lista', padrao: '1', unidade: '-' },
            { codigo: 'P050', descricao: '[Speed Reference 2] - Fonte da referência de velocidade 2.', faixa: 'Lista', padrao: '2', unidade: '-' },
            { codigo: 'P051', descricao: '[Speed Reference 3] - Fonte da referência de velocidade 3.', faixa: 'Lista', padrao: '5', unidade: '-' },
            { codigo: 'P053', descricao: '[Reset defaults] - Restauração para padrão de fábrica.', faixa: '0 a 3', padrao: '0', unidade: '-' },
            { codigo: 'A530', descricao: '[Boost Select] - Seleção de aumento de torque.', faixa: '0 a 2', padrao: '0', unidade: '-' },
            { codigo: 'A576', descricao: '[Output Ph Loss Config] - Configuração de perda de fase de saída.', faixa: '0 a 1', padrao: '0', unidade: '-' },
            { codigo: 'b005', descricao: '[DC Bus Voltage] - Tensão do barramento CC (leitura).', faixa: 'Somente leitura', padrao: '-', unidade: 'V' },
            { codigo: 'b007', descricao: '[Fault code] - Código da última falha (leitura).', faixa: 'Somente leitura', padrao: '-', unidade: '-' }
        ],
        'PowerFlex 755': [
            { codigo: 'P031', descricao: '[Reset defaults] - Restauração para padrão de fábrica.', faixa: '0 a 3', padrao: '0', unidade: '-' },
            { codigo: 'A530', descricao: '[Boost select] - Seleção de aumento de torque.', faixa: '0 a 2', padrao: '0', unidade: '-' },
            { codigo: 'b005', descricao: '[DC Bus Voltage] - Tensão do barramento CC (leitura).', faixa: 'Somente leitura', padrao: '-', unidade: 'V' },
            { codigo: 'b007', descricao: '[Fault code] - Código da última falha (leitura).', faixa: 'Somente leitura', padrao: '-', unidade: '-' }
        ]
    },

    // ========================================================================
    // DELTA ELECTRONICS - VFD
    // ========================================================================
    delta: {
        'VFD-MS300': [
            { codigo: '00-02', descricao: '[Reset de fábrica] - Restaura todos os parâmetros para valores padrão.', faixa: '0 a 10', padrao: '0', unidade: '-' },
            { codigo: '00-05', descricao: '[Frequência máxima de saída] - Frequência máxima do inversor.', faixa: '0,00 a 599,00 Hz', padrao: '60,00 Hz', unidade: 'Hz' },
            { codigo: '00-11', descricao: '[Controle de frequência por entrada analógica] - Seleção da fonte de referência analógica.', faixa: 'Lista', padrao: '0', unidade: '-' },
            { codigo: '00-15', descricao: '[Frequência de portadora] - Frequência de chaveamento PWM dos IGBTs.', faixa: 'Conforme modelo', padrao: 'Conforme modelo', unidade: 'kHz' },
            { codigo: '00-19', descricao: '[Auto-tune] - Executa autotuning do motor.', faixa: '0 a 2', padrao: '0', unidade: '-' },
            { codigo: '00-20', descricao: '[Comando de operação] - Fonte do comando de partida/parada.', faixa: 'Lista', padrao: '0', unidade: '-' },
            { codigo: '00-21', descricao: '[Comando de frequência] - Fonte da referência de frequência.', faixa: 'Lista', padrao: '0', unidade: '-' },
            { codigo: '00-23', descricao: '[Tempo de aceleração] - Tempo de rampa de aceleração (uso rápido).', faixa: '0,00 a 600,00 s', padrao: '10,00 s', unidade: 's' },
            { codigo: '00-24', descricao: '[Tempo de desaceleração] - Tempo de rampa de desaceleração (uso rápido).', faixa: '0,00 a 600,00 s', padrao: '10,00 s', unidade: 's' },
            { codigo: '01-00', descricao: '[Frequência máx. de motor 1] - Frequência máxima do motor 1.', faixa: '0,00-599,0 Hz', padrao: '60,00', unidade: 'Hz' },
            { codigo: '01-10', descricao: '[Limite superior de frequência] - Limite máximo de referência.', faixa: '0,00-599,0 Hz', padrao: '599,0', unidade: 'Hz' },
            { codigo: '01-11', descricao: '[Limite inferior de frequência] - Limite mínimo de referência.', faixa: '0,00-599,0 Hz', padrao: '0,0', unidade: 'Hz' },
            { codigo: '01-12', descricao: '[Tempo de aceleração 1] - Tempo de rampa de aceleração do conjunto 1.', faixa: '0,00-600,00 seg.', padrao: '10,00', unidade: 's' },
            { codigo: '01-13', descricao: '[Tempo de desaceleração 1] - Tempo de rampa de desaceleração do conjunto 1.', faixa: '0,00-600,00 seg.', padrao: '10,00', unidade: 's' },
            { codigo: '05-01', descricao: '[Corrente à plena carga – motor 1] - Corrente nominal do motor 1 (A).', faixa: '10-120% da corrente nominal do drive', padrao: '#.##', unidade: 'A' },
            { codigo: '05-02', descricao: '[Potência nominal de indução – motor 1] - Potência nominal do motor 1 (kW).', faixa: '0-655,35 kW', padrao: '#.##', unidade: 'kW' },
            { codigo: '06-00', descricao: '[Nível de subtensão] - Nível de detecção de subtensão (Lv level).', faixa: 'Conforme modelo', padrao: 'Conforme modelo', unidade: 'V' },
            { codigo: '06-01', descricao: '[Prevenção de sobretensão] - Habilita supressão de sobretensão na desaceleração.', faixa: '0 a 1', padrao: '0', unidade: '-' },
            { codigo: '07-11', descricao: '[Restart after Fault Action] - Ação de reinício após falha.', faixa: '0 a 2', padrao: '0', unidade: '-' },
            { codigo: '13-00', descricao: '[Seleção da aplicação] - Seleção de macro de aplicação (ventilador, bomba, compressor, etc).', faixa: '00 a 89', padrao: '00', unidade: '-' }
        ],
        'VFD-E': [
            { codigo: '00.02', descricao: '[Reset de fábrica] - Restaura parâmetros padrão.', faixa: '0 a 10', padrao: '0', unidade: '-' },
            { codigo: '00.05', descricao: '[Frequência máxima] - Frequência máxima de saída.', faixa: '0,00 a 599,00 Hz', padrao: '60,00 Hz', unidade: 'Hz' },
            { codigo: '00.20', descricao: '[Comando de operação] - Fonte do comando de partida.', faixa: 'Lista', padrao: '0', unidade: '-' },
            { codigo: '00.21', descricao: '[Comando de frequência] - Fonte da referência de frequência.', faixa: 'Lista', padrao: '0', unidade: '-' },
            { codigo: '00.23', descricao: '[Tempo de aceleração] - Tempo de rampa de aceleração.', faixa: '0,00 a 600,00 s', padrao: '10,00 s', unidade: 's' },
            { codigo: '00.24', descricao: '[Tempo de desaceleração] - Tempo de rampa de desaceleração.', faixa: '0,00 a 600,00 s', padrao: '10,00 s', unidade: 's' },
            { codigo: '01.12', descricao: '[Aceleração] - Tempo de aceleração (VFD-EL).', faixa: '0,00 a 600,00 s', padrao: '10,00 s', unidade: 's' },
            { codigo: '01.13', descricao: '[Desaceleração] - Tempo de desaceleração (VFD-EL).', faixa: '0,00 a 600,00 s', padrao: '10,00 s', unidade: 's' },
            { codigo: '07.00', descricao: '[Corrente nominal do motor] - Corrente de placa do motor.', faixa: 'Conforme modelo', padrao: 'Conforme modelo', unidade: 'A' },
            { codigo: '07.02', descricao: '[Torque boost] - Aumento de torque.', faixa: '0 a 30 %', padrao: 'Conforme modelo', unidade: '%' }
        ],
        'VFD-C2000': [
            { codigo: '01-12', descricao: '[Aceleração 1] - Tempo de rampa de aceleração.', faixa: '0,00 a 600,00 s', padrao: '10,00 s', unidade: 's' },
            { codigo: '01-13', descricao: '[Desaceleração 1] - Tempo de rampa de desaceleração.', faixa: '0,00 a 600,00 s', padrao: '10,00 s', unidade: 's' },
            { codigo: '05-01', descricao: '[Corrente nominal motor] - Corrente de placa do motor.', faixa: 'Conforme modelo', padrao: 'Conforme modelo', unidade: 'A' },
            { codigo: '06-00', descricao: '[Nível de subtensão] - Limite de detecção de subtensão.', faixa: 'Conforme modelo', padrao: 'Conforme modelo', unidade: 'V' },
            { codigo: '06-01', descricao: '[Prevenção de sobretensão] - Supressão de sobretensão na desaceleração.', faixa: '0 a 1', padrao: '0', unidade: '-' }
        ]
    },

    // ========================================================================
    // OMRON - 3G3 Series
    // ========================================================================
    omron: {
        '3G3MX2': [
            { codigo: 'd001', descricao: '[Output frequency monitor] - Monitor de frequência de saída (somente leitura).', faixa: 'Somente leitura', padrao: '-', unidade: 'Hz' },
            { codigo: 'd002', descricao: '[Output current monitor] - Monitor de corrente de saída (somente leitura).', faixa: 'Somente leitura', padrao: '-', unidade: 'A' },
            { codigo: 'd003', descricao: '[Run direction monitor] - Monitor do sentido de rotação (F: forward / o: stop / r: reverse).', faixa: 'Somente leitura', padrao: '-', unidade: '-' },
            { codigo: 'F001', descricao: '[Output frequency setting/monitor] - Configuração de frequência de saída via teclado digital (quando A001 = 02).', faixa: 'Start Frequency(b082) a max. Frequency(A004)', padrao: '0,0 Hz', unidade: 'Hz' },
            { codigo: 'F002', descricao: '[1st Acceleration time] - Tempo de aceleração 1.', faixa: '0,00 a 3600,00 s', padrao: '10,0 s', unidade: 's' },
            { codigo: 'F003', descricao: '[1st Deceleration time] - Tempo de desaceleração 1.', faixa: '0,00 a 3600,00 s', padrao: '10,0 s', unidade: 's' },
            { codigo: 'F004', descricao: '[1st Operator run direction selection] - Sentido de rotação via teclado.', faixa: '00: forward / 01: reverse', padrao: '00', unidade: '-' },
            { codigo: 'A001', descricao: '[1st Frequency reference selection] - Fonte da referência de frequência 1 (00=Volume, 01=Terminal, 02=Digital Operator F001, 03=ModBus, etc).', faixa: '00 a 10', padrao: '02', unidade: '-' },
            { codigo: 'A002', descricao: '[1st Run command selection] - Fonte do comando de partida 1 (01=Terminal, 02=Operator, 03=ModBus, 04=Option).', faixa: '01 a 04', padrao: '01', unidade: '-' },
            { codigo: 'A003', descricao: '[1st Base frequency] - Frequência base do motor (placa).', faixa: '30,0 a max. Frequency(A004)', padrao: '50,0 Hz', unidade: 'Hz' },
            { codigo: 'A004', descricao: '[1st Maximum frequency] - Frequência máxima de operação.', faixa: 'Base Frequency(A003) a 400,0 Hz', padrao: '50,0 Hz', unidade: 'Hz' },
            { codigo: 'A005', descricao: '[1st Maximum frequency, 2nd motor] - Frequência máxima para segundo motor.', faixa: 'Base Frequency(A203) a 400,0 Hz', padrao: '50,0 Hz', unidade: 'Hz' },
            { codigo: 'A006', descricao: '[1st V/f selection] - Seleção do padrão V/f (constante, variável, livre).', faixa: 'Lista', padrao: '0', unidade: '-' },
            { codigo: 'A019', descricao: '[Multi-speed selection] - Seleção de frequência múltipla (binária ou bit).', faixa: '00 ou 01', padrao: '00', unidade: '-' },
            { codigo: 'A020', descricao: '[Multi-speed frequency 0] - Frequência fixa 0.', faixa: 'Start Frequency(b082) a max. Frequency(A004)', padrao: '0,00 Hz', unidade: 'Hz' },
            { codigo: 'b012', descricao: '[Starting Frequency] - Frequência de partida inicial.', faixa: '0,00 a 10,00 Hz', padrao: '0,5 Hz', unidade: 'Hz' },
            { codigo: 'b031', descricao: '[Software lock] - Bloqueio de software de parâmetros.', faixa: '0 a 1', padrao: '0', unidade: '-' },
            { codigo: 'b037', descricao: '[Parameter display] - Exibição de parâmetros (00 = acesso total a todos os parâmetros).', faixa: '00 a 01', padrao: '00', unidade: '-' },
            { codigo: 'b082', descricao: '[Start Frequency] - Frequência de partida.', faixa: '0,00 a 10,00 Hz', padrao: '0,5 Hz', unidade: 'Hz' },
            { codigo: 'b083', descricao: '[Carrier Frequency] - Frequência de portadora PWM (ajuste para eliminar ruído audível).', faixa: 'Conforme modelo', padrao: 'Conforme modelo', unidade: 'kHz' },
            { codigo: 'b084', descricao: '[S-curve setting] - Configuração de curva S (suavização de rampa).', faixa: '0 a 1', padrao: '0', unidade: '-' },
            { codigo: 'b131', descricao: '[Electronic thermal level] - Nível de proteção térmica eletrônica.', faixa: '0 a 100 %', padrao: '100 %', unidade: '%' },
            { codigo: 'H001', descricao: '[Auto-tuning selection] - Seleção de autotuning do motor.', faixa: '00 a 02', padrao: '00', unidade: '-' },
            { codigo: 'H002', descricao: '[Auto-tuning data] - Dados do autotuning do motor.', faixa: 'Lista', padrao: '0', unidade: '-' },
            { codigo: 'H003', descricao: '[Motor protection selection] - Seleção de proteção do motor.', faixa: '0 a 2', padrao: '0', unidade: '-' },
            { codigo: 'H004', descricao: '[Motor pole number selection] - Número de polos do motor.', faixa: '2 a 12', padrao: '4', unidade: 'polos' },
            { codigo: 'C072', descricao: '[Modbus station address] - Endereço da estação Modbus (1-247, requer ciclo de energia após mudança).', faixa: '1 a 247', padrao: '1', unidade: '-' }
        ],
        '3G3RX': [
            { codigo: 'F001', descricao: '[Output frequency setting] - Configuração de frequência de saída.', faixa: 'Start Frequency a max. Frequency', padrao: '0,00 Hz', unidade: 'Hz' },
            { codigo: 'F002', descricao: '[1st Acceleration time] - Tempo de aceleração 1.', faixa: '0,00 a 3600,00 s', padrao: '10,0 s', unidade: 's' },
            { codigo: 'F003', descricao: '[1st Deceleration time] - Tempo de desaceleração 1.', faixa: '0,00 a 3600,00 s', padrao: '10,0 s', unidade: 's' },
            { codigo: 'A001', descricao: '[Frequency Reference Selection] - Fonte de referência de frequência.', faixa: '00 a 10', padrao: '02', unidade: '-' },
            { codigo: 'A002', descricao: '[Run Command Selection] - Fonte do comando de partida.', faixa: '01 a 04', padrao: '01', unidade: '-' },
            { codigo: 'B037', descricao: '[Parameter display] - Acesso total a parâmetros.', faixa: '00 a 01', padrao: '00', unidade: '-' },
            { codigo: 'b037', descricao: '[Parameter display] - Acesso total a parâmetros.', faixa: '00 a 01', padrao: '00', unidade: '-' },
            { codigo: 'A003', descricao: '[1st Base frequency] - Frequência base.', faixa: '30,0 a max. Frequency(A004)', padrao: '50,0 Hz', unidade: 'Hz' },
            { codigo: 'A004', descricao: '[1st Maximum frequency] - Frequência máxima.', faixa: 'Base Frequency a 400,0 Hz', padrao: '50,0 Hz', unidade: 'Hz' },
            { codigo: 'b083', descricao: '[Carrier Frequency] - Frequência de portadora PWM.', faixa: 'Conforme modelo', padrao: 'Conforme modelo', unidade: 'kHz' },
            { codigo: 'H004', descricao: '[Motor pole number selection] - Número de polos do motor.', faixa: '2 a 12', padrao: '4', unidade: 'polos' },
            { codigo: 'C072', descricao: '[Modbus station address] - Endereço da estação Modbus.', faixa: '1 a 247', padrao: '1', unidade: '-' }
        ]
    }
};

// ============================================================================
// CÓDIGOS DE ERRO - COM DESCRIÇÃO, CAUSA E SOLUÇÃO COMPLETAS
// Estrutura: { marca: { modelo: { codigo: { descricao, causa, solucao } } } }
// ============================================================================

const CODIGOS_ERRO = {
    weg: {
        'CFW500': {
            'F001': {
                descricao: 'Sobrecorrente na aceleração',
                causa: 'Rampa de aceleração muito curta (P100), carga mecânica excessiva, curto-circuito no motor ou cabo, parâmetros do motor incorretos.',
                solucao: '1. Desenergize e faça Lockout/Tagout (NR-10).\n2. Aumente P100 (tempo de aceleração) gradualmente.\n3. Verifique isolamento do motor e cabos com megger (mínimo 1 MΩ).\n4. Confira dados de placa do motor nos parâmetros.\n5. Reduza carga mecânica se travada.\n6. Se persistir com motor desconectado, IGBT danificado - assistência técnica.'
            },
            'F002': {
                descricao: 'Sobrecorrente na desaceleração',
                causa: 'Rampa de desaceleração inadequada (P101), carga de inércia alta.',
                solucao: '1. Aumente P101 (tempo de desaceleração).\n2. Verifique resistor de frenagem e circuito de chopper.\n3. Para cargas de alta inércia, instale unidade de frenagem regenerativa.\n4. Confira se há curto-circuito na saída.'
            },
            'F003': {
                descricao: 'Sobrecorrente em regime',
                causa: 'Motor bloqueado, sobrecarga mecânica, falha na saída do inversor.',
                solucao: '1. Verifique carga mecânica e se o eixo do motor gira livremente.\n2. Confira se o motor não está travado.\n3. Verifique cabos de saída (U/V/W) para curto-circuito.\n4. Teste inversor sem motor conectado.'
            },
            'F004': {
                descricao: 'Sobretensão no barramento CC',
                causa: 'Desaceleração muito rápida (energia regenerativa), tensão de rede alta, falta de resistor de frenagem.',
                solucao: '1. Aumente P101 (tempo de desaceleração).\n2. Instale resistor de frenagem e verifique o chopper.\n3. Verifique tensão da rede de alimentação.\n4. Ative prevenção de sobretensão se disponível.'
            },
            'F005': {
                descricao: 'Subtensão no barramento CC',
                causa: 'Queda de tensão na rede, falha na fonte/pré-carga, fase perdida.',
                solucao: '1. Verifique tensão de rede (L1/L2/L3).\n2. Confira fusíveis e contator de entrada.\n3. Verifique pré-carga do inversor.\n4. Aperte bornes de entrada.\n5. Registre tensão para detectar quedas intermitentes.'
            },
            'F006': {
                descricao: 'Desequilíbrio de tensão de entrada / Perda de fase',
                causa: 'Uma das fases de entrada está ausente ou há desequilíbrio > 5% na tensão de alimentação.',
                solucao: '1. Meça a tensão em cada fase de entrada (L1-L2, L2-L3, L3-L1).\n2. Verifique fusíveis e contator de entrada.\n3. Aperte bornes L1/L2/L3.\n4. Verifique se há fase perdida na rede upstream.\n5. Considere instalar reator de linha.'
            },
            'F0071': {
                descricao: 'Sobrecorrente na saída',
                causa: 'Carga excessiva, rampa de aceleração muito curta, parâmetros de proteção muito altos.',
                solucao: '1. Reduza a carga mecânica.\n2. Aumente rampa de aceleração (P100).\n3. Ajuste parâmetros de proteção de sobrecorrente.\n4. Verifique isolamento motor/cabo.'
            },
            'F0072': {
                descricao: 'Sobrecarga do motor',
                causa: 'Carga excessiva no eixo do motor, parâmetros de proteção térmica (P0156, P0157, P0158) muito baixos.',
                solucao: '1. Ajuste P0156 (corrente nominal do motor) conforme placa.\n2. Ajuste P0157 (fator de serviço) e P0158 (classe de proteção).\n3. Reduza carga mecânica.\n4. Verifique ventilação do motor.'
            },
            'F0074': {
                descricao: 'Falha à terra (Ground Fault)',
                causa: 'Curto-circuito para terra em uma ou mais fases de saída. Capacitância do cabo muito alta ou isolamento do motor danificado.',
                solucao: '1. DESENERGIZE e faça Lockout/Tagout.\n2. Desconecte motor e cabos de saída.\n3. Faça teste de isolação (megger) entre cada fase e terra.\n4. Se o inversor disparar com saída desconectada, estágio de potência danificado.\n5. Repare ou substitua cabos/motor com isolamento comprometido.'
            },
            'A0050/A050': {
                descricao: 'Sobretemperatura IGBT (IGBT High Temperature)',
                causa: 'Temperatura do dissipador acima do limite. Ventilador bloqueado, filtros sujos, temperatura ambiente alta.',
                solucao: '1. Limpe filtros de ar e entradas de ventilação.\n2. Verifique se ventilador do inversor gira livremente.\n3. Limpe dissipador com ar comprimido seco.\n4. Verifique temperatura ambiente do painel.\n5. Reduza carga ou frequência de chaveamento (portadora).'
            },
            'A0128/A128': {
                descricao: 'Timeout de comunicação serial',
                causa: 'O inversor não recebeu mensagem dentro do intervalo configurado em P0314.',
                solucao: '1. Verifique cabeamento de comunicação (RS485, etc).\n2. Confira endereçamento e configuração de rede.\n3. Aumente P0314 (timeout) se necessário.\n4. Verifique terminação e blindagem dos cabos.'
            },
            'A0163/A163': {
                descricao: 'Cabo AI1 quebrado',
                causa: 'Sinal de entrada analógica AI1 perdido ou fora da faixa (4-20mA ou 0-10V).',
                solucao: '1. Verifique cabeamento do sinal AI1.\n2. Confira contato na borne de entrada analógica.\n3. Verifique o transmissor/sensor de sinal.\n4. Confira configuração do tipo de sinal (V ou mA).'
            }
        },
        'CFW300': {
            'F001': {
                descricao: 'Sobrecorrente na aceleração',
                causa: 'Rampa de aceleração muito curta (P100), carga mecânica excessiva.',
                solucao: '1. Aumente P100.\n2. Verifique carga e motor.\n3. Verifique isolamento com megger.'
            },
            'F002': {
                descricao: 'Sobrecorrente na desaceleração',
                causa: 'Rampa de desaceleração inadequada (P101), carga de inércia alta.',
                solucao: '1. Aumente P101.\n2. Verifique resistor de frenagem.'
            },
            'F003': {
                descricao: 'Sobrecorrente em regime',
                causa: 'Motor bloqueado ou sobrecarga mecânica.',
                solucao: '1. Verifique carga mecânica.\n2. Verifique se o motor gira livremente.\n3. Verifique cabos de saída.'
            },
            'F004': {
                descricao: 'Sobretensão no barramento CC',
                causa: 'Desaceleração rápida, tensão de rede alta.',
                solucao: '1. Aumente desaceleração P101.\n2. Instale resistor de frenagem.\n3. Verifique tensão de rede.'
            },
            'F005': {
                descricao: 'Subtensão no barramento CC',
                causa: 'Queda de tensão na rede.',
                solucao: '1. Verifique rede elétrica.\n2. Verifique contator de entrada.\n3. Aperte bornes de entrada.'
            },
            'F006': {
                descricao: 'Desequilíbrio de tensão / Perda de fase entrada',
                causa: 'Falta de fase ou desequilíbrio na alimentação.',
                solucao: '1. Meça tensão em cada fase.\n2. Verifique fusíveis e contator.\n3. Aperte bornes L1/L2/L3.'
            },
            'F0074': {
                descricao: 'Falha à terra',
                causa: 'Curto-circuito para terra na saída.',
                solucao: '1. DESENERGIZE.\n2. Desconecte motor.\n3. Megger entre fases e terra.\n4. Se persistir com saída desconectada, inversor danificado.'
            }
        },
        'CFW11': {
            'F001': {
                descricao: 'Sobrecorrente na saída',
                causa: 'Carga excessiva ou curto-circuito na saída.',
                solucao: '1. Verifique motor e cabos.\n2. Aumente rampa de aceleração.\n3. Verifique isolamento com megger.'
            },
            'F002': {
                descricao: 'Sobrecorrente na desaceleração',
                causa: 'Desaceleração muito rápida.',
                solucao: '1. Aumente tempo de desaceleração.\n2. Verifique frenagem.'
            },
            'F003': {
                descricao: 'Sobrecorrente em regime',
                causa: 'Motor sobrecarregado em velocidade constante.',
                solucao: '1. Reduza carga mecânica.\n2. Verifique se o motor não está travado.'
            },
            'F004': {
                descricao: 'Sobretensão barramento CC',
                causa: 'Regeneração na desaceleração.',
                solucao: '1. Aumente desaceleração.\n2. Use resistor de frenagem.'
            },
            'F005': {
                descricao: 'Subtensão barramento CC',
                causa: 'Queda de rede elétrica.',
                solucao: '1. Verifique alimentação.\n2. Verifique contator.'
            },
            'F006': {
                descricao: 'Perda de fase entrada',
                causa: 'Falta de fase na rede de alimentação.',
                solucao: '1. Verifique fusíveis e contator.\n2. Meça tensão em cada fase.\n3. Aperte bornes de entrada.'
            },
            'F0074': {
                descricao: 'Falha à terra',
                causa: 'Curto para terra na saída.',
                solucao: '1. DESENERGIZE.\n2. Desconecte motor.\n3. Megger entre fases e terra.\n4. Verifique isolamento do motor.'
            }
        }
    },
    siemens: {
        'G120': {
            'F0001': {
                descricao: 'Overcurrent (Sobrecorrente)',
                causa: 'Curto-circuito na saída, falha à terra, dados do motor incorretos, rampa de aceleração muito curta (p1120), carga mecânica travada.',
                solucao: '1. Desenergize e faça Lockout/Tagout (NR-10).\n2. Verifique isolação motor/cabo com megger (mínimo 1 MΩ).\n3. Aumente p1120 (tempo de rampa de aceleração).\n4. Conferir dados de placa do motor.\n5. Ative flying restart se houver motor já girando.\n6. Teste inversor sem motor conectado - se ainda dispara, IGBT danificado.'
            },
            'F0002': {
                descricao: 'Overvoltage DC link (Sobretensão barramento CC)',
                causa: 'Desaceleração muito curta (p1121), carga regenerativa (alta inércia), tensão de rede alta.',
                solucao: '1. Aumente p1121 (tempo de rampa de desaceleração).\n2. Instale chopper/resistor de frenagem.\n3. Verifique tensão de rede.\n4. Para cargas de alta inércia, use unidade de frenagem regenerativa.'
            },
            'F0003': {
                descricao: 'Undervoltage (Subtensão)',
                causa: 'Queda de tensão na rede, fusível queimado, borne frouxo, falta de fase.',
                solucao: '1. Verifique rede elétrica, fusíveis, bornes de entrada, contator.\n2. Aperte conexões de entrada.\n3. Verifique tensão em cada fase.'
            },
            'F0004': {
                descricao: 'Inverter overtemperature (Superaquecimento)',
                causa: 'Temperatura ambiente alta, ventilador bloqueado, filtro sujo, sobrecarga.',
                solucao: '1. Limpe filtros e ventilador.\n2. Melhore ventilação do painel.\n3. Reduza carga ou frequência de chaveamento.\n4. Verifique temperatura ambiente.'
            },
            'F0005': {
                descricao: 'I2t Motor Overload (Sobrecarga I2t motor)',
                causa: 'O motor excedeu o limite de sobrecarga I2t (modelo térmico eletrônico).',
                solucao: '1. Reduza carga mecânica.\n2. Ajuste corrente nominal do motor nos parâmetros.\n3. Verifique se o motor está adequado para a aplicação.\n4. Aguarde resfriamento antes de resetar.'
            },
            'F0011': {
                descricao: 'Falta de fase na entrada (Line phase failure)',
                causa: 'Uma das fases de alimentação está ausente.',
                solucao: '1. Verifique fusíveis de entrada.\n2. Verifique contator de entrada.\n3. Aperte bornes L1/L2/L3.\n4. Meça tensão em cada fase.'
            },
            'F0012': {
                descricao: 'Falha de conexão dos módulos de potência (Power module connection fault)',
                causa: 'Falha na comunicação entre Control Unit e Power Module.',
                solucao: '1. Verifique conexão entre CU e PM.\n2. Verifique cabos de interface.\n3. Reinicie o equipamento.\n4. Se persistir, hardware danificado - assistência técnica.'
            },
            'F0017': {
                descricao: 'Erro de autotuning do motor (Motor identification fault)',
                causa: 'O autotuning não conseguiu identificar os parâmetros do motor.',
                solucao: '1. Verifique se o motor está conectado.\n2. Confira dados de placa do motor (p0304, p0305, p0307, p0311, p0312).\n3. Desconecte carga do motor se possível.\n4. Reexecute o autotuning (p1910).\n5. Se falhar, configure parâmetros manualmente.'
            },
            'F0021': {
                descricao: 'Falha de terra (Ground fault)',
                causa: 'Corrente de fuga para terra na saída do inversor.',
                solucao: '1. Desenergize e faça Lockout/Tagout.\n2. Desconecte motor.\n3. Megger entre fases e terra.\n4. Se o inversor disparar com saída desconectada, estágio de potência danificado.'
            },
            'F0022': {
                descricao: 'Falha de saída (Output fault)',
                causa: 'Falha na saída do inversor (ex.: desbalanceamento de corrente).',
                solucao: '1. Verifique cabos de saída e motor.\n2. Verifique se há motor conectado.\n3. Teste inversor sem motor.\n4. Se persistir, assistência técnica.'
            },
            'F0030': {
                descricao: 'Erro de alimentação (Power supply fault)',
                causa: 'Falha na fonte de alimentação interna do inversor.',
                solucao: '1. Verifique tensão de alimentação.\n2. Reinicie o equipamento.\n3. Se persistir, fonte interna danificada - assistência técnica.'
            },
            'F0031': {
                descricao: 'Erro de software/firmware (Software fault)',
                causa: 'Erro interno de software ou firmware corrompido.',
                solucao: '1. Reinicie o inversor (desligue e ligue).\n2. Verifique se há atualização de firmware disponível.\n3. Reinicie parâmetros para padrão de fábrica (p0970).\n4. Se persistir, substitua a Control Unit.'
            },
            'F0035': {
                descricao: 'Erro de configuração (Configuration fault)',
                causa: 'Configuração inválida ou parâmetros inconsistentes.',
                solucao: '1. Verifique configuração de parâmetros.\n2. Restaurar padrão de fábrica (p0970).\n3. Reconfigure os parâmetros necessários.\n4. Verifique modo de controle (p1300).'
            },
            'F0070': {
                descricao: 'Falha de placa de controle (Control board fault)',
                causa: 'Falha na placa de controle da Control Unit.',
                solucao: '1. Reinicie o equipamento.\n2. Verifique conexões internas.\n3. Se persistir, substitua a Control Unit - assistência técnica.'
            },
            'F0071': {
                descricao: 'Falha de comunicação interna (Internal communication fault)',
                causa: 'Falha de comunicação entre componentes internos do inversor.',
                solucao: '1. Verifique cabos de comunicação interna.\n2. Reinicie o equipamento.\n3. Se persistir, hardware danificado - assistência técnica.'
            },
            'A0501': {
                descricao: 'Current limit reached (Limite de corrente atingido)',
                causa: 'O inversor atingiu o limite de corrente (alerta, não desliga necessariamente).',
                solucao: '1. Ajuste rampas p1120/p1121.\n2. Verifique carga mecânica.\n3. Reduza torque boost se aplicável.'
            },
            'A0502': {
                descricao: 'Voltage limit reached (Limite de tensão atingido)',
                causa: 'O inversor atingiu o limite de tensão do barramento CC.',
                solucao: '1. Aumente rampa de desaceleração.\n2. Verifique tensão de rede.\n3. Verifique resistor de frenagem.'
            },
            'A0503': {
                descricao: 'Current limit (Limite de corrente)',
                causa: 'Limite de corrente do inversor atingido.',
                solucao: '1. Reduza carga.\n2. Aumente rampa de aceleração.\n3. Verifique dados do motor.'
            },
            'A0504': {
                descricao: 'Inverter overload (Sobrecarga do inversor)',
                causa: 'O inversor está sobrecarregado.',
                solucao: '1. Reduza carga.\n2. Verifique dimensionamento do inversor.\n3. Aumente rampas.\n4. Verifique ventilação.'
            },
            'A0701': {
                descricao: 'Communication Fault (Falha de comunicação)',
                causa: 'Erro na comunicação serial/campo.',
                solucao: '1. Verifique cabeamento RS485/Profinet.\n2. Conferir endereçamento e terminação.\n3. Verifique ruído eletromagnético.\n4. Mantenha cabos de comunicação separados de potência.'
            },
            'A0702': {
                descricao: 'Timeout de comunicação',
                causa: 'Timeout na comunicação com o controlador/master.',
                solucao: '1. Verifique cabeamento de rede.\n2. Aumente timeout de comunicação.\n3. Verifique o master/CLP.\n4. Confirme endereço do nó.'
            },
            'A0901': {
                descricao: 'Parâmetro fora de faixa (Parameter out of range)',
                causa: 'Um parâmetro está fora da faixa permitida.',
                solucao: '1. Verifique todos os parâmetros alterados.\n2. Restaure padrão de fábrica se necessário.\n3. Reconfigure dentro da faixa válida.'
            },
            'r0947': {
                descricao: 'Código da última falha (read-only)',
                causa: 'Mostra o código da última falha registrada.',
                solucao: 'Consulte o significado do código exibido para diagnóstico da falha anterior.'
            },
            'r0949': {
                descricao: 'Valor do erro da falha (read-only)',
                causa: 'Valor associado ao código de falha em r0947.',
                solucao: 'Use este valor para diagnóstico detalhado junto com r0947.'
            }
        },
        'V20': {
            'F0001': {
                descricao: 'Overcurrent',
                causa: 'Curto-circuito na saída ou dados do motor incorretos.',
                solucao: '1. Verifique motor e cabos.\n2. Aumente rampa de aceleração.\n3. Verifique isolamento com megger.'
            },
            'F0002': {
                descricao: 'Overvoltage',
                causa: 'Desaceleração rápida ou tensão de rede alta.',
                solucao: '1. Aumente desaceleração.\n2. Verifique rede.'
            },
            'F0003': {
                descricao: 'Undervoltage',
                causa: 'Queda de tensão na entrada.',
                solucao: '1. Verifique rede elétrica.\n2. Verifique contator.'
            },
            'F0004': {
                descricao: 'Overheating',
                causa: 'Superaquecimento do inversor.',
                solucao: '1. Limpe ventilador.\n2. Verifique temperatura ambiente.'
            },
            'F0005': {
                descricao: 'Motor overload',
                causa: 'Motor sobrecarregado.',
                solucao: '1. Reduza carga.\n2. Verifique dados do motor.'
            },
            'A0501': {
                descricao: 'Motor overload warning',
                causa: 'Corrente acima do limite.',
                solucao: '1. Reduza carga.\n2. Ajuste corrente nominal do motor.'
            },
            'A0701': {
                descricao: 'Communication Fault',
                causa: 'Erro na comunicação.',
                solucao: '1. Verifique cabeamento.\n2. Confira endereçamento.'
            }
        },
        'G120C': {
            'F0001': {
                descricao: 'Overcurrent',
                causa: 'Curto-circuito na saída ou aceleração muito curta.',
                solucao: '1. Verifique motor/cabo.\n2. Aumente rampa de aceleração.'
            },
            'F0002': {
                descricao: 'Overvoltage',
                causa: 'Desaceleração rápida.',
                solucao: '1. Aumente desaceleração.\n2. Resistor de frenagem.'
            },
            'F0003': {
                descricao: 'Undervoltage',
                causa: 'Queda de tensão entrada.',
                solucao: '1. Verifique rede e contator.'
            },
            'F0004': {
                descricao: 'Overheating',
                causa: 'Superaquecimento.',
                solucao: '1. Limpe ventilador.\n2. Verifique ventilação.'
            },
            'F0005': {
                descricao: 'Motor overload',
                causa: 'Motor sobrecarregado.',
                solucao: '1. Reduza carga.\n2. Verifique dados do motor.'
            }
        }
    },
    schneider: {
        'ATV320': {
            'OCF': {
                descricao: 'Overcurrent (Sobrecorrente)',
                causa: 'Rampa de aceleração curta, curto-circuito na saída, motor sobrecarregado.',
                solucao: '1. Aumente rampa ACC.\n2. Verifique motor e cabo com megger.\n3. Reduzir carga.\n4. Verifique isolamento motor/cabo.'
            },
            'OLF': {
                descricao: 'Motor Overload (Sobrecarga motor)',
                causa: 'Carga mecânica alta prolongada, corrente nominal do motor mal ajustada.',
                solucao: '1. Reduza carga.\n2. Ajuste parâmetro In (corrente nominal do motor).\n3. Verifique ventilação do motor.\n4. Verifique se há atrito excessivo na carga.'
            },
            'OHF': {
                descricao: 'Inverter Overheat (Superaquecimento)',
                causa: 'Temperatura ambiente alta, ventilação bloqueada.',
                solucao: '1. Limpe filtro e ventilador.\n2. Verifique temperatura do painel.\n3. Melhore ventilação do local.\n4. Reduza carga se necessário.'
            },
            'USF': {
                descricao: 'Undervoltage (Subtensão)',
                causa: 'Rede fraca, queda de tensão, contator caído.',
                solucao: '1. Verifique rede, contator, fusíveis e bornes de entrada.\n2. Meça tensão em cada fase.\n3. Aperte conexões de entrada.\n4. Verifique contator de entrada.'
            },
            'OSF': {
                descricao: 'Overvoltage (Sobretensão)',
                causa: 'Desaceleração rápida sem resistor de frenagem.',
                solucao: '1. Aumente desaceleração DEC.\n2. Instale resistor de frenagem.\n3. Verifique tensão de rede.\n4. Para cargas regenerativas, use unidade de frenagem.'
            },
            'SCF1': {
                descricao: 'Short Circuit Motor (Curto-circuito motor)',
                causa: 'Curto-circuito fase-fase na saída.',
                solucao: '1. DESENERGIZE.\n2. Desconecte motor.\n3. Faça teste de isolação (megger).\n4. Se persistir com saída desconectada, inversor danificado.'
            },
            'SCF3': {
                descricao: 'Short Circuit to Ground (Curto terra)',
                causa: 'Curto-circuito para terra na saída.',
                solucao: '1. DESENERGIZE.\n2. Desconecte motor.\n3. Megger entre fases e terra.\n4. Verifique isolamento do motor e cabos.'
            },
            'tnF': {
                descricao: 'Auto-tuning fault',
                causa: 'Motor não conectado ou dados de placa incorretos durante autotuning.',
                solucao: '1. Conecte motor.\n2. Conferir dados de placa.\n3. Refazer autotuning.\n4. Verifique conexões do motor.'
            },
            'PHF': {
                descricao: 'Phase loss (Perda de fase entrada)',
                causa: 'Falta de fase na alimentação do inversor.',
                solucao: '1. Verifique fusíveis, contator, bornes de L1/L2/L3 e rede elétrica.\n2. Meça tensão em cada fase.\n3. Aperte bornes de entrada.'
            },
            'CrF': {
                descricao: 'Charge / Precharge fault',
                causa: 'Problema no relé ou resistor de pré-carga do barramento CC.',
                solucao: '1. Verifique circuito de pré-carga.\n2. Verifique relé de carga.\n3. Se persistir, assistência técnica autorizada.'
            },
            'LFF1': {
                descricao: 'Loss of 4-20mA AI1 (Perda de sinal analógico AI1)',
                causa: 'Sinal 4-20mA perdido na entrada analógica AI1.',
                solucao: '1. Verifique transmissor de sinal.\n2. Verifique cabeamento 4-20mA.\n3. Verifique terminações.\n4. Confira configuração da entrada analógica.'
            },
            'LFF3': {
                descricao: 'Loss of 4-20mA AI3 (Perda de sinal analógico AI3)',
                causa: 'Sinal 4-20mA perdido na entrada analógica AI3.',
                solucao: '1. Verifique transmissor de sinal.\n2. Verifique cabeamento 4-20mA.\n3. Verifique terminações.\n4. Confira configuração da entrada analógica.'
            },
            'CFF': {
                descricao: 'Configuration fault (Falha de configuração)',
                causa: 'Arquivo de parâmetros corrompido ou incompatível.',
                solucao: '1. Resetar para padrão de fábrica.\n2. Reconfigurar parâmetros.\n3. Verifique se o arquivo de configuração é compatível com esta versão de firmware.'
            },
            'SLF1': {
                descricao: 'Serial link fault (Falha de ligação serial)',
                causa: 'Erro na comunicação serial RS485/Modbus.',
                solucao: '1. Verifique cabeamento RS485.\n2. Verifique bitrate e paridade.\n3. Verifique terminação (120Ω).\n4. Mantenha cabos separados de potência.'
            },
            'InF': {
                descricao: 'Internal fault (Falha interna)',
                causa: 'Falha interna do hardware do inversor.',
                solucao: '1. Reinicie o equipamento.\n2. Se persistir, assistência técnica autorizada Schneider Electric.'
            }
        },
        'ATV340': {
            'OCF': {
                descricao: 'Sobrecorrente',
                causa: 'Rampa curta ou curto na saída.',
                solucao: '1. Aumente ACC.\n2. Verifique isolamento motor/cabo.\n3. Reduza carga.'
            },
            'OLF': {
                descricao: 'Sobrecarga motor',
                causa: 'Carga alta prolongada.',
                solucao: '1. Reduza carga.\n2. Ajuste In.'
            },
            'OHF': {
                descricao: 'Superaquecimento',
                causa: 'Ventilação inadequada.',
                solucao: '1. Limpe dissipador e ventilador.\n2. Verifique temperatura ambiente.'
            },
            'USF': {
                descricao: 'Subtensão',
                causa: 'Queda de tensão na entrada.',
                solucao: '1. Verifique rede elétrica.\n2. Verifique contator.'
            },
            'OSF': {
                descricao: 'Sobretensão',
                causa: 'Desaceleração rápida.',
                solucao: '1. Aumente desaceleração.\n2. Resistor de frenagem.'
            },
            'SCF1': {
                descricao: 'Curto-circuito motor',
                causa: 'Curto-circuito fase-fase na saída.',
                solucao: '1. DESENERGIZE.\n2. Desconecte motor.\n3. Megger entre fases.'
            },
            'SCF3': {
                descricao: 'Curto-circuito terra',
                causa: 'Curto-circuito para terra na saída.',
                solucao: '1. DESENERGIZE.\n2. Desconecte motor.\n3. Megger entre fase e terra.'
            },
            'tnF': {
                descricao: 'Falha de autotuning',
                causa: 'Motor não conectado ou dados incorretos.',
                solucao: '1. Conecte motor.\n2. Confira dados de placa.\n3. Refazer autotuning.'
            },
            'PHF': {
                descricao: 'Perda de fase entrada',
                causa: 'Falta de fase na alimentação.',
                solucao: '1. Verifique fusíveis e contator.\n2. Meça tensão em cada fase.'
            }
        },
        'ATV630': {
            'OCF': {
                descricao: 'Sobrecorrente',
                causa: 'Rampa curta ou curto na saída.',
                solucao: '1. Aumente ACC.\n2. Verifique isolamento motor/cabo.'
            },
            'OLF': {
                descricao: 'Sobrecarga motor',
                causa: 'Carga alta prolongada.',
                solucao: '1. Reduza carga.\n2. Ajuste In.'
            },
            'OHF': {
                descricao: 'Superaquecimento',
                causa: 'Ventilação inadequada.',
                solucao: '1. Limpe dissipador e ventilador.\n2. Verifique temperatura ambiente.'
            },
            'USF': {
                descricao: 'Subtensão',
                causa: 'Queda de tensão na entrada.',
                solucao: '1. Verifique rede elétrica.\n2. Verifique contator.'
            },
            'OSF': {
                descricao: 'Sobretensão',
                causa: 'Desaceleração rápida.',
                solucao: '1. Aumente desaceleração.\n2. Resistor de frenagem.'
            }
        }
    },
    abb: {
        'ACS580': {
            '2310': {
                descricao: 'Overcurrent (Sobrecorrente)',
                causa: 'Carga alta, tempo de aceleração curto, dados do motor no grupo 99 não conferem com a placa, capacitor de FP na saída.',
                solucao: '1. Verifique carga e tempos de aceleração.\n2. Conferir grupo 99 com placa do motor.\n3. Megger motor e cabo.\n4. Remover capacitores da saída do motor.\n5. Se persistir com motor desconectado, hardware danificado.'
            },
            '2330': {
                descricao: 'Earth leakage (Fuga à terra)',
                causa: 'Isolamento do motor/cabo degradado, umidade.',
                solucao: '1. Megger motor e cabo.\n2. Secar ou substituir componentes úmidos.\n3. Verifique isolamento entre fases e terra.'
            },
            '2340': {
                descricao: 'Short circuit (Curto-circuito)',
                causa: 'Curto no cabo do motor ou bobinas do motor.',
                solucao: '1. Desconecte motor.\n2. Teste inversor sozinho.\n3. Se persistir, hardware danificado - assistência técnica.\n4. Se não persistir, verifique motor e cabos.'
            },
            '3130': {
                descricao: 'Input phase loss (Falta de fase entrada)',
                causa: 'Fase ausente na alimentação.',
                solucao: '1. Verifique fusíveis, contator, bornes de entrada, rede elétrica.\n2. Meça tensão em cada fase.\n3. Aperte conexões de entrada.'
            },
            '3210': {
                descricao: 'DC overvoltage (Sobretensão CC)',
                causa: 'Desaceleração rápida, regeneração, sem resistor de frenagem.',
                solucao: '1. Aumente tempo de desaceleração.\n2. Instale resistor de frenagem.\n3. Verifique tensão de rede.'
            },
            '3220': {
                descricao: 'DC undervoltage (Subtensão CC)',
                causa: 'Queda de tensão na rede, contato ruim.',
                solucao: '1. Verifique rede e conexões de entrada.\n2. Aperte bornes de entrada.\n3. Verifique contator.'
            },
            '4210': {
                descricao: 'IGBT overtemperature (Superaquecimento IGBT)',
                causa: 'Ventilação inadequada, temperatura ambiente alta.',
                solucao: '1. Limpe dissipador/ventilador.\n2. Verifique fluxo de ar.\n3. Verifique temperatura ambiente do painel.\n4. Reduza carga ou frequência de chaveamento.'
            },
            '5091': {
                descricao: 'Safe torque off (STO ativo)',
                causa: 'Entradas STO abertas (segurança funcionando, não é falha do inversor).',
                solucao: '1. Fechar/ativar circuito STO.\n2. Verificar fiação de segurança.\n3. NÃO curto-circuitar terminais STO.'
            },
            '7380': {
                descricao: 'Encoder 1 failure',
                causa: 'Cabo do encoder desconectado ou danificado.',
                solucao: '1. Verifique fiação do encoder.\n2. Configure grupo 92.\n3. Substitua encoder se necessário.\n4. Verifique conexões do encoder.'
            },
            '5100': {
                descricao: 'Panel communication error (Falha de comunicação com o painel)',
                causa: 'Falha na comunicação entre o painel de controle e o inversor.',
                solucao: '1. Verifique cabo do painel.\n2. Reconecte o painel.\n3. Teste com outro painel se disponível.\n4. Se persistir, placa de controle danificada.'
            },
            '5101': {
                descricao: 'Panel incompatible (Painel incompatível)',
                causa: 'Painel de controle incompatível com o inversor.',
                solucao: '1. Use um painel compatível com este modelo.\n2. Verifique a versão do firmware.'
            },
            'A2A1': {
                descricao: 'Current calibration (Calibração de corrente)',
                causa: 'Calibração de corrente será executada no próximo start.',
                solucao: 'Informativo - aguarde a próxima partida para conclusão da calibração.'
            },
            'A2B1': {
                descricao: 'Overcurrent (Sobrecorrente - aviso)',
                causa: 'Corrente de saída passou do limite interno.',
                solucao: '1. Verifique carga e tempos de aceleração.\n2. Reduza carga.\n3. Verifique isolamento motor/cabo.'
            },
            'A2B3': {
                descricao: 'Earth leakage (Fuga à terra - aviso)',
                causa: 'Desbalanceamento de carga, geralmente falha à terra.',
                solucao: '1. Megger motor e cabo.\n2. Verifique conexões de terra.\n3. Se persistir, assistência técnica.'
            },
            'A2B4': {
                descricao: 'Short circuit (Curto-circuito - aviso)',
                causa: 'Curto no cabo do motor ou motor.',
                solucao: '1. Desconecte motor.\n2. Teste inversor sozinho.\n3. Verifique cabos e motor.'
            },
            'A5A0': {
                descricao: 'STO active (STO ativo - aviso)',
                causa: 'Entradas STO abertas (segurança funcionando).',
                solucao: '1. Feche/ative circuito STO.\n2. Verifique fiação de segurança.'
            }
        },
        'ACS880': {
            '2310': {
                descricao: 'Overcurrent',
                causa: 'Carga alta ou aceleração curta.',
                solucao: '1. Verifique carga.\n2. Aumente rampa.\n3. Conferir grupo 99.'
            },
            '2330': {
                descricao: 'Earth leakage (Fuga à terra)',
                causa: 'Isolamento degradado ou umidade.',
                solucao: '1. Megger motor e cabo.\n2. Secar componentes úmidos.'
            },
            '2340': {
                descricao: 'Short circuit (Curto-circuito)',
                causa: 'Curto no motor ou cabo.',
                solucao: '1. Desconecte motor.\n2. Teste inversor sozinho.\n3. Se persistir, hardware danificado.'
            },
            '3130': {
                descricao: 'Input phase loss (Falta de fase entrada)',
                causa: 'Fase ausente na alimentação.',
                solucao: '1. Verifique fusíveis, contator, bornes de entrada, rede elétrica.'
            },
            '3210': {
                descricao: 'DC overvoltage (Sobretensão CC)',
                causa: 'Desaceleração rápida, regeneração.',
                solucao: '1. Aumente desaceleração.\n2. Resistor de frenagem.'
            },
            '3220': {
                descricao: 'DC undervoltage (Subtensão CC)',
                causa: 'Queda de rede.',
                solucao: '1. Verifique entrada de alimentação.\n2. Verifique contator.'
            },
            '4210': {
                descricao: 'IGBT overtemperature (Superaquecimento IGBT)',
                causa: 'Ventilação inadequada, temperatura ambiente alta.',
                solucao: '1. Limpe dissipador/ventilador.\n2. Verifique fluxo de ar.'
            },
            '5091': {
                descricao: 'STO ativo',
                causa: 'Circuito de segurança aberto.',
                solucao: '1. Feche terminais STO.\n2. Verifique fiação de segurança.'
            },
            '7380': {
                descricao: 'Encoder 1 failure',
                causa: 'Cabo do encoder desconectado ou danificado.',
                solucao: '1. Verifique fiação do encoder.\n2. Configure grupo 92.\n3. Substitua encoder se necessário.'
            },
            'A2A1': {
                descricao: 'Current calibration (Calibração de corrente)',
                causa: 'Calibração de corrente será executada no próximo start.',
                solucao: 'Informativo - aguarde próxima partida.'
            },
            'A5A0': {
                descricao: 'STO active (STO ativo - aviso)',
                causa: 'Entradas STO abertas.',
                solucao: '1. Feche circuito STO.\n2. Verifique fiação de segurança.'
            },
            'A5E0': {
                descricao: 'Encoder 1 error (Erro do encoder 1)',
                causa: 'Falha na interface do encoder.',
                solucao: '1. Verifique fiação do encoder.\n2. Configure grupo 92.'
            }
        },
        'ACS355': {
            'F0001': {
                descricao: 'Overcurrent',
                causa: 'Curto na saída ou aceleração muito rápida.',
                solucao: '1. Verifique motor/cabo.\n2. Aumente rampa de aceleração.\n3. Verifique isolamento com megger.'
            },
            'F0002': {
                descricao: 'Overvoltage',
                causa: 'Desaceleração rápida.',
                solucao: '1. Aumente desaceleração.\n2. Resistor de frenagem.'
            },
            'F0003': {
                descricao: 'Undervoltage',
                causa: 'Queda de tensão entrada.',
                solucao: '1. Verifique rede e contator.\n2. Aperte bornes de entrada.'
            },
            'F0004': {
                descricao: 'Overheating',
                causa: 'Superaquecimento do inversor.',
                solucao: '1. Limpe ventilador/filtros.\n2. Verifique temperatura ambiente.'
            },
            'F0005': {
                descricao: 'Motor overload',
                causa: 'Motor sobrecarregado.',
                solucao: '1. Reduza carga.\n2. Verifique dados do motor.'
            },
            'F0011': {
                descricao: 'Phase loss (Perda de fase)',
                causa: 'Falta de fase na entrada ou saída.',
                solucao: '1. Verifique fusíveis e contator.\n2. Meça tensão em cada fase.'
            },
            'F0012': {
                descricao: 'Ground fault (Falha terra)',
                causa: 'Corrente de fuga para terra.',
                solucao: '1. DESENERGIZE.\n2. Desconecte motor.\n3. Megger entre fase e terra.'
            }
        }
    },
    danfoss: {
        'FC301': {
            'Alarm 4': {
                descricao: 'Mains phase loss (Falta de fase alimentação)',
                causa: 'Fusível queimado, contator com contato ruim, borne frouxo.',
                solucao: '1. Verifique fusíveis, contator, bornes L1/L2/L3 e tensão da rede.\n2. Meça tensão em cada fase.\n3. Aperte conexões de entrada.'
            },
            'Alarm 7': {
                descricao: 'Overvoltage (Sobretensão CC)',
                causa: 'Desaceleração rápida, regeneração, tensão de rede alta.',
                solucao: '1. Aumente desaceleração.\n2. Instale resistor de frenagem/chopper.\n3. Verifique tensão de rede.'
            },
            'Alarm 8': {
                descricao: 'DC under voltage (Subtensão CC)',
                causa: 'Queda de rede, contato ruim, fusível.',
                solucao: '1. Verifique rede elétrica, contator de entrada, fusíveis.\n2. Aperte bornes de entrada.\n3. Verifique contator.'
            },
            'Alarm 9': {
                descricao: 'Inverter overloaded (Sobrecarga inversor)',
                causa: 'Operou acima de 100% da corrente nominal por tempo prolongado.',
                solucao: '1. Reduza carga.\n2. Verifique dimensionamento do inversor.\n3. Aguarde resfriamento (reset só abaixo de 90%).\n4. Verifique se o inversor está corretamente dimensionado.'
            },
            'Alarm 10': {
                descricao: 'Motor ETR overtemperature (Sobretemperatura térmica eletrônica motor)',
                causa: 'Modelo térmico do motor (ETR) atingiu o limite.',
                solucao: '1. Reduza carga.\n2. Ajuste corrente nominal do motor nos parâmetros.\n3. Verifique ventilação do motor.'
            },
            'Alarm 11': {
                descricao: 'Motor thermistor overtemperature (Termistor motor)',
                causa: 'Termistor/PTC do motor disparou.',
                solucao: '1. Verifique temperatura do motor.\n2. Verifique fiação do termistor.\n3. Substitua termistor se necessário.'
            },
            'Alarm 12': {
                descricao: 'Torque limit (Limite de torque)',
                causa: 'Torque de saída atingiu o limite configurado.',
                solucao: '1. Ajuste parâmetro de limite de torque.\n2. Verifique carga mecânica.\n3. Reduza carga.'
            },
            'Alarm 13': {
                descricao: 'Over current (Sobrecorrente)',
                causa: 'Curto-circuito na saída, falha à terra, rampa de aceleração muito curta.',
                solucao: '1. Verifique motor/cabo com megger.\n2. Aumente rampa de aceleração.\n3. Reduza carga.\n4. Se persistir com saída desconectada, inversor danificado.'
            },
            'Alarm 14': {
                descricao: 'Earth fault (Falha terra)',
                causa: 'Corrente de fuga para terra.',
                solucao: '1. Megger motor e cabo.\n2. Verifique isolamento.\n3. Se persistir com saída desconectada, inversor danificado.'
            },
            'Alarm 16': {
                descricao: 'Short circuit (Curto-circuito)',
                causa: 'Curto no motor ou cabo, IGBT danificado.',
                solucao: '1. Desconecte motor.\n2. Teste inversor sozinho.\n3. Se persistir, hardware danificado - assistência técnica.'
            },
            'Alarm 38': {
                descricao: 'Internal fault (Falha interna)',
                causa: 'Falha interna do hardware do inversor.',
                solucao: '1. Geralmente requer assistência técnica / reparo de placa.\n2. Reinicie o equipamento.\n3. Se persistir, contate assistência técnica Danfoss.'
            },
            'Alarm 69': {
                descricao: 'Pwr. card temperature (Superaquecimento placa potência)',
                causa: 'Ventilador com problema, filtros sujos.',
                solucao: '1. Limpe ventilador e filtros.\n2. Verifique fluxo de ar.\n3. Verifique temperatura ambiente.'
            },
            'Warning 1': {
                descricao: 'Warning 10 (AVISO 10)',
                causa: 'Condição de aviso detectada.',
                solucao: '1. Verifique o display para mais detalhes.\n2. Consulte o manual para o código específico do aviso.'
            }
        },
        'FC302': {
            'Alarm 7': {
                descricao: 'Sobretensão CC',
                causa: 'Desaceleração rápida ou regeneração.',
                solucao: '1. Aumente desaceleração.\n2. Resistor de frenagem.'
            },
            'Alarm 8': {
                descricao: 'Subtensão CC',
                causa: 'Queda de tensão entrada.',
                solucao: '1. Verifique rede e contator.\n2. Verifique fusíveis.'
            },
            'Alarm 9': {
                descricao: 'Sobrecarga inversor',
                causa: 'Operou acima de 100% da corrente nominal.',
                solucao: '1. Reduza carga.\n2. Aguarde resfriamento.\n3. Verifique dimensionamento.'
            },
            'Alarm 13': {
                descricao: 'Sobrecorrente',
                causa: 'Curto na saída ou aceleração curta.',
                solucao: '1. Megger motor/cabo.\n2. Aumente rampa.\n3. Verifique isolamento.'
            },
            'Alarm 14': {
                descricao: 'Falha terra',
                causa: 'Corrente de fuga para terra.',
                solucao: '1. Megger motor e cabo.\n2. Verifique isolamento.'
            },
            'Alarm 16': {
                descricao: 'Curto-circuito',
                causa: 'Curto no motor ou cabo.',
                solucao: '1. Desconecte motor.\n2. Teste inversor sozinho.'
            }
        },
        'FC102': {
            'Alarm 7': {
                descricao: 'Sobretensão CC',
                causa: 'Desaceleração rápida.',
                solucao: '1. Aumente desaceleração.\n2. Resistor de frenagem.'
            },
            'Alarm 8': {
                descricao: 'Subtensão CC',
                causa: 'Queda de tensão.',
                solucao: '1. Verifique rede.\n2. Verifique contator.'
            },
            'Alarm 13': {
                descricao: 'Sobrecorrente',
                causa: 'Aceleração curta ou curto.',
                solucao: '1. Aumente rampa.\n2. Verifique motor/cabo.'
            }
        }
    },
    mitsubishi: {
        'FR-A800': {
            'E.OC1': {
                descricao: 'Overcurrent during acceleration (Sobrecorrência aceleração)',
                causa: 'Tempo de aceleração muito curto (Pr.7), torque boost muito alto (Pr.0), frequência base incorreta (Pr.3), carga mecânica alta, curto na saída.',
                solucao: '1. Aumentar Pr.7.\n2. Reduzir Pr.0.\n3. Configurar Pr.3.\n4. Verificar motor/cabo com megger.\n5. Desconectar motor e retestar.'
            },
            'E.OC2': {
                descricao: 'Overcurrent during constant speed (Sobrecorrência velocidade constante)',
                causa: 'Mudança súbita de carga, bloqueio mecânico, Pr.9 incorreto.',
                solucao: '1. Verificar carga mecânica.\n2. Revisar Pr.9 (térmico eletrônico).\n3. Verificar se o motor não está travado.'
            },
            'E.OC3': {
                descricao: 'Overcurrent during deceleration (Sobrecorrência desaceleração)',
                causa: 'Tempo de desaceleração muito curto (Pr.8), alta inércia.',
                solucao: '1. Aumentar Pr.8.\n2. Verificar sequência de parada/frenagem.\n3. Instalar resistor de frenagem se necessário.'
            },
            'E.OV1': {
                descricao: 'Regenerative overvoltage during acceleration',
                causa: 'Instabilidade de tensão de rede ou carga regenerativa.',
                solucao: '1. Verificar tensão de rede.\n2. Ajustar perfil de aceleração.\n3. Verificar fonte de alimentação.'
            },
            'E.OV2': {
                descricao: 'Regenerative overvoltage at constant speed',
                causa: 'Carga regenerativa em velocidade constante.',
                solucao: '1. Verificar características da carga.\n2. Instalar resistor de frenagem se necessário.\n3. Verificar tensão de rede.'
            },
            'E.OV3': {
                descricao: 'Regenerative overvoltage during deceleration',
                causa: 'Alta inércia, desaceleração muito rápida.',
                solucao: '1. Aumentar Pr.8.\n2. Dimensionar resistor de frenagem.\n3. Verificar tensão de rede.'
            },
            'E.UVT': {
                descricao: 'Undervoltage (Subtensão)',
                causa: 'Falta de fase (verificar jumper P-P1!), contato ruim, fusível.',
                solucao: '1. VERIFICAR JUMPER P-P1 (causa mais comum).\n2. Verificar contator, fusíveis, bornes, tensão de rede.\n3. Aperte conexões de entrada.'
            },
            'E.GF': {
                descricao: 'Ground fault (Falha terra)',
                causa: 'Corrente de fuga para terra na saída.',
                solucao: '1. Verificar isolamento motor e cabos com megger.\n2. Se persistir com saída desconectada, inversor danificado.'
            },
            'E.LF': {
                descricao: 'Output phase loss (Falta de fase saída)',
                causa: 'Fase de saída ausente.',
                solucao: '1. Verificar cabos U/V/W.\n2. Verificar bornes de saída.\n3. Verificar bobinas do motor.'
            },
            'E.THM': {
                descricao: 'Motor electronic thermal (Proteção térmica motor)',
                causa: 'Motor sobrecarregado conforme modelo térmico (Pr.9).',
                solucao: '1. Reduzir carga.\n2. Ajustar Pr.9.\n3. Verificar ventilação do motor.'
            },
            'E.FIN': {
                descricao: 'Fin overheating (Superaquecimento dissipador)',
                causa: 'Dissipador superaquecido.',
                solucao: '1. Limpar ventilador/filtros.\n2. Verificar temperatura ambiente.\n3. Reduzir carga.'
            },
            'E.OHT': {
                descricao: 'Motor overheating (Superaquecimento motor)',
                causa: 'Motor superaquecido.',
                solucao: '1. Reduzir carga.\n2. Verificar ventilação do motor.\n3. Verificar termistor do motor.'
            },
            'E.OPT': {
                descricao: 'Option fault (Falha de opção/unidade montada)',
                causa: 'Falha na unidade de opção montada.',
                solucao: '1. Verificar unidade de opção.\n2. Verificar conexões.\n3. Substituir unidade se necessário.'
            },
            'E.PE': {
                descricao: 'Parameter memory fault (Falha de memória de parâmetros)',
                causa: 'Dispositivo de armazenamento de parâmetros com defeito.',
                solucao: '1. Fazer backup dos parâmetros se possível.\n2. Reparar placa de controle.\n3. Reconfigurar parâmetros após reparo.'
            },
            'E.PE2': {
                descricao: 'Main circuit board memory fault',
                causa: 'Falha na memória da placa principal.',
                solucao: '1. Fazer backup dos parâmetros.\n2. Reparar ou substituir placa principal.'
            },
            'E.6': {
                descricao: 'CPU communication error (Erro de comunicação CPU)',
                causa: 'Falha de comunicação entre CPUs internas.',
                solucao: '1. Reparo de placa de controle ou acionamento.\n2. Assistência técnica Mitsubishi.'
            },
            'E.7': {
                descricao: 'CPU communication error',
                causa: 'Falha de comunicação entre CPUs internas.',
                solucao: '1. Reparo de placa de controle ou acionamento.\n2. Assistência técnica Mitsubishi.'
            },
            'Pr.ALLC': {
                descricao: 'Reset de todos os parâmetros',
                causa: 'Todos os parâmetros foram resetados para padrão de fábrica.',
                solucao: '1. Reconfigure os parâmetros necessários.\n2. Salve as configurações.'
            }
        },
        'FR-E800': {
            'E.OC1': {
                descricao: 'Sobrecorrência aceleração',
                causa: 'Pr.7 muito curto ou Pr.0 muito alto.',
                solucao: '1. Aumentar Pr.7.\n2. Reduzir Pr.0.'
            },
            'E.OC2': {
                descricao: 'Sobrecorrência velocidade constante',
                causa: 'Carga mecânica alta ou bloqueio.',
                solucao: '1. Verificar carga mecânica.\n2. Verificar se o motor está travado.'
            },
            'E.OC3': {
                descricao: 'Sobrecorrência desaceleração',
                causa: 'Desaceleração muito rápida ou alta inércia.',
                solucao: '1. Aumentar Pr.8.\n2. Verificar sequência de parada.'
            },
            'E.OV1': {
                descricao: 'Sobretensão aceleração',
                causa: 'Instabilidade de tensão de rede.',
                solucao: '1. Verificar tensão de rede.\n2. Verificar fonte de alimentação.'
            },
            'E.OV2': {
                descricao: 'Sobretensão velocidade constante',
                causa: 'Carga regenerativa.',
                solucao: '1. Verificar características da carga.\n2. Resistor de frenagem.'
            },
            'E.OV3': {
                descricao: 'Sobretensão desaceleração',
                causa: 'Pr.8 muito curto ou alta inércia.',
                solucao: '1. Aumentar Pr.8.\n2. Resistor de frenagem.'
            },
            'E.UVT': {
                descricao: 'Subtensão',
                causa: 'Jumper P-P1 ausente ou queda de rede.',
                solucao: '1. Verificar jumper P-P1.\n2. Verificar rede elétrica.\n3. Verificar contator.'
            },
            'E.GF': {
                descricao: 'Falha terra',
                causa: 'Corrente de fuga para terra.',
                solucao: '1. Verificar isolamento motor e cabos.\n2. Megger.'
            },
            'E.LF': {
                descricao: 'Falta de fase saída',
                causa: 'Fase de saída ausente.',
                solucao: '1. Verificar cabos U/V/W.\n2. Verificar bornes de saída.'
            },
            'E.THM': {
                descricao: 'Proteção térmica motor',
                causa: 'Motor sobrecarregado.',
                solucao: '1. Reduzir carga.\n2. Verificar Pr.9.'
            },
            'E.FIN': {
                descricao: 'Superaquecimento dissipador',
                causa: 'Dissipador superaquecido.',
                solucao: '1. Limpar ventilador/filtros.\n2. Verificar temperatura ambiente.'
            },
            'E.OPT': {
                descricao: 'Falha de opção',
                causa: 'Falha na unidade de opção.',
                solucao: '1. Verificar unidade de opção.\n2. Verificar conexões.'
            },
            'E.PE': {
                descricao: 'Falha de memória',
                causa: 'Falha na memória de parâmetros.',
                solucao: '1. Backup de parâmetros se possível.\n2. Reparar placa.'
            },
            'Pr.ALLC': {
                descricao: 'Reset fábrica',
                causa: 'Todos os parâmetros resetados.',
                solucao: '1. Reconfigurar parâmetros necessários.'
            }
        },
        'FR-D700': {
            'E.OC1': {
                descricao: 'Sobrecorrência aceleração',
                causa: 'Pr.7 muito curto ou Pr.0 muito alto.',
                solucao: '1. Aumentar Pr.7.\n2. Reduzir Pr.0.'
            },
            'E.OV3': {
                descricao: 'Sobretensão desaceleração',
                causa: 'Pr.8 muito curto.',
                solucao: '1. Aumentar Pr.8.\n2. Resistor de frenagem.'
            },
            'E.UVT': {
                descricao: 'Subtensão',
                causa: 'Jumper P-P1 ausente.',
                solucao: '1. Verificar jumper P-P1.\n2. Verificar rede elétrica.'
            },
            'E.GF': {
                descricao: 'Falha terra',
                causa: 'Corrente de fuga para terra.',
                solucao: '1. Verificar isolamento.\n2. Megger.'
            },
            'E.LF': {
                descricao: 'Falta de fase saída',
                causa: 'Fase de saída ausente.',
                solucao: '1. Verificar cabos.\n2. Verificar bornes.'
            }
        }
    },
    yaskawa: {
        'V1000': {
            'oC': {
                descricao: 'Overcurrent (Sobrecorrente)',
                causa: 'Curto-circuito na saída, danos nas bobinas do motor, carga mecânica excessiva, aceleração muito curta (C101).',
                solucao: '1. Verificar isolamento motor/cabo com megger.\n2. Aumentar C101.\n3. Reduzir carga.\n4. Se persistir com motor desconectado, IGBT danificado.'
            },
            'ov': {
                descricao: 'DC Bus Overvoltage (Sobretensão barramento CC)',
                causa: 'Energia regenerativa na desaceleração, desaceleração muito rápida (C102), falha no transistor de frenagem.',
                solucao: '1. Aumentar C102 (desaceleração).\n2. Ativar prevenção de sobretensão (L3-04).\n3. Instalar resistor de frenagem.'
            },
            'Uv1': {
                descricao: 'DC Bus Undervoltage (Subtensão barramento CC)',
                causa: 'Queda de tensão na rede, contato ruim no borne de entrada, fusível queimado, falta de fase.',
                solucao: '1. Medir tensão de entrada.\n2. Verificar contator e fusíveis.\n3. Apertar bornes.\n4. Logar tensão da rede para detectar quedas intermitentes.'
            },
            'OL1': {
                descricao: 'Motor Overload (Sobrecarga motor)',
                causa: 'Sobrecarga mecânica, parâmetro de corrente do motor incorreto.',
                solucao: '1. Reduzir carga.\n2. Conferir corrente nominal do motor nos parâmetros (grupo n).\n3. Verificar ventilação do motor.'
            },
            'OL2': {
                descricao: 'Inverter Overload (Sobrecarga inversor)',
                causa: 'Inversor sobrecarregado.',
                solucao: '1. Reduzir carga.\n2. Verificar dimensionamento do inversor.\n3. Aumentar rampas.'
            },
            'GF': {
                descricao: 'Ground Fault (Falha terra)',
                causa: 'Falha à terra no circuito de saída.',
                solucao: '1. Verificar isolamento motor e cabo de saída.\n2. Megger entre fase e terra.'
            },
            'PF': {
                descricao: 'Phase loss (Perda de fase)',
                causa: 'Falta de fase na entrada ou saída.',
                solucao: '1. Verificar fusíveis e contator.\n2. Verificar cabos do motor.\n3. Verificar bornes.'
            },
            'LF': {
                descricao: 'Output phase loss (Falta de fase saída)',
                causa: 'Falta de fase na saída do inversor.',
                solucao: '1. Verificar cabos do motor.\n2. Verificar bornes de saída.\n3. Verificar bobinas do motor.'
            },
            'oH': {
                descricao: 'Overheat (Superaquecimento)',
                causa: 'Inversor superaquecido.',
                solucao: '1. Limpar dissipador/ventilador.\n2. Verificar temperatura ambiente.\n3. Reduzir carga.'
            },
            'oH1': {
                descricao: 'Overheat 1 (Superaquecimento 1)',
                causa: 'Superaquecimento do inversor.',
                solucao: '1. Limpar ventilador.\n2. Verificar fluxo de ar.'
            },
            'oL3': {
                descricao: 'Overtorque (Torque excessivo)',
                causa: 'Torque excedeu o limite.',
                solucao: '1. Reduzir carga.\n2. Verificar parâmetros de torque.'
            },
            'oL4': {
                descricao: 'Overtorque (Torque excessivo)',
                causa: 'Torque excedeu o limite.',
                solucao: '1. Reduzir carga.\n2. Verificar parâmetros de torque.'
            },
            'oS': {
                descricao: 'Overspeed (Velocidade excessiva)',
                causa: 'Velocidade excedeu o limite.',
                solucao: '1. Reduzir referência de velocidade.\n2. Verificar parâmetros de frequência máxima.'
            },
            'dEv': {
                descricao: 'Speed deviation (Desvio de velocidade)',
                causa: 'Desvio de velocidade detectado.',
                solucao: '1. Verificar carga mecânica.\n2. Verificar parâmetros de controle.'
            },
            'PGF': {
                descricao: 'PG disconnection (Desconexão encoder)',
                causa: 'Encoder desconectado.',
                solucao: '1. Verificar fiação do encoder.\n2. Verificar conexões.'
            },
            'oPr': {
                descricao: 'External fault (Falha externa)',
                causa: 'Falha externa acionada por entrada digital.',
                solucao: '1. Verificar circuito externo.\n2. Verificar entrada digital que aciona a falha.'
            },
            'CE': {
                descricao: 'Communication error (Erro de comunicação)',
                causa: 'Erro na comunicação serial.',
                solucao: '1. Verificar cabeamento.\n2. Verificar configuração de rede.\n3. Verificar terminação.'
            },
            'oH3': {
                descricao: 'Motor overheat (Superaquecimento motor)',
                causa: 'Motor superaquecido.',
                solucao: '1. Reduzir carga.\n2. Verificar ventilação do motor.\n3. Verificar termistor.'
            },
            'oL5': {
                descricao: 'Mechanical weakening detection (Detecção de enfraquecimento mecânico)',
                causa: 'Detecção de enfraquecimento mecânico.',
                solucao: '1. Verificar carga mecânica.\n2. Verificar componentes mecânicos.'
            },
            'oL7': {
                descricao: 'High slip braking overload (Sobrecarga frenagem alto deslizamento)',
                causa: 'Sobrecarga na frenagem de alto deslizamento.',
                solucao: '1. Reduzir frequência de frenagem.\n2. Verificar parâmetros de frenagem.'
            },
            'oL8': {
                descricao: 'Mechanical overload (Sobrecarga mecânica)',
                causa: 'Sobrecarga mecânica detectada.',
                solucao: '1. Reduzir carga.\n2. Verificar componentes mecânicos.'
            },
            'oPr': {
                descricao: 'External fault (Falha externa)',
                causa: 'Falha externa.',
                solucao: '1. Verificar circuito externo.'
            },
            'E001': {
                descricao: 'Control circuit error (Erro circuito controle)',
                causa: 'Erro no circuito de controle.',
                solucao: '1. Reiniciar inversor.\n2. Se persistir, assistência técnica.'
            },
            'E002': {
                descricao: 'Control circuit error',
                causa: 'Erro no circuito de controle.',
                solucao: '1. Reiniciar inversor.\n2. Se persistir, assistência técnica.'
            },
            'E003': {
                descricao: 'Control circuit error',
                causa: 'Erro no circuito de controle.',
                solucao: '1. Reiniciar inversor.\n2. Se persistir, assistência técnica.'
            },
            'E004': {
                descricao: 'Control circuit error',
                causa: 'Erro no circuito de controle.',
                solucao: '1. Reiniciar inversor.\n2. Se persistir, assistência técnica.'
            },
            'E005': {
                descricao: 'Control circuit error',
                causa: 'Erro no circuito de controle.',
                solucao: '1. Reiniciar inversor.\n2. Se persistir, assistência técnica.'
            },
            'E006': {
                descricao: 'Control circuit error',
                causa: 'Erro no circuito de controle.',
                solucao: '1. Reiniciar inversor.\n2. Se persistir, assistência técnica.'
            },
            'E007': {
                descricao: 'Control circuit error',
                causa: 'Erro no circuito de controle.',
                solucao: '1. Reiniciar inversor.\n2. Se persistir, assistência técnica.'
            },
            'E008': {
                descricao: 'Control circuit error',
                causa: 'Erro no circuito de controle.',
                solucao: '1. Reiniciar inversor.\n2. Se persistir, assistência técnica.'
            },
            'E009': {
                descricao: 'Control circuit error',
                causa: 'Erro no circuito de controle.',
                solucao: '1. Reiniciar inversor.\n2. Se persistir, assistência técnica.'
            },
            'E010': {
                descricao: 'Control circuit error',
                causa: 'Erro no circuito de controle.',
                solucao: '1. Reiniciar inversor.\n2. Se persistir, assistência técnica.'
            },
            'SC': {
                descricao: 'Short Circuit (Curto-circuito)',
                causa: 'Curto-circuito ou problema nos transistores de potência.',
                solucao: '1. Desconectar motor.\n2. Testar inversor sozinho.\n3. Reparo de potência se persistir.'
            },
            'EF0': {
                descricao: 'External fault (Falha externa)',
                causa: 'Falha externa.',
                solucao: '1. Verificar circuito externo.'
            },
            'EF1': {
                descricao: 'External fault (Falha externa)',
                causa: 'Falha externa.',
                solucao: '1. Verificar circuito externo.'
            },
            'EF2': {
                descricao: 'External fault (Falha externa)',
                causa: 'Falha externa.',
                solucao: '1. Verificar circuito externo.'
            },
            'EF3': {
                descricao: 'External fault (Falha externa)',
                causa: 'Falha externa.',
                solucao: '1. Verificar circuito externo.'
            },
            'EF4': {
                descricao: 'External fault (Falha externa)',
                causa: 'Falha externa.',
                solucao: '1. Verificar circuito externo.'
            },
            'EF5': {
                descricao: 'External fault (Falha externa)',
                causa: 'Falha externa.',
                solucao: '1. Verificar circuito externo.'
            },
            'EF6': {
                descricao: 'External fault (Falha externa)',
                causa: 'Falha externa.',
                solucao: '1. Verificar circuito externo.'
            },
            'EF7': {
                descricao: 'External fault (Falha externa)',
                causa: 'Falha externa.',
                solucao: '1. Verificar circuito externo.'
            },
            'EF8': {
                descricao: 'External fault (Falha externa)',
                causa: 'Falha externa.',
                solucao: '1. Verificar circuito externo.'
            },
            'OL3': {
                descricao: 'Overtorque detection 1',
                causa: 'Detecção de torque excessivo 1.',
                solucao: '1. Reduzir carga.\n2. Verificar parâmetros.'
            },
            'OL4': {
                descricao: 'Overtorque detection 2',
                causa: 'Detecção de torque excessivo 2.',
                solucao: '1. Reduzir carga.\n2. Verificar parâmetros.'
            },
            'oS': {
                descricao: 'Overspeed',
                causa: 'Velocidade excessiva.',
                solucao: '1. Reduzir referência.\n2. Verificar parâmetros.'
            },
            'PGF': {
                descricao: 'PG disconnection',
                causa: 'Encoder desconectado.',
                solucao: '1. Verificar fiação encoder.\n2. Verificar conexões.'
            },
            'oPr': {
                descricao: 'External fault',
                causa: 'Falha externa.',
                solucao: '1. Verificar circuito externo.'
            },
            'CE': {
                descricao: 'Communication error',
                causa: 'Erro de comunicação.',
                solucao: '1. Verificar cabeamento.\n2. Verificar rede.'
            },
            'oH3': {
                descricao: 'Motor overheat',
                causa: 'Motor superaquecido.',
                solucao: '1. Reduzir carga.\n2. Verificar ventilação.'
            },
            'oL5': {
                descricao: 'Mechanical weakening detection',
                causa: 'Enfraquecimento mecânico.',
                solucao: '1. Verificar carga.\n2. Verificar componentes.'
            },
            'oL7': {
                descricao: 'High slip braking overload',
                causa: 'Sobrecarga frenagem alto deslizamento.',
                solucao: '1. Reduzir frenagem.\n2. Verificar parâmetros.'
            },
            'oL8': {
                descricao: 'Mechanical overload',
                causa: 'Sobrecarga mecânica.',
                solucao: '1. Reduzir carga.\n2. Verificar componentes.'
            }
        },
        'GA700': {
            'oC': {
                descricao: 'Sobrecorrente',
                causa: 'Curto na saída ou aceleração curta.',
                solucao: '1. Megger motor/cabo.\n2. Aumentar C101.\n3. Se persistir com motor desconectado, IGBT danificado.'
            },
            'ov': {
                descricao: 'Sobretensão CC',
                causa: 'Desaceleração rápida.',
                solucao: '1. Aumentar C102.\n2. Ativar L3-04.\n3. Resistor de frenagem.'
            },
            'Uv1': {
                descricao: 'Subtensão CC',
                causa: 'Queda de rede.',
                solucao: '1. Verificar tensão de entrada.\n2. Verificar contator.\n3. Verificar fusíveis.'
            },
            'OL1': {
                descricao: 'Sobrecarga motor',
                causa: 'Motor sobrecarregado.',
                solucao: '1. Reduzir carga.\n2. Verificar dados do motor.'
            },
            'OL2': {
                descricao: 'Sobrecarga inversor',
                causa: 'Inversor sobrecarregado.',
                solucao: '1. Reduzir carga.\n2. Verificar dimensionamento.'
            },
            'GF': {
                descricao: 'Falha terra',
                causa: 'Corrente de fuga para terra.',
                solucao: '1. Verificar isolamento.\n2. Megger.'
            },
            'PF': {
                descricao: 'Perda de fase',
                causa: 'Falta de fase entrada ou saída.',
                solucao: '1. Verificar fusíveis.\n2. Verificar contator.'
            },
            'oH': {
                descricao: 'Superaquecimento',
                causa: 'Inversor superaquecido.',
                solucao: '1. Limpar ventilador.\n2. Verificar temperatura.'
            },
            'oS': {
                descricao: 'Velocidade excessiva',
                causa: 'Velocidade acima do limite.',
                solucao: '1. Reduzir referência.\n2. Verificar parâmetros.'
            },
            'PGF': {
                descricao: 'Desconexão encoder',
                causa: 'Encoder desconectado.',
                solucao: '1. Verificar fiação encoder.'
            },
            'oPr': {
                descricao: 'Falha externa',
                causa: 'Falha externa.',
                solucao: '1. Verificar circuito externo.'
            },
            'CE': {
                descricao: 'Erro de comunicação',
                causa: 'Erro na comunicação serial.',
                solucao: '1. Verificar cabeamento.\n2. Verificar rede.'
            },
            'oH3': {
                descricao: 'Superaquecimento motor',
                causa: 'Motor superaquecido.',
                solucao: '1. Reduzir carga.\n2. Verificar ventilação.'
            },
            'SC': {
                descricao: 'Curto-circuito',
                causa: 'Curto-circuito nos transistores de potência.',
                solucao: '1. Desconectar motor.\n2. Testar inversor sozinho.'
            }
        },
        'A1000': {
            'oC': {
                descricao: 'Sobrecorrente',
                causa: 'Curto na saída ou aceleração curta.',
                solucao: '1. Megger motor/cabo.\n2. Aumentar C101.'
            },
            'ov': {
                descricao: 'Sobretensão CC',
                causa: 'Desaceleração rápida.',
                solucao: '1. Aumentar C102.\n2. Ativar L3-04.'
            },
            'Uv1': {
                descricao: 'Subtensão CC',
                causa: 'Queda de rede.',
                solucao: '1. Verificar tensão de entrada.\n2. Verificar contator.'
            },
            'OL1': {
                descricao: 'Sobrecarga motor',
                causa: 'Motor sobrecarregado.',
                solucao: '1. Reduzir carga.\n2. Verificar dados do motor.'
            },
            'GF': {
                descricao: 'Falha terra',
                causa: 'Corrente de fuga para terra.',
                solucao: '1. Verificar isolamento.\n2. Megger.'
            },
            'PF': {
                descricao: 'Perda de fase',
                causa: 'Falta de fase entrada ou saída.',
                solucao: '1. Verificar fusíveis.\n2. Verificar contator.'
            },
            'oH': {
                descricao: 'Superaquecimento',
                causa: 'Inversor superaquecido.',
                solucao: '1. Limpar ventilador.\n2. Verificar temperatura.'
            },
            'SC': {
                descricao: 'Curto-circuito',
                causa: 'Curto-circuito ou problema nos transistores de potência.',
                solucao: '1. Desconectar motor.\n2. Testar inversor sozinho.'
            }
        }
    },
    allenbradley: {
        'PowerFlex 525': {
            'F000': {
                descricao: 'No Fault (Sem falha)',
                causa: 'Nenhuma falha presente.',
                solucao: 'Equipamento operando normalmente.'
            },
            'F002': {
                descricao: 'Auxiliary Input (Entrada auxiliar)',
                causa: 'Entrada de trip externo ativada, circuito de segurança externo, relé/contator com falha.',
                solucao: '1. Verificar fiação da entrada digital externa.\n2. Verificar relé de segurança.\n3. Verificar programação de comunicações.'
            },
            'F003': {
                descricao: 'Power Loss (Perda de energia) - Type 2',
                causa: 'Tensão da rede caiu abaixo do limiar (Parameter 166), fase perdida, contator caiu.',
                solucao: '1. Verificar fases de entrada.\n2. Verificar fusíveis.\n3. Verificar terminais upstream.\n4. Verificar contator.'
            },
            'F004': {
                descricao: 'UnderVoltage (Subtensão) - Type 1',
                causa: 'Barramento CC abaixo do mínimo para a classe de tensão.',
                solucao: '1. Verificar tensão do barramento em b005 no momento da falha.\n2. Verificar rede elétrica.\n3. Verificar contator de entrada.'
            },
            'F005': {
                descricao: 'OverVoltage (Sobretensão) - Type 1',
                causa: 'Desaceleração rápida, regeneração, isolamento do motor com problema.',
                solucao: '1. Verificar tempo de desaceleração.\n2. Verificar regeneração.\n3. Verificar isolação do motor.'
            },
            'F006': {
                descricao: 'Motor Stalled (Motor estolado)',
                causa: 'Motor não consegue atingir a referência de velocidade.',
                solucao: '1. Verificar carga mecânica.\n2. Verificar bloqueio.\n3. Verificar parâmetros de controle.'
            },
            'F007': {
                descricao: 'Motor Overload (Sobrecarga motor)',
                causa: 'Proteção térmica do motor disparada.',
                solucao: '1. Reduzir carga.\n2. Ajustar corrente de proteção.'
            },
            'F008': {
                descricao: 'Heatsink OvrTmp (Superaquecimento dissipador)',
                causa: 'Dissipador superaquecido.',
                solucao: '1. Limpar ventilador/filtros.\n2. Verificar temperatura ambiente.'
            },
            'F009': {
                descricao: 'CC OvrTmp (Superaquecimento CC)',
                causa: 'Superaquecimento do circuito de barramento CC.',
                solucao: '1. Verificar ventilação.\n2. Verificar temperatura.'
            },
            'F012': {
                descricao: 'HW OverCurrent (Sobrecorrente hardware) - Type 2',
                causa: 'Curto-circuito nos cabos do motor (fase-fase ou fase-terra), isolamento do motor quebrado, travamento mecânico súbito, A530 muito alto, IGBT danificado.',
                solucao: '1. NÃO resetar repetidamente.\n2. Fazer teste de isolação (megger) antes de reiniciar.\n3. Verificar cabos, programação A530, frenagem DC.\n4. Se isolação boa e cabos limpos = IGBT/driver danificado.'
            },
            'F013': {
                descricao: 'Ground Fault (Falha terra)',
                causa: 'Corrente retornando pelo caminho da terra ao invés das fases do motor.',
                solucao: '1. Verificar isolação do motor e fiação.\n2. Corrigir condições aterradas.\n3. Megger entre fase e terra.'
            },
            'F015': {
                descricao: 'Load Loss (Perda de carga)',
                causa: 'Cabo desconectado ou motor sem carga.',
                solucao: '1. Verificar conexão do motor.\n2. Verificar carga mecânica.'
            },
            'F016': {
                descricao: 'Comm loss (Perda de comunicação)',
                causa: 'Perda de comunicação com o controlador.',
                solucao: '1. Verificar cabeamento de rede.\n2. Verificar configuração de comunicação.\n3. Verificar o master/CLP.'
            },
            'F017': {
                descricao: 'Param loss (Perda de parâmetros)',
                causa: 'Perda ou corrupção de parâmetros.',
                solucao: '1. Restaurar parâmetros de backup.\n2. Reconfigurar parâmetros.\n3. Verificar memória EEPROM.'
            },
            'F018': {
                descricao: 'Hardware fault (Falha hardware)',
                causa: 'Falha de hardware do inversor.',
                solucao: '1. Reinicie o equipamento.\n2. Se persistir, assistência técnica Allen-Bradley.'
            },
            'F019': {
                descricao: 'Power loss (Perda de energia)',
                causa: 'Perda de alimentação.',
                solucao: '1. Verificar alimentação.\n2. Verificar disjuntor.'
            },
            'F020': {
                descricao: 'Invalid param (Parâmetro inválido)',
                causa: 'Parâmetro configurado com valor inválido.',
                solucao: '1. Verificar parâmetros alterados.\n2. Corrigir valor inválido.\n3. Restaurar padrão se necessário.'
            },
            'F021': {
                descricao: 'Output Ph Loss (Perda de fase saída)',
                causa: 'Perda de fase na saída do inversor.',
                solucao: '1. Verificar cabos do motor.\n2. Verificar bornes de saída.\n3. Verificar A557/A576.'
            },
            'F022': {
                descricao: 'Ground fault (Falha terra)',
                causa: 'Corrente de fuga para terra.',
                solucao: '1. Verificar isolação do motor.\n2. Verificar fiação.\n3. Megger entre fase e terra.'
            },
            'F023': {
                descricao: 'Overcurrent (Sobrecorrente)',
                causa: 'Corrente excedeu limite.',
                solucao: '1. Verificar carga.\n2. Aumentar rampa.\n3. Verificar isolamento.'
            },
            'F024': {
                descricao: 'Overvoltage (Sobretensão)',
                causa: 'Tensão CC alta.',
                solucao: '1. Verificar desaceleração.\n2. Verificar regeneração.'
            },
            'F025': {
                descricao: 'Undervoltage (Subtensão)',
                causa: 'Tensão CC baixa.',
                solucao: '1. Verificar rede.\n2. Verificar contator.'
            },
            'F026': {
                descricao: 'Overheating (Superaquecimento)',
                causa: 'Inversor superaquecido.',
                solucao: '1. Limpar ventilador.\n2. Verificar temperatura.'
            },
            'F027': {
                descricao: 'Motor overload (Sobrecarga motor)',
                causa: 'Motor sobrecarregado.',
                solucao: '1. Reduzir carga.\n2. Verificar corrente nominal.'
            },
            'F028': {
                descricao: 'Inverter overload (Sobrecarga inversor)',
                causa: 'Inversor sobrecarregado.',
                solucao: '1. Reduzir carga.\n2. Verificar dimensionamento.'
            },
            'F029': {
                descricao: 'External fault (Falha externa)',
                causa: 'Falha externa.',
                solucao: '1. Verificar circuito externo.'
            },
            'F030': {
                descricao: 'Comm fault (Falha comunicação)',
                causa: 'Falha de comunicação.',
                solucao: '1. Verificar cabeamento.\n2. Verificar rede.'
            },
            'F031': {
                descricao: 'Parameter error (Erro parâmetro)',
                causa: 'Erro em parâmetros.',
                solucao: '1. Verificar parâmetros.\n2. Restaurar padrão.'
            },
            'F032': {
                descricao: 'EEPROM error (Erro EEPROM)',
                causa: 'Erro na memória EEPROM.',
                solucao: '1. Restaurar padrão de fábrica.\n2. Se persistir, placa de controle danificada.'
            },
            'A530': {
                descricao: 'Boost select warning (Aviso seleção de boost)',
                causa: 'Configuração de boost pode causar instabilidade.',
                solucao: '1. Verificar configuração A530.\n2. Ajustar se necessário.'
            }
        },
        'PowerFlex 527': {
            'F000': {
                descricao: 'No Fault (Sem falha)',
                causa: 'Nenhuma falha presente.',
                solucao: 'Equipamento operando normalmente.'
            },
            'F012': {
                descricao: 'HW OverCurrent',
                causa: 'Curto na saída ou IGBT danificado.',
                solucao: '1. Megger obrigatório.\n2. Verificar cabos.\n3. Não resetar repetidamente.'
            },
            'F005': {
                descricao: 'OverVoltage',
                causa: 'Desaceleração rápida.',
                solucao: '1. Aumentar desaceleração.'
            },
            'F004': {
                descricao: 'UnderVoltage',
                causa: 'Tensão CC baixa.',
                solucao: '1. Verificar rede.\n2. Verificar contator.'
            },
            'F013': {
                descricao: 'Ground Fault',
                causa: 'Falha terra.',
                solucao: '1. Verificar isolamento.\n2. Megger.'
            },
            'F021': {
                descricao: 'Output Ph Loss',
                causa: 'Perda de fase saída.',
                solucao: '1. Verificar cabos do motor.\n2. Verificar bornes de saída.'
            }
        },
        'PowerFlex 755': {
            'F001': {
                descricao: 'Overcurrent',
                causa: 'Sobrecorrente na saída.',
                solucao: '1. Verificar carga.\n2. Verificar isolamento.'
            },
            'F002': {
                descricao: 'Overvoltage',
                causa: 'Sobretensão CC.',
                solucao: '1. Verificar desaceleração.\n2. Resistor de frenagem.'
            },
            'F003': {
                descricao: 'Undervoltage',
                causa: 'Subtensão CC.',
                solucao: '1. Verificar rede.\n2. Verificar contator.'
            },
            'F004': {
                descricao: 'Overtemperature',
                causa: 'Superaquecimento.',
                solucao: '1. Limpar ventilador.\n2. Verificar temperatura.'
            },
            'F005': {
                descricao: 'Short Circuit',
                causa: 'Curto-circuito.',
                solucao: '1. Desconectar motor.\n2. Testar inversor.'
            }
        }
    },
    delta: {
        'VFD-MS300': {
            'oc': {
                descricao: 'Output Overcurrent (Sobrecorrente saída)',
                causa: 'Aceleração muito curta, torque boost muito alto, curto-circuito na saída, motor travado.',
                solucao: '1. Aumentar tempo de aceleração (01-12).\n2. Reduzir torque boost (07-02).\n3. Verificar motor e cabos com megger.\n4. Reduzir carga mecânica.'
            },
            'ov': {
                descricao: 'DC Bus Overvoltage (Sobretensão CC)',
                causa: 'Desaceleração muito rápida (regeneração), alta inércia, sem resistor de frenagem.',
                solucao: '1. Aumentar tempo de desaceleração (01-13).\n2. Habilitar prevenção de sobretensão (06-01 = 1).\n3. Instalar resistor de frenagem se necessário.'
            },
            'oL': {
                descricao: 'Overload (Sobrecarga)',
                causa: 'Carga mecânica alta, corrente nominal do motor mal ajustada.',
                solucao: '1. Verificar parte mecânica (eixo girando livremente).\n2. Inserir corrente nominal exata do motor (05-01).'
            },
            'oL1': {
                descricao: 'Motor Overload (Sobrecarga motor)',
                causa: 'Motor sobrecarregado.',
                solucao: '1. Reduzir carga.\n2. Verificar dados do motor.'
            },
            'oL2': {
                descricao: 'Inverter Overload (Sobrecarga inversor)',
                causa: 'Inversor sobrecarregado.',
                solucao: '1. Reduzir carga.\n2. Verificar dimensionamento.'
            },
            'oH1': {
                descricao: 'Overheating (Superaquecimento)',
                causa: 'Dissipador superaquecido.',
                solucao: '1. Limpar dissipador/ventilador.\n2. Verificar temperatura ambiente.'
            },
            'oH2': {
                descricao: 'Overheating 2 (Superaquecimento 2)',
                causa: 'Superaquecimento.',
                solucao: '1. Limpar ventilador.\n2. Verificar fluxo de ar.'
            },
            'Lu': {
                descricao: 'Low voltage (Subtensão)',
                causa: 'Tensão baixa no barramento CC ou entrada.',
                solucao: '1. Verificar tensão de entrada.\n2. Verificar contator, fusíveis, bornes.'
            },
            'Lv': {
                descricao: 'Low voltage (Subtensão)',
                causa: 'Tensão baixa na entrada.',
                solucao: '1. Verificar tensão de entrada.\n2. Verificar contator.'
            },
            'GFF': {
                descricao: 'Ground Fault (Falha terra)',
                causa: 'Corrente de fuga para terra.',
                solucao: '1. Megger motor e cabo.\n2. Verificar isolamento.'
            },
            'GF': {
                descricao: 'Ground Fault (Falha terra)',
                causa: 'Falha à terra.',
                solucao: '1. Verificar isolamento.\n2. Megger.'
            },
            'OPHL': {
                descricao: 'Output Phase Loss (Falta de fase saída)',
                causa: 'Uma fase de saída ausente.',
                solucao: '1. Verificar cabos do motor.\n2. Verificar bornes de saída.\n3. Verificar bobinas do motor.'
            },
            'PHL': {
                descricao: 'Phase Loss (Perda de fase)',
                causa: 'Falta de fase.',
                solucao: '1. Verificar fusíveis.\n2. Verificar contator.\n3. Verificar bornes.'
            },
            'oH': {
                descricao: 'Overheat (Superaquecimento)',
                causa: 'Inversor superaquecido.',
                solucao: '1. Limpar ventilador.\n2. Verificar temperatura.'
            },
            'oS': {
                descricao: 'Overspeed (Velocidade excessiva)',
                causa: 'Velocidade acima do limite.',
                solucao: '1. Reduzir referência.\n2. Verificar parâmetros.'
            },
            'oL3': {
                descricao: 'Overtorque (Torque excessivo)',
                causa: 'Torque excedeu limite.',
                solucao: '1. Reduzir carga.\n2. Verificar parâmetros.'
            },
            'EF': {
                descricao: 'External Fault (Falha externa)',
                causa: 'Falha externa.',
                solucao: '1. Verificar circuito externo.'
            },
            'CE': {
                descricao: 'Communication Error (Erro de comunicação)',
                causa: 'Erro na comunicação.',
                solucao: '1. Verificar cabeamento.\n2. Verificar rede.'
            },
            'bb': {
                descricao: 'Base Block (Bloqueio de base)',
                causa: 'Sinal de bloqueio de base ativo.',
                solucao: '1. Verificar sinal de entrada de base block.\n2. Desativar se não for necessário.'
            },
            'cF3.0': {
                descricao: 'Hardware circuit error (Erro circuito hardware)',
                causa: 'Erro no circuito de hardware.',
                solucao: '1. Assistência técnica autorizada Delta.\n2. Verificar conexões internas.'
            },
            'cF3.1': {
                descricao: 'Hardware circuit error U phase',
                causa: 'Erro no circuito da fase U.',
                solucao: '1. Assistência técnica autorizada Delta.'
            },
            'cF3.2': {
                descricao: 'Hardware circuit error V phase',
                causa: 'Erro no circuito da fase V.',
                solucao: '1. Assistência técnica autorizada Delta.'
            },
            'cF3.3': {
                descricao: 'Hardware circuit error W phase',
                causa: 'Erro no circuito da fase W.',
                solucao: '1. Assistência técnica autorizada Delta.'
            },
            'cF3.4': {
                descricao: 'DC bus circuit error',
                causa: 'Erro no circuito do barramento CC.',
                solucao: '1. Assistência técnica autorizada Delta.'
            },
            'HPF1': {
                descricao: 'Protection circuit error (Erro circuito proteção)',
                causa: 'Erro no circuito de proteção.',
                solucao: '1. Assistência técnica autorizada Delta.'
            },
            'HPF2': {
                descricao: 'Protection circuit error',
                causa: 'Erro no circuito de proteção.',
                solucao: '1. Assistência técnica autorizada Delta.'
            },
            'HPF3': {
                descricao: 'Protection circuit error',
                causa: 'Erro no circuito de proteção.',
                solucao: '1. Assistência técnica autorizada Delta.'
            },
            'HPF4': {
                descricao: 'Protection circuit error',
                causa: 'Erro no circuito de proteção.',
                solucao: '1. Assistência técnica autorizada Delta.'
            }
        },
        'VFD-E': {
            'oc': {
                descricao: 'Sobrecorrente saída',
                causa: 'Aceleração curta ou curto na saída.',
                solucao: '1. Aumentar 01.12.\n2. Verificar motor/cabo.'
            },
            'ov': {
                descricao: 'Sobretensão CC',
                causa: 'Desaceleração rápida.',
                solucao: '1. Aumentar 01.13.\n2. Resistor de frenagem.'
            },
            'oL': {
                descricao: 'Sobrecarga',
                causa: 'Carga alta.',
                solucao: '1. Reduzir carga.\n2. Ajustar 07.00.'
            },
            'oH1': {
                descricao: 'Superaquecimento',
                causa: 'Inversor superaquecido.',
                solucao: '1. Limpar ventilador.\n2. Verificar temperatura.'
            },
            'Lu': {
                descricao: 'Subtensão',
                causa: 'Tensão baixa.',
                solucao: '1. Verificar tensão de entrada.\n2. Verificar contator.'
            },
            'GFF': {
                descricao: 'Falha terra',
                causa: 'Corrente de fuga para terra.',
                solucao: '1. Megger motor e cabo.\n2. Verificar isolamento.'
            },
            'OPHL': {
                descricao: 'Falta de fase saída',
                causa: 'Fase de saída ausente.',
                solucao: '1. Verificar cabos do motor.\n2. Verificar bornes de saída.'
            }
        },
        'VFD-C2000': {
            'oc': {
                descricao: 'Sobrecorrente saída',
                causa: 'Aceleração curta ou curto na saída.',
                solucao: '1. Aumentar aceleração.\n2. Verificar motor/cabo.'
            },
            'ov': {
                descricao: 'Sobretensão CC',
                causa: 'Desaceleração rápida.',
                solucao: '1. Aumentar desaceleração.\n2. Resistor de frenagem.'
            },
            'oL': {
                descricao: 'Sobrecarga',
                causa: 'Carga alta.',
                solucao: '1. Reduzir carga.\n2. Verificar dados do motor.'
            },
            'oH': {
                descricao: 'Superaquecimento',
                causa: 'Inversor superaquecido.',
                solucao: '1. Limpar ventilador.\n2. Verificar temperatura.'
            },
            'Lu': {
                descricao: 'Subtensão',
                causa: 'Tensão baixa.',
                solucao: '1. Verificar tensão de entrada.\n2. Verificar contator.'
            },
            'GF': {
                descricao: 'Falha terra',
                causa: 'Corrente de fuga para terra.',
                solucao: '1. Megger motor e cabo.\n2. Verificar isolamento.'
            },
            'OPHL': {
                descricao: 'Falta de fase saída',
                causa: 'Fase de saída ausente.',
                solucao: '1. Verificar cabos do motor.\n2. Verificar bornes de saída.'
            }
        }
    },
    omron: {
        '3G3MX2': {
            'E01': {
                descricao: 'Overcurrent protection (Sobrecorrente)',
                causa: 'Mudança súbita de carga, aceleração/desaceleração muito rápida, curto-circuito/terra na saída.',
                solucao: '1. Aumentar tempo de aceleração/desaceleração.\n2. Verificar curto/terra.\n3. Reduzir torque boost.'
            },
            'E02': {
                descricao: 'Overcurrent protection (Deceleration)',
                causa: 'Flutuação rápida de carga, curto-circuito, falha à terra durante desaceleração.',
                solucao: '1. Verificar carga.\n2. Verificar cabos de saída.\n3. Verificar isolamento.'
            },
            'E03': {
                descricao: 'Overcurrent protection (Acceleration)',
                causa: 'Corrente de saída excedeu ~200% da nominal durante aceleração.',
                solucao: '1. Aumentar tempo de aceleração (F002).\n2. Reduzir carga ou torque boost.'
            },
            'E04': {
                descricao: 'Overcurrent protection',
                causa: 'Sobrecorrente detectada.',
                solucao: '1. Mesmas ações de E01-E03.\n2. Verificar isolamento motor/cabo.'
            },
            'E05': {
                descricao: 'Overload protection (Sobrecarga motor)',
                causa: 'Carga alta prolongada, nível de proteção térmica mal ajustado.',
                solucao: '1. Reduzir carga.\n2. Ajustar nível de proteção térmica.'
            },
            'E06': {
                descricao: 'Braking resistor overload (Sobrecarga resistor frenagem)',
                causa: 'Resistor de frenagem sobrecarregado.',
                solucao: '1. Aumentar tempo de desaceleração.\n2. Verificar resistor de frenagem.\n3. Verificar dissipação de potência.'
            },
            'E07': {
                descricao: 'Overvoltage protection (Sobretensão)',
                causa: 'Tensão CC excessiva por energia regenerativa.',
                solucao: '1. Aumentar tempo de desaceleração (F003).\n2. Ativar supressão de sobretensão.\n3. Adicionar unidade de frenagem regenerativa.'
            },
            'E08': {
                descricao: 'EEPROM Error (Erro memória)',
                causa: 'Erro na memória EEPROM causado por ruído ou temperatura.',
                solucao: '1. Suprimir ruído eletromagnético.\n2. Inicializar parâmetros (reset fábrica).\n3. Se persistir, placa de controle danificada.'
            },
            'E09': {
                descricao: 'CPU error (Erro CPU)',
                causa: 'Erro na CPU do inversor.',
                solucao: '1. Reinicie o equipamento.\n2. Se persistir, placa de controle danificada - assistência técnica.'
            },
            'E10': {
                descricao: 'External fault (Falha externa)',
                causa: 'Falha externa acionada por entrada digital.',
                solucao: '1. Verificar circuito externo.\n2. Verificar entrada digital que aciona a falha.'
            },
            'E11': {
                descricao: 'Communication error (Erro de comunicação)',
                causa: 'Erro na comunicação serial.',
                solucao: '1. Verificar cabeamento.\n2. Verificar configuração de rede.\n3. Verificar terminação.'
            },
            'E12': {
                descricao: 'Current detection error (Erro detecção corrente)',
                causa: 'Erro no circuito de detecção de corrente.',
                solucao: '1. Reinicie o equipamento.\n2. Se persistir, hardware danificado - assistência técnica.'
            },
            'E13': {
                descricao: 'External fault (Falha externa)',
                causa: 'Falha externa.',
                solucao: '1. Verificar circuito externo.'
            },
            'E14': {
                descricao: 'External fault (Falha externa)',
                causa: 'Falha externa.',
                solucao: '1. Verificar circuito externo.'
            },
            'E15': {
                descricao: 'External fault (Falha externa)',
                causa: 'Falha externa.',
                solucao: '1. Verificar circuito externo.'
            },
            'E16': {
                descricao: 'External fault (Falha externa)',
                causa: 'Falha externa.',
                solucao: '1. Verificar circuito externo.'
            },
            'E20': {
                descricao: 'Input phase loss (Perda de fase entrada)',
                causa: 'Falta de fase na entrada.',
                solucao: '1. Verificar fusíveis.\n2. Verificar contator.\n3. Verificar bornes de entrada.'
            },
            'E21': {
                descricao: 'Output phase loss (Perda de fase saída)',
                causa: 'Falta de fase na saída.',
                solucao: '1. Verificar cabos do motor.\n2. Verificar bornes de saída.'
            },
            'E30': {
                descricao: 'Overheating (Superaquecimento)',
                causa: 'Inversor superaquecido.',
                solucao: '1. Limpar ventilador.\n2. Verificar temperatura.'
            },
            'E31': {
                descricao: 'Motor overheating (Superaquecimento motor)',
                causa: 'Motor superaquecido.',
                solucao: '1. Reduzir carga.\n2. Verificar ventilação do motor.'
            },
            'E32': {
                descricao: 'IGBT error (Erro IGBT)',
                causa: 'Erro no IGBT.',
                solucao: '1. Assistência técnica Omron.\n2. Verificar estágio de potência.'
            },
            'E33': {
                descricao: 'Voltage detection error (Erro detecção tensão)',
                causa: 'Erro na detecção de tensão.',
                solucao: '1. Reinicie o equipamento.\n2. Se persistir, assistência técnica.'
            },
            'E34': {
                descricao: 'Output current detection error (Erro detecção corrente saída)',
                causa: 'Erro na detecção de corrente de saída.',
                solucao: '1. Reinicie o equipamento.\n2. Se persistir, assistência técnica.'
            },
            'E35': {
                descricao: 'Option unit error (Erro unidade opção)',
                causa: 'Erro na unidade de opção.',
                solucao: '1. Verificar unidade de opção.\n2. Verificar conexões.\n3. Substituir se necessário.'
            },
            'E36': {
                descricao: 'Option unit error',
                causa: 'Erro na unidade de opção.',
                solucao: '1. Verificar unidade de opção.\n2. Verificar conexões.'
            },
            'E37': {
                descricao: 'Option unit error',
                causa: 'Erro na unidade de opção.',
                solucao: '1. Verificar unidade de opção.\n2. Verificar conexões.'
            },
            'E38': {
                descricao: 'Option unit error',
                causa: 'Erro na unidade de opção.',
                solucao: '1. Verificar unidade de opção.\n2. Verificar conexões.'
            },
            'E39': {
                descricao: 'Option unit error',
                causa: 'Erro na unidade de opção.',
                solucao: '1. Verificar unidade de opção.\n2. Verificar conexões.'
            },
            'E40': {
                descricao: 'Option unit error',
                causa: 'Erro na unidade de opção.',
                solucao: '1. Verificar unidade de opção.\n2. Verificar conexões.'
            },
            'E41': {
                descricao: 'Option unit error',
                causa: 'Erro na unidade de opção.',
                solucao: '1. Verificar unidade de opção.\n2. Verificar conexões.'
            },
            'E42': {
                descricao: 'Option unit error',
                causa: 'Erro na unidade de opção.',
                solucao: '1. Verificar unidade de opção.\n2. Verificar conexões.'
            },
            'E43': {
                descricao: 'Option unit error',
                causa: 'Erro na unidade de opção.',
                solucao: '1. Verificar unidade de opção.\n2. Verificar conexões.'
            },
            'E44': {
                descricao: 'Option unit error',
                causa: 'Erro na unidade de opção.',
                solucao: '1. Verificar unidade de opção.\n2. Verificar conexões.'
            },
            'E45': {
                descricao: 'Option unit error',
                causa: 'Erro na unidade de opção.',
                solucao: '1. Verificar unidade de opção.\n2. Verificar conexões.'
            },
            'E60': {
                descricao: 'Communication error (Erro de comunicação)',
                causa: 'Erro na comunicação.',
                solucao: '1. Verificar cabeamento.\n2. Verificar rede.'
            },
            'E61': {
                descricao: 'Communication error',
                causa: 'Erro na comunicação.',
                solucao: '1. Verificar cabeamento.\n2. Verificar rede.'
            },
            'E62': {
                descricao: 'Communication error',
                causa: 'Erro na comunicação.',
                solucao: '1. Verificar cabeamento.\n2. Verificar rede.'
            },
            'E63': {
                descricao: 'Communication error',
                causa: 'Erro na comunicação.',
                solucao: '1. Verificar cabeamento.\n2. Verificar rede.'
            },
            'E64': {
                descricao: 'Communication error',
                causa: 'Erro na comunicação.',
                solucao: '1. Verificar cabeamento.\n2. Verificar rede.'
            },
            'E65': {
                descricao: 'Communication error',
                causa: 'Erro na comunicação.',
                solucao: '1. Verificar cabeamento.\n2. Verificar rede.'
            },
            'E66': {
                descricao: 'Communication error',
                causa: 'Erro na comunicação.',
                solucao: '1. Verificar cabeamento.\n2. Verificar rede.'
            },
            'E67': {
                descricao: 'Communication error',
                causa: 'Erro na comunicação.',
                solucao: '1. Verificar cabeamento.\n2. Verificar rede.'
            },
            'E68': {
                descricao: 'Communication error',
                causa: 'Erro na comunicação.',
                solucao: '1. Verificar cabeamento.\n2. Verificar rede.'
            },
            'E69': {
                descricao: 'Option timeout (Timeout unidade opção)',
                causa: 'Timeout na comunicação entre inversor e unidade de opção (EtherCAT, CompoNet).',
                solucao: '1. Verificar unidade de opção.\n2. Verificar fiação.\n3. Verificar configuração de rede.'
            },
            'E70': {
                descricao: 'Option unit error',
                causa: 'Erro na unidade de opção.',
                solucao: '1. Verificar unidade de opção.\n2. Verificar conexões.'
            },
            'E71': {
                descricao: 'Option unit error',
                causa: 'Erro na unidade de opção.',
                solucao: '1. Verificar unidade de opção.\n2. Verificar conexões.'
            },
            'E72': {
                descricao: 'Option unit error',
                causa: 'Erro na unidade de opção.',
                solucao: '1. Verificar unidade de opção.\n2. Verificar conexões.'
            },
            'E73': {
                descricao: 'Option unit error',
                causa: 'Erro na unidade de opção.',
                solucao: '1. Verificar unidade de opção.\n2. Verificar conexões.'
            },
            'E74': {
                descricao: 'Option unit error',
                causa: 'Erro na unidade de opção.',
                solucao: '1. Verificar unidade de opção.\n2. Verificar conexões.'
            },
            'E75': {
                descricao: 'Option unit error',
                causa: 'Erro na unidade de opção.',
                solucao: '1. Verificar unidade de opção.\n2. Verificar conexões.'
            },
            'E80': {
                descricao: 'Encoder disconnection (Desconexão encoder)',
                causa: 'Fiação do encoder desconectada ou velocidade detectada abaixo do limite.',
                solucao: '1. Verificar fiação do encoder.\n2. Verificar conexões.'
            },
            'E81': {
                descricao: 'Overspeed (Velocidade excessiva)',
                causa: 'Velocidade do motor excedeu Frequência Máxima × Nível de Detecção de Overspeed.',
                solucao: '1. Verificar carga mecânica (arrasto).\n2. Parâmetros de frequência máxima.'
            },
            'E82': {
                descricao: 'Encoder error (Erro encoder)',
                causa: 'Erro no encoder.',
                solucao: '1. Verificar fiação do encoder.\n2. Substituir encoder se necessário.'
            },
            'E83': {
                descricao: 'Position error (Erro de posição)',
                causa: 'Erro de posição detectado.',
                solucao: '1. Verificar configuração de posição.\n2. Verificar encoder.'
            },
            'E84': {
                descricao: 'Position error',
                causa: 'Erro de posição detectado.',
                solucao: '1. Verificar configuração de posição.\n2. Verificar encoder.'
            },
            'E85': {
                descricao: 'Position error',
                causa: 'Erro de posição detectado.',
                solucao: '1. Verificar configuração de posição.\n2. Verificar encoder.'
            },
            'E86': {
                descricao: 'Position error',
                causa: 'Erro de posição detectado.',
                solucao: '1. Verificar configuração de posição.\n2. Verificar encoder.'
            },
            'E87': {
                descricao: 'Position error',
                causa: 'Erro de posição detectado.',
                solucao: '1. Verificar configuração de posição.\n2. Verificar encoder.'
            },
            'E88': {
                descricao: 'Position error',
                causa: 'Erro de posição detectado.',
                solucao: '1. Verificar configuração de posição.\n2. Verificar encoder.'
            },
            'E89': {
                descricao: 'Position error',
                causa: 'Erro de posição detectado.',
                solucao: '1. Verificar configuração de posição.\n2. Verificar encoder.'
            },
            'E90': {
                descricao: 'Position error',
                causa: 'Erro de posição detectado.',
                solucao: '1. Verificar configuração de posição.\n2. Verificar encoder.'
            },
            'E91': {
                descricao: 'Position error',
                causa: 'Erro de posição detectado.',
                solucao: '1. Verificar configuração de posição.\n2. Verificar encoder.'
            },
            'E92': {
                descricao: 'Position error',
                causa: 'Erro de posição detectado.',
                solucao: '1. Verificar configuração de posição.\n2. Verificar encoder.'
            },
            'E93': {
                descricao: 'Position error',
                causa: 'Erro de posição detectado.',
                solucao: '1. Verificar configuração de posição.\n2. Verificar encoder.'
            },
            'E94': {
                descricao: 'Position error',
                causa: 'Erro de posição detectado.',
                solucao: '1. Verificar configuração de posição.\n2. Verificar encoder.'
            },
            'E95': {
                descricao: 'Position error',
                causa: 'Erro de posição detectado.',
                solucao: '1. Verificar configuração de posição.\n2. Verificar encoder.'
            },
            'E96': {
                descricao: 'Position error',
                causa: 'Erro de posição detectado.',
                solucao: '1. Verificar configuração de posição.\n2. Verificar encoder.'
            },
            'E97': {
                descricao: 'Position error',
                causa: 'Erro de posição detectado.',
                solucao: '1. Verificar configuração de posição.\n2. Verificar encoder.'
            },
            'E98': {
                descricao: 'Position error',
                causa: 'Erro de posição detectado.',
                solucao: '1. Verificar configuração de posição.\n2. Verificar encoder.'
            },
            'E99': {
                descricao: 'Position error',
                causa: 'Erro de posição detectado.',
                solucao: '1. Verificar configuração de posição.\n2. Verificar encoder.'
            },
            'EA': {
                descricao: 'Option unit error',
                causa: 'Erro na unidade de opção.',
                solucao: '1. Verificar unidade de opção.\n2. Verificar conexões.'
            },
            'EB': {
                descricao: 'Option unit error',
                causa: 'Erro na unidade de opção.',
                solucao: '1. Verificar unidade de opção.\n2. Verificar conexões.'
            },
            'EC': {
                descricao: 'Option unit error',
                causa: 'Erro na unidade de opção.',
                solucao: '1. Verificar unidade de opção.\n2. Verificar conexões.'
            },
            'ED': {
                descricao: 'Option unit error',
                causa: 'Erro na unidade de opção.',
                solucao: '1. Verificar unidade de opção.\n2. Verificar conexões.'
            },
            'EE': {
                descricao: 'Option unit error',
                causa: 'Erro na unidade de opção.',
                solucao: '1. Verificar unidade de opção.\n2. Verificar conexões.'
            },
            'EF': {
                descricao: 'Option unit error',
                causa: 'Erro na unidade de opção.',
                solucao: '1. Verificar unidade de opção.\n2. Verificar conexões.'
            }
        },
        '3G3RX': {
            'E01': {
                descricao: 'Sobrecorrente',
                causa: 'Aceleração curta ou curto na saída.',
                solucao: '1. Aumentar aceleração.\n2. Verificar isolamento.'
            },
            'E02': {
                descricao: 'Sobrecorrente desaceleração',
                causa: 'Desaceleração curta.',
                solucao: '1. Aumentar desaceleração.\n2. Verificar isolamento.'
            },
            'E03': {
                descricao: 'Sobrecorrente regime',
                causa: 'Sobrecorrente em regime permanente.',
                solucao: '1. Verificar carga.\n2. Verificar isolamento.'
            },
            'E04': {
                descricao: 'Sobrecorrente',
                causa: 'Sobrecorrente detectada.',
                solucao: '1. Mesmas ações de E01-E03.\n2. Verificar isolamento.'
            },
            'E05': {
                descricao: 'Sobrecarga',
                causa: 'Carga alta.',
                solucao: '1. Reduzir carga.\n2. Verificar dados do motor.'
            },
            'E06': {
                descricao: 'Sobrecarga resistor frenagem',
                causa: 'Resistor de frenagem sobrecarregado.',
                solucao: '1. Aumentar desaceleração.\n2. Verificar resistor de frenagem.'
            },
            'E07': {
                descricao: 'Sobretensão',
                causa: 'Desaceleração rápida.',
                solucao: '1. Aumentar desaceleração.\n2. Resistor de frenagem.'
            },
            'E08': {
                descricao: 'Erro memória',
                causa: 'Erro na memória EEPROM.',
                solucao: '1. Reset fábrica.\n2. Se persistir, placa de controle.'
            },
            'E09': {
                descricao: 'Erro CPU',
                causa: 'Erro na CPU.',
                solucao: '1. Reiniciar.\n2. Se persistir, assistência técnica.'
            },
            'E10': {
                descricao: 'Falha externa',
                causa: 'Falha externa.',
                solucao: '1. Verificar circuito externo.'
            },
            'E11': {
                descricao: 'Erro comunicação',
                causa: 'Erro na comunicação.',
                solucao: '1. Verificar cabeamento.\n2. Verificar rede.'
            },
            'E20': {
                descricao: 'Perda de fase entrada',
                causa: 'Falta de fase na entrada.',
                solucao: '1. Verificar fusíveis.\n2. Verificar contator.'
            },
            'E21': {
                descricao: 'Perda de fase saída',
                causa: 'Falta de fase na saída.',
                solucao: '1. Verificar cabos do motor.\n2. Verificar bornes.'
            },
            'E30': {
                descricao: 'Superaquecimento',
                causa: 'Inversor superaquecido.',
                solucao: '1. Limpar ventilador.\n2. Verificar temperatura.'
            },
            'E31': {
                descricao: 'Superaquecimento motor',
                causa: 'Motor superaquecido.',
                solucao: '1. Reduzir carga.\n2. Verificar ventilação.'
            },
            'E32': {
                descricao: 'Erro IGBT',
                causa: 'Erro no IGBT.',
                solucao: '1. Assistência técnica Omron.'
            },
            'E33': {
                descricao: 'Erro detecção tensão',
                causa: 'Erro na detecção de tensão.',
                solucao: '1. Reiniciar.\n2. Se persistir, assistência técnica.'
            },
            'E34': {
                descricao: 'Erro detecção corrente',
                causa: 'Erro na detecção de corrente.',
                solucao: '1. Reiniciar.\n2. Se persistir, assistência técnica.'
            },
            'E69': {
                descricao: 'Timeout unidade opção',
                causa: 'Timeout na comunicação com unidade de opção.',
                solucao: '1. Verificar unidade de opção.\n2. Verificar fiação.'
            },
            'E80': {
                descricao: 'Desconexão encoder',
                causa: 'Encoder desconectado.',
                solucao: '1. Verificar fiação do encoder.\n2. Verificar conexões.'
            },
            'E81': {
                descricao: 'Velocidade excessiva',
                causa: 'Velocidade acima do limite.',
                solucao: '1. Reduzir referência.\n2. Verificar parâmetros.'
            }
        }
    }
};

// ============================================================================
// ESTADO DA APLICAÇÃO
// ============================================================================
const app = {
    telaAtual: 'tela-inicio',
    marcaSelecionada: null,
    modeloSelecionado: null,
    fluxo: null // 'param' ou 'diag'
};

// ============================================================================
// FUNÇÕES DE NAVEGAÇÃO
// ============================================================================
function mostrarTela(id) {
    document.querySelectorAll('.tela').forEach(t => t.classList.remove('active'));
    document.querySelectorAll('.tela').forEach(t => t.classList.add('hidden'));
    const tela = document.getElementById(id);
    if (tela) {
        tela.classList.remove('hidden');
        tela.classList.add('active');
        app.telaAtual = id;
        window.scrollTo(0, 0);
    }
}

// ============================================================================
// RENDERIZAÇÃO DE MARCAS
// ============================================================================
function renderGridMarcas(containerId, fluxo) {
    const container = document.getElementById(containerId);
    container.innerHTML = '';
    MARCAS.forEach(marca => {
        const card = document.createElement('div');
        card.className = 'marca-card';
        card.innerHTML = '<span class="icone">' + marca.icone + '</span><span>' + marca.nome + '</span>';
        card.onclick = () => selecionarMarca(marca.id, fluxo);
        container.appendChild(card);
    });
}

// ============================================================================
// RENDERIZAÇÃO DE MODELOS
// ============================================================================
function renderGridModelos(containerId, marcaId, subtituloId, tituloId) {
    const container = document.getElementById(containerId);
    container.innerHTML = '';

    const modelos = Object.keys(PARAMETRIZACAO[marcaId] || {});

    if (subtituloId) {
        document.getElementById(subtituloId).textContent = 'Selecione o modelo:';
    }

    const marcaObj = MARCAS.find(m => m.id === marcaId);
    if (tituloId) {
        document.getElementById(tituloId).textContent = marcaObj ? marcaObj.nome : 'Modelo';
    }

    modelos.forEach(modelo => {
        const card = document.createElement('div');
        card.className = 'modelo-card';
        card.innerHTML = '<span class="icone">📦</span><span>' + modelo + '</span>';
        card.onclick = () => selecionarModelo(marcaId, modelo);
        container.appendChild(card);
    });
}

// ============================================================================
// LÓGICA - FLUXO PARAMETRIZAR
// ============================================================================
function selecionarMarca(marcaId, fluxo = 'param') {
    app.marcaSelecionada = marcaId;
    app.fluxo = fluxo;

    if (fluxo === 'param') {
        renderGridModelos('grid-modelos-param', marcaId, 'subtitulo-modelo-param', 'titulo-modelo-param');
        mostrarTela('tela-modelo-param');
    } else {
        renderGridModelos('grid-modelos-diag', marcaId, 'subtitulo-modelo-diag', 'titulo-modelo-diag');
        mostrarTela('tela-modelo-diag');
    }
}

function selecionarModelo(marcaId, modelo) {
    app.modeloSelecionado = modelo;

    if (app.fluxo === 'param') {
        // Mostrar parâmetros de parametrização
        const parametros = PARAMETRIZACAO[marcaId][modelo] || [];
        const container = document.getElementById('lista-parametros');
        container.innerHTML = '';

        if (parametros.length === 0) {
            container.innerHTML = '<div class="param-item"><div class="param-codigo">--</div><div class="param-descricao">Nenhum parâmetro cadastrado para este modelo.</div></div>';
        } else {
            parametros.forEach(p => {
                const item = document.createElement('div');
                item.className = 'param-item';
                let html = '<div class="param-codigo">' + p.codigo + '</div><div class="param-descricao">' + p.descricao + '</div>';
                if (p.faixa) html += '<div style="font-size:0.75rem;color:#ff9800;margin-top:0.2rem;">Faixa: ' + p.faixa + '</div>';
                if (p.padrao) html += '<div style="font-size:0.75rem;color:#ccc;margin-top:0.1rem;">Padrão: ' + p.padrao + (p.unidade ? ' ' + p.unidade : '') + '</div>';
                item.innerHTML = html;
                container.appendChild(item);
            });
        }

        document.getElementById('titulo-parametros').textContent = marcaId.toUpperCase() + ' - ' + modelo;
        mostrarTela('tela-parametros');
    } else {
        // Diagnóstico - ir para digitar erro
        document.getElementById('titulo-digitar-erro').textContent = marcaId.toUpperCase() + ' - ' + modelo;
        document.getElementById('subtitulo-digitar-erro').textContent = 'Digite o código exibido no inversor ' + modelo + ':';
        document.getElementById('input-codigo-erro').value = '';
        mostrarTela('tela-digitar-erro');
    }
}

// ============================================================================
// LÓGICA - FLUXO DIAGNOSTICAR
// ============================================================================
function buscarErro() {
    const codigo = document.getElementById('input-codigo-erro').value.trim().toUpperCase();
    if (!codigo) {
        alert('Digite um código de erro');
        return;
    }

    const marcaId = app.marcaSelecionada;
    const modelo = app.modeloSelecionado;
    const erros = CODIGOS_ERRO[marcaId] && CODIGOS_ERRO[marcaId][modelo];

    const resultado = erros && erros[codigo];

    document.getElementById('codigo-erro-display').textContent = 'Código: ' + codigo;

    if (resultado) {
        document.getElementById('descricao-erro').textContent = resultado.descricao;
        document.getElementById('causa-erro').textContent = resultado.causa;
        document.getElementById('solucao-erro').textContent = resultado.solucao;
    } else {
        // Diagnóstico genérico baseado no padrão do código (NUNCA remeter ao manual)
        const tipo = detectarTipoErro(codigo);

        document.getElementById('descricao-erro').textContent = tipo.descricao;
        document.getElementById('causa-erro').textContent = tipo.causaGenerica;
        document.getElementById('solucao-erro').textContent = tipo.solucaoGenerica;
    }

    mostrarTela('tela-resultado-erro');
}

function detectarTipoErro(codigo) {
    const c = codigo.toUpperCase();

    // Sobrecorrente
    if (c.includes('OC') || c.includes('OVERCURR') || c === 'F001' || c === 'F0001' || c === 'F0071' || c.includes('2310') || c === 'F012' || c === 'F023') {
        return {
            descricao: 'Código ' + codigo + ' - Sobrecorrente',
            causaGenerica: 'A corrente de saída excedeu o limite de proteção do inversor. Causas prováveis: curto-circuito na saída (fase-fase ou fase-terra), motor travado/bloqueado, rampa de aceleração muito curta, torque boost excessivo, dados do motor configurados incorretamente, IGBT danificado.',
            solucaoGenerica: '1. Desenergize o equipamento e faça Lockout/Tagout (NR-10).\n2. Verifique o isolamento do motor e cabos com megger (mínimo 1 MΩ).\n3. Confira se há curto-circuito entre fases ou para terra na saída (U/V/W).\n4. Aumente o tempo de rampa de aceleração.\n5. Reduza o torque boost.\n6. Confira os dados de placa do motor nos parâmetros.\n7. Se o inversor disparar mesmo com motor desconectado, o estágio de potência (IGBT) está danificado - procure assistência técnica.'
        };
    }

    // Sobretensão CC
    if (c.includes('OV') || c.includes('OVERVOLT') || c === 'F004' || c === 'F0002' || c.includes('OSF') || c.includes('3210') || c.includes('ALARM 7') || c === 'F005' || c.includes('ALARM 9')) {
        return {
            descricao: 'Código ' + codigo + ' - Sobretensão no Barramento CC',
            causaGenerica: 'A tensão do barramento CC excedeu o limite máximo. Causas prováveis: desaceleração muito rápida (energia regenerativa), carga de inércia alta sem resistor de frenagem, tensão de rede muito alta, falha no circuito de frenagem.',
            solucaoGenerica: '1. Aumente o tempo de rampa de desaceleração.\n2. Instale ou verifique o resistor de frenagem e o chopper.\n3. Verifique a tensão de rede de alimentação.\n4. Para cargas de alta inércia (guindastes, centrífugas), considere unidade de frenagem regenerativa.\n5. Desenergize e verifique as conexões antes de religar.'
        };
    }

    // Subtensão CC
    if (c.includes('UV') || c.includes('UNDERVOLT') || c === 'F005' || c === 'F0003' || c.includes('USF') || c.includes('3220') || c.includes('ALARM 8') || c.includes('UV1') || c.includes('LU') || c.includes('E.UVT') || c === 'F025') {
        return {
            descricao: 'Código ' + codigo + ' - Subtensão no Barramento CC',
            causaGenerica: 'A tensão do barramento CC caiu abaixo do mínimo. Causas prováveis: queda de tensão na rede, fusível queimado, contator com contato ruim, falta de fase na entrada, jumper P-P1 ausente (Mitsubishi), pré-carga com falha.',
            solucaoGenerica: '1. Verifique a tensão de rede de alimentação (L1/L2/L3).\n2. Confira fusíveis e contator de entrada.\n3. Aperte todos os bornes de entrada.\n4. Se for Mitsubishi FR, VERIFIQUE O JUMPER P-P1 (causa mais comum).\n5. Verifique o circuito de pré-carga do inversor.\n6. Registre a tensão da rede para detectar quedas intermitentes.'
        };
    }

    // Superaquecimento
    if (c.includes('OH') || c === 'F0004' || c.includes('OHF') || c.includes('4210') || c.includes('ALARM 69') || c.includes('E.FIN') || c.includes('F008') || c.includes('F009') || c.includes('OH1') || c.includes('oH') || c.includes('F026')) {
        return {
            descricao: 'Código ' + codigo + ' - Superaquecimento',
            causaGenerica: 'O inversor ou o motor superaqueceu. Causas prováveis: temperatura ambiente alta, ventilador bloqueado ou com defeito, filtros sujos, sobrecarga prolongada, fluxo de ar insuficiente.',
            solucaoGenerica: '1. Limpe filtros de ar e entradas de ventilação.\n2. Verifique se o ventilador do inversor está girando livremente.\n3. Limpe o dissipador de calor com ar comprimido seco.\n4. Verifique a temperatura ambiente do painel elétrico.\n5. Reduza a carga ou a frequência de chaveamento (portadora).\n6. Aguarde o resfriamento completo antes de resetar.'
        };
    }

    // Falha à terra / Curto-circuito
    if (c.includes('GF') || c.includes('GROUND') || c === 'F0074' || c.includes('SCF3') || c.includes('2330') || c.includes('ALARM 14') || c.includes('GFF') || c === 'F013' || c === 'F022' || c.includes('ALARM 16')) {
        return {
            descricao: 'Código ' + codigo + ' - Falha à Terra / Curto-Circuito',
            causaGenerica: 'Corrente de fuga para terra ou curto-circuito detectado na saída. Causas prováveis: isolamento do motor danificado, cabo de saída ressecado/cortado, umidade no motor, IGBT em curto.',
            solucaoGenerica: '1. DESENERGIZE o equipamento e faça Lockout/Tagout (NR-10).\n2. Desconecte o motor do inversor.\n3. Faça teste de isolação (megger) entre cada fase e terra (mínimo 1 MΩ).\n4. Faça teste de isolação entre fases (U-V, V-W, W-U).\n5. Se o inversor disparar com motor desconectado, o estágio de potência está danificado.\n6. Substitua cabos ou motor com isolamento comprometido.'
        };
    }

    // Curto-circuito fase-fase
    if (c.includes('SC') || c === 'F0072' || c.includes('SCF1') || c.includes('2340') || c.includes('ALARM 16') || c.includes('SHORT')) {
        return {
            descricao: 'Código ' + codigo + ' - Curto-Circuito na Saída',
            causaGenerica: 'Curto-circuito detectado entre fases da saída do inversor. Causas prováveis: cabo de saída danificado, bobinas do motor em curto, IGBT danificado.',
            solucaoGenerica: '1. DESENERGIZE e faça Lockout/Tagout.\n2. Desconecte todos os cabos de saída (U/V/W).\n3. Teste o inversor sem motor conectado.\n4. Se ainda disparar curto-circuito, o IGBT está queimado - assistência técnica necessária.\n5. Se não disparar, teste o motor e cabos com megger.\n6. Repare ou substitua componentes danificados.'
        };
    }

    // Perda de fase
    if (c.includes('PH') || c === 'F0006' || c.includes('PHF') || c.includes('3130') || c.includes('ALARM 4') || c.includes('OPHL') || c.includes('E.LF') || c.includes('F021') || c.includes('PHL')) {
        return {
            descricao: 'Código ' + codigo + ' - Perda de Fase',
            causaGenerica: 'Falta de uma fase na entrada ou saída do inversor. Causas prováveis: fusível queimado, contator com contato ruim, borne frouxo, cabo rompido, bobina do motor queimada.',
            solucaoGenerica: '1. Verifique todas as fases de entrada (L1/L2/L3).\n2. Confira fusíveis e contator de entrada.\n3. Aperte todos os bornes de potência.\n4. Verifique os cabos de saída para o motor (U/V/W).\n5. Teste as bobinas do motor com megger.\n6. Meça a tensão em cada fase com multímetro.'
        };
    }

    // Sobrecarga do motor
    if (c.includes('OL') || c === 'F0072' || c.includes('OLF') || c.includes('F007') || c.includes('E.THM') || c.includes('ALARM 9') || c.includes('E.OL') || c.includes('F007') || c.includes('F027')) {
        return {
            descricao: 'Código ' + codigo + ' - Sobrecarga do Motor',
            causaGenerica: 'O motor está operando acima da corrente nominal por tempo prolongado. Causas prováveis: carga mecânica excessiva, corrente nominal do motor mal configurada, proteção térmica muito sensível.',
            solucaoGenerica: '1. Verifique a carga mecânica (eixo travado, atrito excessivo).\n2. Confira a corrente nominal do motor configurada nos parâmetros.\n3. Ajuste a proteção térmica eletrônica (ETR) conforme a placa do motor.\n4. Reduza a carga ou substitua o inversor por um de maior capacidade.\n5. Verifique se a ventilação do motor está adequada.'
        };
    }

    // Falha de comunicação
    if (c.includes('COMM') || c.includes('COF') || c.includes('SLF') || c.includes('A0701') || c.includes('CE') || c.includes('E69') || c.includes('A0128') || c.includes('A0702') || c.includes('F030')) {
        return {
            descricao: 'Código ' + codigo + ' - Falha de Comunicação',
            causaGenerica: 'Erro na comunicação serial ou de campo entre o inversor e o CLP/IHM. Causas prováveis: cabo danificado, endereço incorreto, terminação ausente, ruído eletromagnético, timeout configurado muito curto.',
            solucaoGenerica: '1. Verifique o cabeamento de comunicação (RS485, Profibus, Profinet, EtherNet/IP).\n2. Confira o endereço do nó e a configuração de rede.\n3. Verifique resistores de terminação (120Ω) nos extremos da rede.\n4. Mantenha cabos de comunicação separados de cabos de potência.\n5. Verifique a blindagem e aterramento dos cabos.\n6. Aumente o timeout de comunicação se necessário.'
        };
    }

    // Falha de autotuning
    if (c.includes('TUN') || c === 'tnF' || c.includes('AUTOTUNING') || c.includes('AUTOTUNE')) {
        return {
            descricao: 'Código ' + codigo + ' - Falha de Auto-Tuning',
            causaGenerica: 'O procedimento de auto-tuning (identificação do motor) não foi concluído com sucesso. Causas prováveis: motor não conectado, dados de placa incorretos, motor muito pequeno para o inversor, conexões soltas.',
            solucaoGenerica: '1. Certifique-se de que o motor está conectado corretamente.\n2. Confira todos os dados de placa do motor nos parâmetros (tensão, corrente, frequência, RPM, potência).\n3. Desconecte a carga do motor se possível.\n4. Execute o auto-tuning novamente.\n5. Se falhar repetidamente, configure os parâmetros do motor manualmente.'
        };
    }

    // Erro de parâmetros / EEPROM / memória
    if (c.includes('EEP') || c.includes('MEM') || c.includes('PARAM') || c === 'F0051' || c.includes('CFF') || c.includes('E.PE') || c === 'E08' || c.includes('ALARM 38') || c === 'F017' || c.includes('F031') || c.includes('F032')) {
        return {
            descricao: 'Código ' + codigo + ' - Erro de Parâmetros / Memória',
            causaGenerica: 'Erro na memória interna (EEPROM) ou corrupção de parâmetros. Causas prováveis: falha de energia durante gravação, ruído eletromagnético, envelhecimento do componente de memória, placa de controle danificada.',
            solucaoGenerica: '1. Anote todos os parâmetros personalizados antes de prosseguir.\n2. Execute reset para padrão de fábrica.\n3. Regrave os parâmetros necessários.\n4. Se o erro persistir, a placa de controle pode estar danificada - assistência técnica.\n5. Verifique o aterramento do inversor para evitar ruído.'
        };
    }

    // Fallback genérico
    return {
        descricao: 'Código ' + codigo + ' - Código de Erro Detectado',
        causaGenerica: 'O inversor detectou uma condição de falha com o código ' + codigo + '. Este código pode variar entre versões de firmware do mesmo modelo.',
        solucaoGenerica: '1. Desenergize o equipamento e faça Lockout/Tagout (NR-10).\n2. Aguarde a descarga completa do barramento CC.\n3. Verifique todas as conexões de potência e controle.\n4. Confira os dados de placa do motor configurados nos parâmetros.\n5. Registre o código exato, o momento em que ocorreu e as condições de operação.\n6. Se o erro persistir após verificação básica, procure assistência técnica autorizada da marca com o código ' + codigo + '.'
    };
}

// ============================================================================
// EVENT LISTENERS
// ============================================================================
document.addEventListener('DOMContentLoaded', () => {
    // Tela inicial
    document.getElementById('btn-iniciar').onclick = () => mostrarTela('tela-principal');

    // Tela principal
    document.getElementById('btn-parametrizar').onclick = () => {
        renderGridMarcas('grid-marcas-param', 'param');
        mostrarTela('tela-marca-param');
    };
    document.getElementById('btn-diagnosticar').onclick = () => {
        renderGridMarcas('grid-marcas-diag', 'diag');
        mostrarTela('tela-marca-diag');
    };

    // Voltar - fluxo parametrizar
    document.getElementById('voltar-param-1').onclick = () => mostrarTela('tela-principal');
    document.getElementById('voltar-param-2').onclick = () => {
        renderGridMarcas('grid-marcas-param', 'param');
        mostrarTela('tela-marca-param');
    };
    document.getElementById('voltar-parametros').onclick = () => {
        renderGridModelos('grid-modelos-param', app.marcaSelecionada, 'subtitulo-modelo-param', 'titulo-modelo-param');
        mostrarTela('tela-modelo-param');
    };

    // Voltar - fluxo diagnosticar
    document.getElementById('voltar-diag-1').onclick = () => mostrarTela('tela-principal');
    document.getElementById('voltar-diag-2').onclick = () => {
        renderGridMarcas('grid-marcas-diag', 'diag');
        mostrarTela('tela-marca-diag');
    };
    document.getElementById('voltar-digitar-erro').onclick = () => {
        renderGridModelos('grid-modelos-diag', app.marcaSelecionada, 'subtitulo-modelo-diag', 'titulo-modelo-diag');
        mostrarTela('tela-modelo-diag');
    };
    document.getElementById('voltar-resultado-erro').onclick = () => {
        document.getElementById('input-codigo-erro').value = '';
        mostrarTela('tela-digitar-erro');
    };

    // Buscar erro
    document.getElementById('btn-buscar-erro').onclick = buscarErro;

    // Enter no input de erro
    document.getElementById('input-codigo-erro').addEventListener('keypress', (e) => {
        if (e.key === 'Enter') buscarErro();
    });

    // ============================================================================
    // CALCULADORA DE DIMENSIONAMENTO
    // ============================================================================
    document.getElementById('btn-calcular').onclick = () => mostrarTela('tela-calculadora');
    document.getElementById('voltar-calculadora').onclick = () => mostrarTela('tela-principal');

    document.getElementById('btn-executar-calculo').onclick = () => {
        const potencia = parseFloat(document.getElementById('input-potencia').value);
        const unidade = document.getElementById('select-unidade').value;
        const tensao = parseFloat(document.getElementById('input-tensao').value);
        const fases = parseInt(document.getElementById('select-fase').value);

        if (!potencia || potencia <= 0 || !tensao || tensao <= 0) {
            alert('Preencha potência e tensão com valores válidos');
            return;
        }

        // Converter CV para kW se necessário
        let potenciaKw = unidade === 'cv' ? potencia * 0.736 : potencia;

        // Fatores típicos para motor de indução
        const cosFi = 0.85;
        const rendimento = 0.90;
        const raiz3 = Math.sqrt(3);

        // Corrente nominal: I = P / (√3 × V × cosφ × η) para trifásico
        //               I = P / (V × cosφ × η) para monofásico
        let correnteNominal;
        if (fases === 3) {
            correnteNominal = (potenciaKw * 1000) / (raiz3 * tensao * cosFi * rendimento);
        } else {
            correnteNominal = (potenciaKw * 1000) / (tensao * cosFi * rendimento);
        }

        // Corrente de partida estimada (DOL): 6x a 7x a corrente nominal
        const correntePartida = correnteNominal * 6.5;

        // Seção do cabo (mm²) - tabela simplificada baseada na corrente
        // Valores para instalação em tubo, temperatura ambiente até 30°C
        let secoes = [
            { corrente: 13, secao: '1,5' },
            { corrente: 19, secao: '2,5' },
            { corrente: 26, secao: '4' },
            { corrente: 34, secao: '6' },
            { corrente: 44, secao: '10' },
            { corrente: 59, secao: '16' },
            { corrente: 79, secao: '25' },
            { corrente: 99, secao: '35' },
            { corrente: 125, secao: '50' },
            { corrente: 155, secao: '70' },
            { corrente: 190, secao: '95' },
            { corrente: 225, secao: '120' },
            { corrente: 260, secao: '150' },
            { corrente: 305, secao: '185' },
            { corrente: 350, secao: '240' }
        ];

        let secaoCabo = '240+';
        for (let s of secoes) {
            if (correnteNominal <= s.corrente) {
                secaoCabo = s.secao;
                break;
            }
        }

        // Disjuntor termomagnético: 1,25x a 1,5x a corrente nominal (arredondado para valor comercial)
        let fatorDisjuntor = 1.25;
        let correnteDisjuntor = correnteNominal * fatorDisjuntor;
        let valoresDisjuntor = [6, 10, 16, 20, 25, 32, 40, 50, 63, 80, 100, 125, 160, 200, 250];
        let disjuntor = valoresDisjuntor[valoresDisjuntor.length - 1];
        for (let v of valoresDisjuntor) {
            if (correnteDisjuntor <= v) {
                disjuntor = v;
                break;
            }
        }

        // Contactor AC-3: 1x a 1,5x a corrente nominal (usando mesmo critério do disjuntor simplificado)
        let valoresContactor = [9, 12, 18, 25, 32, 40, 50, 65, 80, 95, 115, 150, 185, 225, 260, 300];
        let contactor = valoresContactor[valoresContactor.length - 1];
        for (let v of valoresContactor) {
            if (correnteNominal <= v) {
                contactor = v;
                break;
            }
        }

        // Exibir resultados
        document.getElementById('resultado-corrente').textContent = correnteNominal.toFixed(1) + ' A';
        document.getElementById('resultado-partida').textContent = correntePartida.toFixed(1) + ' A';
        document.getElementById('resultado-cabo').textContent = secaoCabo + ' mm²';
        document.getElementById('resultado-disjuntor').textContent = disjuntor + ' A';
        document.getElementById('resultado-contactor').textContent = contactor + ' A';

        document.getElementById('resultado-calculo').style.display = 'block';
    };
});

// ============================================================================
// INSTALAÇÃO PWA
// ============================================================================
let deferredPrompt;
window.addEventListener('beforeinstallprompt', (e) => {
    e.preventDefault();
    deferredPrompt = e;
});

// Service Worker
if ('serviceWorker' in navigator) {
    navigator.serviceWorker.register('sw.js')
        .then(reg => console.log('SW registrado:', reg.scope))
        .catch(err => console.log('Erro SW:', err));
}