# FitCasa — Treino em Casa (PWA parametrizável)

Aplicativo instalável de treino em casa com **perfis locais parametrizáveis**: cada pessoa tem a própria grade semanal, horário, nível, equipamentos e progresso — sem login e sem backend. Combina três modalidades por perfil — **Força em casa**, **Hyrox (adaptado)** e **Calistenia** — com spinning, recuperação ativa e treino livre.

## Como usar (perfis)

1. Na primeira abertura, crie seu perfil: nome, **modalidade** (Força em casa, Hyrox adaptado ou Calistenia), grade inicial da modalidade, nível e horário-alvo.
2. Para outra pessoa usar no mesmo aparelho, toque em **+ Perfil** e crie o perfil dela — ela pode usar outra modalidade. Troque de perfil no seletor "Quem vai treinar?".
3. Em **⚙ Configurar**, ajuste por perfil: modalidade, dias e qual treino em cada dia (só os modelos da modalidade), horário-alvo, duração alvo, descanso entre séries, nível, equipamentos (halteres, bike, barra fixa, paralelas, argolas, elásticos, corrida, remo/SkiErg, sled, wall ball ou só peso corporal), restrições (sem impacto, sem chão) e os ciclos do spinning intervalado. Trocar a modalidade carrega a grade sugerida dela e mantém progresso e histórico.
4. A abertura mostra o **próximo treino** do perfil ativo. Marque cada série nos círculos; o descanso começa sozinho (configurável) e avisa com som e vibração. Com vários timers rodando, alterne entre eles nas abas do dock ou pelos controles de faixa da notificação de mídia.
5. Para usar em outro celular, **⚙ Configurar → Exportar perfil (JSON)** e importe no outro aparelho. Isso também serve de backup: os dados ficam só no navegador do aparelho.

## Recursos

- Perfis locais múltiplos (criar, trocar, renomear, excluir), cada um com grade, progresso, histórico e treino livre próprios.
- Modelos de treino desacoplados dos dias da semana; abertura no próximo treino do perfil.
- Ciclo de 4 semanas a partir do início de cada perfil: adaptação, volume, progressão e semana leve (deload). Nível intermediário adiciona 1 série.
- Marcação por série com alvos grandes, registro opcional de repetições/carga e "última vez" por exercício.
- **Timers paralelos alternáveis:** cronômetro da sessão, descanso, exercício por tempo e spinning podem rodar ao mesmo tempo; o dock mostra abas com o tempo de cada um (▶ rodando / Ⅱ pausado) e tocar numa aba alterna o foco sem parar os outros. Dá para minimizar o dock para uma pílula flutuante.
- **Timer nas notificações, como música:** no Android/Chrome, com um timer ativo o FitCasa aparece na cortina de notificações e na tela bloqueada como um player (Media Session): título com o tempo restante, perfil + treino, e controles de pausar/continuar, parar, ±15 s e faixa anterior/próxima para alternar entre timers. Pode desligar em **⚙ Configurar → Mostrar timer nas notificações**. Em navegadores sem suporte (ex.: iOS Safari), o app funciona igual, só sem esse controle.
- Avisos com som (beep), vibração e notificação; tela mantida acordada durante o treino (Wake Lock, quando suportado).
- Concluir treino incompleto pede confirmação; dá para desfazer a conclusão e apagar itens do histórico.
- Biblioteca de exercícios com filtros, mapas musculares e técnica com busca curada (abre sem perder o estado do treino).
- **Modalidades por perfil:** Força em casa (Força A/B/C + spinning), Hyrox adaptado (base aeróbica, estações, simulado curto for time e força complementar) e Calistenia (empurrar, puxar, pernas/core, corpo inteiro e habilidades opcionais), cada uma com presets de grade próprios.
- **Só o compatível no plano:** próximo treino, grade e treino do dia mostram apenas exercícios da modalidade, com o equipamento, o nível e as restrições do perfil. O que não combina é substituído automaticamente por um equivalente compatível (marcado como "adaptado" nas estações Hyrox) ou sai da sessão — nada aparece bloqueado.
- **Catálogo inteiro no avulso:** biblioteca e treino livre listam todos os exercícios de todas as modalidades, com filtro por modalidade e um selo "✓ Compatível com seu perfil" ou "Fora do seu perfil: requer barra fixa" — sem impedir a escolha.
- **Hyrox em casa (adaptação honesta):** estações clássicas com alvos por nível e substituições pelo equipamento configurado — corrida ↔ bike/marcha, SkiErg → puxada alta com halteres, sled push/pull → agachamento/remada com carga, burpee broad jump → meio burpee sem salto, remo → remada com halteres/mochila, farmer's carry → mochila pesada, sandbag lunges → afundos com haltere, wall balls → agachamento com arremesso sem bola. Semana 4 é leve (~60% do volume). Não equivale à prova oficial.
- **Calistenia com progressões:** flexão inclinada → padrão → diamante/declinada, remada invertida/assistida → barra fixa, mergulho entre cadeiras → paralelas, agachamento → búlgaro → pistol assistido, dead bug → hollow hold → L-sit, pike push-up → handstand na parede. Sem barra/paralelas/argolas, o plano usa as alternativas com o que o perfil tem.
- Histórico e imagem de resumo registram a modalidade de cada treino; perfis antigos e importados sem modalidade entram como Força em casa.
- Progresso com sequência (streak), treinos feitos, barras por semana e histórico do plano.
- Compartilhar imagem de resumo da sessão (claro/escuro).
- PWA instalável, offline após a primeira visita, temas claro/escuro/sistema.
- Migração automática dos dados da versão anterior (chaves `treino-gio-2026-*`) para o primeiro perfil, sem perda.

## Publicar com GitHub Pages

1. No repositório, abra **Settings → Pages**.
2. Em **Build and deployment**, escolha **Deploy from a branch**.
3. Selecione a branch **main** e a pasta **/(root)** e salve.
4. A URL publicada é `https://giovannirobin23.github.io/treino-gio-2026/`.

## Instalar no celular

- **Android/Chrome:** menu ⋮ → **Instalar app** ou **Adicionar à tela inicial** (ou o botão "Instalar o FitCasa" dentro do app, quando aparecer).
- **iPhone/Safari:** Compartilhar → **Adicionar à Tela de Início**.

## Observações

- Os dados são salvos no armazenamento local do navegador, por perfil; não há sincronização entre dispositivos. Exporte o perfil para backup ou para outro celular.
- Os links de técnica abrem buscas curadas de demonstrações no YouTube, não vídeos específicos.
- O conteúdo é um guia geral de treino. Adapte os exercícios à sua condição e interrompa a atividade se houver dor aguda, tontura ou mal-estar.
