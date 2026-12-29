// Fonte única da página. Para atualizar, edite este arquivo e publique de novo.
// Séries: "8@7" = 8 reps em RPE 7. "20:8@7" = carga diferente da principal. "30s" e "40m" = tempo e distância.
// Letra no fim: E/D = lado, N/A = lombar neutra/arredondou.
// Este arquivo é PÚBLICO quando a página está no ar: não escreva nada de saúde, dieta ou medidas do corpo aqui.
window.DADOS = {
 "atualizado": "2026-12-29",
 "exercicios": {
  "supino": {"nome": "Supino no Smith", "dia": "A", "unidade": "kg", "tipo": "reps"},
  "desenvolvimento": {"nome": "Desenvolvimento com halteres", "dia": "A", "unidade": "kg por mão", "tipo": "reps"},
  "prancha": {"nome": "Prancha frontal", "dia": "A", "unidade": "s", "tipo": "tempo"},
  "peck-deck": {"nome": "Peck deck", "dia": "A", "unidade": "kg", "tipo": "reps"},
  "triceps": {"nome": "Tríceps na polia", "dia": "A", "unidade": "kg", "tipo": "reps"},
  "face-pull": {"nome": "Face pull", "dia": "A", "unidade": "kg", "tipo": "reps"},
  "rotacao-externa": {"nome": "Rotação externa no cabo", "dia": "A", "unidade": "kg", "tipo": "reps"},
  "agachamento": {"nome": "Agachamento no Smith", "dia": "B", "unidade": "kg por lado", "tipo": "reps"},
  "extensora": {"nome": "Cadeira extensora", "dia": "B", "unidade": "kg", "tipo": "reps"},
  "flexora-b": {"nome": "Cadeira flexora (dia B)", "dia": "B", "unidade": "kg", "tipo": "reps"},
  "step-up": {"nome": "Step-up com halteres", "dia": "B", "unidade": "kg por mão", "tipo": "reps"},
  "pallof": {"nome": "Pallof press", "dia": "B", "unidade": "kg", "tipo": "reps"},
  "panturrilha": {"nome": "Panturrilha com halteres", "dia": "BD", "unidade": "kg por mão", "tipo": "reps"},
  "panturrilha-anilha": {"nome": "Panturrilha com anilha", "dia": "BD", "unidade": "kg", "tipo": "reps"},
  "tibial": {"nome": "Tibial na parede", "dia": "B", "unidade": "reps", "tipo": "corpo"},
  "puxada": {"nome": "Puxada alta", "dia": "C", "unidade": "kg", "tipo": "reps"},
  "remada-baixa": {"nome": "Remada baixa", "dia": "C", "unidade": "kg", "tipo": "reps"},
  "remada-unilateral": {"nome": "Remada unilateral", "dia": "C", "unidade": "kg", "tipo": "reps"},
  "caminhada": {"nome": "Caminhada com carga", "dia": "C", "unidade": "kg", "tipo": "reps"},
  "crucifixo-inverso": {"nome": "Crucifixo inverso no peck deck", "dia": "C", "unidade": "kg", "tipo": "reps"},
  "rosca": {"nome": "Rosca direta", "dia": "C", "unidade": "kg", "tipo": "reps"},
  "elevacao-lateral": {"nome": "Elevação lateral", "dia": "C", "unidade": "kg por mão", "tipo": "reps"},
  "terra": {"nome": "Terra romeno com halteres", "dia": "D", "unidade": "kg por mão", "tipo": "reps"},
  "ponte": {"nome": "Ponte de glúteo", "dia": "D", "unidade": "kg", "tipo": "reps"},
  "flexora-d": {"nome": "Cadeira flexora (dia D)", "dia": "D", "unidade": "kg", "tipo": "reps"},
  "prancha-lateral": {"nome": "Prancha lateral completa", "dia": "D", "unidade": "s", "tipo": "tempo"},
  "abdutora": {"nome": "Cadeira abdutora", "dia": "D", "unidade": "kg", "tipo": "reps"},
  "adutora": {"nome": "Cadeira adutora", "dia": "D", "unidade": "kg", "tipo": "reps"}
 },
 "plano": {
  "ciclo": 13,
  "estrutura": "A – B – folga – C – D – corrida",
  "regras": [
   "A série termina no RPE alvo. O máximo de reps é limite, não meta.",
   "Acessórios têm 2 séries, nem uma a mais. Elevação lateral em 5 kg e rosca em 2 séries.",
   "Pranchas e caminhada na posição do plano, logo depois dos compostos.",
   "Fechou = todas as séries no máximo de reps, com a última até meio ponto acima do teto. Só aí a carga sobe.",
   "Nunca suba carga e amplitude na mesma sessão. Uma subida de carga de ombro por ciclo; neste, o face pull.",
   "Terra romeno com N ou A em cada série.",
   "Manter carga e volume neste ciclo conta como sucesso.",
   "Sessão curta: os três primeiros exercícios em 2 séries, com descanso cheio, mais a prancha ou a caminhada. O resto cai.",
   "Cargas possíveis: Smith de 1 em 1 kg por lado, máquinas de 5 em 5, halteres de 12, 14, 16, 18, 20 e 22."
  ],
  "corrida": [
   "Retomada: 3 km a 6:15/km ou mais lento, em ritmo de conversa, caminhando quando precisar.",
   "Metrônomo em 170, com passada mais curta, perto de 0,95 m. Anote a cadência em toda corrida.",
   "No dia seguinte ao D, antes do A. Nada nas 48 h antes de B ou D.",
   "Distância e ritmo não sobem juntos. A distância só sobe depois de duas a três semanas regulares.",
   "Esteira é o plano B de chuva."
  ],
  "dias": {
   "A": {"titulo": "Empurrar", "curto": "Empurrar", "foco": "Peito, ombro, tríceps, manguito", "min": 48, "aquecimento": "Bird dog 2×8 cada lado, com pausa de 2 s. Rotação externa no cabo com carga mínima 2×15. Circundução escapular sem carga.", "itens": [
    {"ex": "supino", "carga": 33, "cargaTxt": "33 kg", "series": 3, "dose": "3×6, até RPE 7", "descanso": 180, "nota": "Mesma carga, menos reps. O caminho em 33 kg: 3×6, depois 3×7, depois 3×8, um passo por ciclo, sempre que o anterior fechar. Se a sexta já passar de RPE 7, para na quinta. Banco plano, pare três dedos antes da extensão total.", "acessorio": false},
    {"ex": "desenvolvimento", "carga": 16, "cargaTxt": "16 kg por mão", "series": 3, "dose": "3× até RPE 7, máx 8", "descanso": 120, "nota": "Segura. Saiu 10/8/6: a primeira série gastou as outras. O alvo é 8/8/8. Encosto a 80–85°, sem travar o cotovelo, sem descer abaixo da orelha.", "acessorio": false},
    {"ex": "prancha", "carga": null, "cargaTxt": "60 s", "series": 3, "dose": "3×60 s, nesta posição, não no fim", "descanso": 45, "nota": "Fechou no ciclo 12. Mantém. Lombar neutra até o fim.", "acessorio": false, "alvo": 60},
    {"ex": "peck-deck", "carga": 20, "cargaTxt": "20 kg", "series": 2, "dose": "2× até RPE 7, máx 12 · pausa 3 s fechado", "descanso": 120, "nota": "Saiu 15/9, então o descanso sobe para 2 min e o máximo desce para 12. As mãos não passam da linha do tronco.", "acessorio": true},
    {"ex": "triceps", "carga": 45, "cargaTxt": "45 kg", "series": 2, "dose": "2× até RPE 7, máx 15", "descanso": 90, "nota": "Fechou 2×12. Progride em reps até 15 antes de ir a 50. Cotovelo fixo, sem hiperextender.", "acessorio": true},
    {"ex": "face-pull", "carga": 20, "cargaTxt": "20 kg", "series": 2, "dose": "2× até RPE 6, máx 12 · pausa 3 s", "descanso": 60, "nota": "Subiu: fechou 2×18 em 15. Se a primeira série passar de RPE 6, volta a 15 na hora.", "acessorio": true},
    {"ex": "rotacao-externa", "carga": 5, "cargaTxt": "5 kg", "series": 2, "dose": "2× cada lado até RPE 7, máx 15 · pausa 2 s", "descanso": 60, "nota": "A esquerda começa e define as reps; a direita iguala. Anote as duas séries de cada lado.", "acessorio": true, "lados": true}
   ]},
   "B": {"titulo": "Pernas · joelho", "curto": "Joelho", "foco": "Quadríceps, posterior, panturrilha, tibial", "min": 50, "aquecimento": "Bird dog 2×8 cada lado. Cadeira abdutora leve 2×15. 20 agachamentos sem carga em amplitude parcial.", "itens": [
    {"ex": "agachamento", "carga": 32, "cargaTxt": "32 kg por lado", "series": 3, "dose": "3× até RPE 7, máx 8", "descanso": 180, "nota": "Subiu: 8/8/8 em 31. Lombar neutra, sem travar o joelho no topo.", "acessorio": false},
    {"ex": "extensora", "carga": 55, "cargaTxt": "55 kg", "series": 3, "dose": "3× até RPE 8, máx 15", "descanso": 90, "nota": "Segura; saiu 15/14/12. Pare 10–15° antes da extensão completa.", "acessorio": false},
    {"ex": "flexora-b", "carga": 50, "cargaTxt": "50 kg", "series": 3, "dose": "3× até RPE 8, máx 12 · excêntrica 3 s", "descanso": 90, "nota": "Segura; saiu 12/12/10.", "acessorio": false},
    {"ex": "step-up", "carga": 10, "cargaTxt": "10 kg por mão", "series": 3, "dose": "3× até RPE 7, máx 10", "descanso": 90, "nota": "Primeiro a terceira série, depois mais reps, depois carga. Anote o RPE e o que limitou: perna ou pegada. Degrau de no máximo 20 cm.", "acessorio": false},
    {"ex": "pallof", "carga": 15, "cargaTxt": "15 kg", "series": 2, "dose": "2×12 cada lado · pausa 3 s", "descanso": 45, "nota": "Segura. Tronco parado. Anote o RPE e se a pausa de 3 s foi feita.", "acessorio": false},
    {"ex": "panturrilha", "carga": 22, "cargaTxt": "22 kg por mão", "series": 2, "dose": "2× até RPE 7, máx 15", "descanso": 60, "nota": "Subiu. É o halter mais pesado; o próximo passo é unilateral, com a outra mão na parede.", "acessorio": true},
    {"ex": "tibial", "carga": null, "cargaTxt": "peso do corpo", "series": 2, "dose": "2× até RPE 7, máx 20 · excêntrica 3 s", "descanso": 45, "nota": "Mesma distância da parede. Anote o RPE para decidir se afasta mais.", "acessorio": true}
   ]},
   "C": {"titulo": "Puxar", "curto": "Puxar", "foco": "Dorsal, romboides, deltoide, bíceps, pegada", "min": 48, "aquecimento": "Bird dog 2×8 cada lado. Rotação externa no cabo com carga mínima 2×15. Puxada alta leve 1×15.", "aviso": "No dia seguinte ao B, faça a versão curta: itens 1 a 4, com puxada e remadas em 2 séries.", "itens": [
    {"ex": "puxada", "carga": 55, "cargaTxt": "55 kg", "series": 3, "dose": "3× até RPE 8, entre 8 e 10 reps", "descanso": 150, "nota": "Segura; saiu 10/8/8. No topo, não deixe o ombro pendurar na articulação.", "acessorio": false},
    {"ex": "remada-baixa", "carga": 55, "cargaTxt": "55 kg", "series": 3, "dose": "3× até RPE 8, máx 8", "descanso": 150, "nota": "Segura, com máximo de 8. Se a terceira passar de RPE 8 de novo, volta a 50. Tronco parado, sem embalo com a lombar.", "acessorio": false},
    {"ex": "remada-unilateral", "carga": 16, "cargaTxt": "16 kg", "series": 2, "dose": "2× cada lado até RPE 8, máx 10", "descanso": 90, "nota": "Começa pela esquerda; a direita iguala. Sobe para 18 quando a esquerda fizer 10@7 nas duas séries. Anote os lados separados.", "acessorio": false, "lados": true},
    {"ex": "caminhada", "carga": 16, "cargaTxt": "16 kg", "series": 2, "dose": "2×40 m, um percurso com cada mão", "descanso": 60, "nota": "Passou de três para dois percursos, para os lados trabalharem igual. Anote o RPE para decidir a subida a 18.", "acessorio": false, "alvo": 40},
    {"ex": "crucifixo-inverso", "carga": 10, "cargaTxt": "10 kg", "series": 2, "dose": "2× até RPE 7, máx 15 · pausa 2 s aberto", "descanso": 60, "nota": "Fechou 2×15, mas o próximo pino é 15 kg. Antes dele, pausa de 2 s com os braços abertos na linha do ombro.", "acessorio": true},
    {"ex": "rosca", "carga": 8, "cargaTxt": "8 kg", "series": 2, "dose": "2 séries até RPE 7, máx 12", "descanso": 60, "nota": "Subiu. Duas séries bastam.", "acessorio": true},
    {"ex": "elevacao-lateral", "carga": 5, "cargaTxt": "5 kg por mão", "series": 2, "dose": "2× até RPE 6, máx 15 · por último", "descanso": 60, "nota": "5 kg, não 6: em 6 passou do teto de novo.", "acessorio": true}
   ]},
   "D": {"titulo": "Pernas · quadril", "curto": "Quadril", "foco": "Glúteo, posterior, abdutores, adutores", "min": 48, "aquecimento": "Bird dog 2×8 cada lado. Mobilidade de quadril sem carga. Terra romeno com halteres leves 1×10.", "itens": [
    {"ex": "terra", "carga": 18, "cargaTxt": "18 kg por mão", "series": 3, "dose": "3× até RPE 7, máx 10", "descanso": 120, "nota": "Segura; saiu 8/10/8 e sem a letra da lombar. Marque cada série: N neutra, A arredondou. Sem a letra, a carga não sobe. Arredondou, encerra e volta a 16.", "acessorio": false, "lombar": true},
    {"ex": "ponte", "carga": 25, "cargaTxt": "25 kg", "series": 3, "dose": "3× até RPE 7, máx 12 · pausa 3 s", "descanso": 90, "nota": "Subiu: 12/12/12 em 24. Monta com 20 + 5. Apoie a carga na dobra do quadril.", "acessorio": false},
    {"ex": "flexora-d", "carga": 45, "cargaTxt": "45 kg", "series": 3, "dose": "3× até RPE 7, máx 12 · excêntrica 4 s", "descanso": 90, "nota": "Fechou, mas segura: fica abaixo do dia B, que ainda não fechou 50.", "acessorio": false},
    {"ex": "prancha-lateral", "carga": null, "cargaTxt": "30 s", "series": 2, "dose": "2×30 s cada lado, nesta posição, não no fim", "descanso": 45, "nota": "Fechou no ciclo 12. Mantém. Escápula do braço de apoio ativa.", "acessorio": false, "alvo": 30},
    {"ex": "abdutora", "carga": 60, "cargaTxt": "60 kg", "series": 2, "dose": "2× até RPE 7, máx 15 · tronco inclinado", "descanso": 90, "nota": "Agora sobe: fechou 2×15 em 55.", "acessorio": true},
    {"ex": "adutora", "carga": 10, "cargaTxt": "10 kg", "series": 2, "dose": "2× até RPE 6, máx 10 · pausa 2 s", "descanso": 60, "nota": "Subiu. Como a carga dobra, reps e pausa descem. Amplitude curta: as pernas não começam muito abertas. Qualquer incômodo, volta a 5.", "acessorio": true},
    {"ex": "panturrilha", "carga": 22, "cargaTxt": "22 kg por mão", "series": 2, "dose": "2× até RPE 7, máx 15", "descanso": 60, "nota": "Mesma progressão do dia B. Duas séries.", "acessorio": true}
   ]}
  }
 },
 "ciclos": [
  {"n": 1, "periodo": "21/09 a 24/09", "sessoes": [
   {"dia": "A", "data": "2026-09-21", "obs": "39 min. Escada feita.", "itens": [
     {"ex": "supino", "carga": 15, "series": "5:10@2 10:10@4 10@6", "obs": "Em rampa: só a última série foi de trabalho."},
     {"ex": "desenvolvimento", "carga": 6, "series": "10@4-5 10@5 10@5"},
     {"ex": "peck-deck", "carga": 20, "series": "13@7 12@7 12@8"},
     {"ex": "triceps", "carga": 30, "series": "12@6 12@6-7 12@7-8"},
     {"ex": "face-pull", "carga": 20, "series": "15:15@4 15@6 15@6-7"},
     {"ex": "prancha", "carga": null, "series": "30s 30s 30s"}
   ]},
   {"dia": "B", "data": null, "obs": "39 min.", "itens": [
     {"ex": "agachamento", "carga": 15, "series": "10:8@5-6 10:8@5-6 8@6-7", "obs": "Em rampa."},
     {"ex": "extensora", "carga": 35, "series": "30:15@6 15@7 14@7"},
     {"ex": "flexora-b", "carga": 40, "series": "35:12@5 12@7 10@7-8"},
     {"ex": "step-up", "carga": 0, "series": "10 10", "obs": "Peso do corpo, 10 por lado."},
     {"ex": "panturrilha-anilha", "carga": 10, "series": "15@6-7 15@7 15@7-8"},
     {"ex": "pallof", "carga": 15, "series": "10@7 10@7-8"}
   ]},
   {"dia": "C", "data": null, "obs": "41 min.", "itens": [
     {"ex": "puxada", "carga": 40, "series": "35:10@5 10@6-7 10@7"},
     {"ex": "remada-baixa", "carga": 40, "series": "10@6 10@7 10@7-8"},
     {"ex": "remada-unilateral", "carga": 16, "series": "10@7 10@8D 9@9E 8@8D 8@9E"},
     {"ex": "rosca", "carga": 7, "series": "8:10@7-8 12@8 9@8-9"},
     {"ex": "elevacao-lateral", "carga": 5, "series": "6:12@8-9 13@9 12@9"},
     {"ex": "caminhada", "carga": 14, "series": "", "obs": "Feita, sem distância anotada."}
   ]},
   {"dia": "D", "data": "2026-09-24", "obs": "Sessão adaptada. Escada feita.", "itens": [
     {"ex": "flexora-d", "carga": 35, "series": "10 10 10"},
     {"ex": "abdutora", "carga": 35, "series": "12 12 12"},
     {"ex": "panturrilha-anilha", "carga": 10, "series": "10 10 10"},
     {"ex": "prancha-lateral", "carga": null, "series": "20s 20s"}
   ]}
  ]},
  {"n": 2, "periodo": "até 06/10, datas aproximadas", "sessoes": [
   {"dia": "A", "data": null, "obs": "", "itens": [
     {"ex": "supino", "carga": 20, "series": "8@6-7 8@6-7 8@6-7"},
     {"ex": "desenvolvimento", "carga": 8, "series": "10@6 12@6-7 12@7"},
     {"ex": "peck-deck", "carga": 20, "series": "15@6 14@7 10@8-9", "obs": "Uma série acima do plano."},
     {"ex": "triceps", "carga": 30, "series": "12@6-7 12@7 12@8-9"},
     {"ex": "face-pull", "carga": 20, "series": "15@5-6 15@6-7 15@7"},
     {"ex": "prancha", "carga": null, "series": "40s 40s 40s"}
   ]},
   {"dia": "B", "data": null, "obs": "Escada feita.", "itens": [
     {"ex": "agachamento", "carga": 20, "series": "8@7 8@7 8@7-8"},
     {"ex": "extensora", "carga": 40, "series": "12@6 13@7 13@7"},
     {"ex": "flexora-b", "carga": 40, "series": "12@6 12@7 12@8"},
     {"ex": "step-up", "carga": 0, "series": "10 10", "obs": "Peso do corpo."},
     {"ex": "panturrilha-anilha", "carga": 20, "series": "12@7 12@7 12@7"},
     {"ex": "pallof", "carga": 15, "series": "12@7 12@7"}
   ]},
   {"dia": "C", "data": null, "obs": "Escada feita.", "itens": [
     {"ex": "puxada", "carga": 40, "series": "10@5-6 10@6 10@7"},
     {"ex": "remada-baixa", "carga": 45, "series": "10@6-7 10@7-8 8@7-8"},
     {"ex": "remada-unilateral", "carga": 16, "series": "10@8 8@8-9", "obs": "Mesmas reps dos dois lados; a esquerda define."},
     {"ex": "elevacao-lateral", "carga": 5, "series": "15@6 15@6-7 15@7"},
     {"ex": "rosca", "carga": 6, "series": "12@6 12@7 12@7-8"},
     {"ex": "caminhada", "carga": 16, "series": "30m 30m 30m"}
   ]},
   {"dia": "D", "data": null, "obs": "Terra romeno com um kettlebell de 16 kg à frente: não saiu direito e não conta.", "itens": [
     {"ex": "ponte", "carga": 10, "series": "10 10 10", "obs": "Com caneleira."},
     {"ex": "flexora-d", "carga": 35, "series": "12@5 12@6 12@6-7"},
     {"ex": "abdutora", "carga": 35, "series": "12@7 15@8 15@7", "obs": "As duas primeiras encostado, a última com o tronco inclinado."},
     {"ex": "panturrilha-anilha", "carga": 20, "series": "12@6 12@6 12@6"},
     {"ex": "prancha-lateral", "carga": null, "series": "20s 20s"}
   ]}
  ]},
  {"n": 3, "periodo": "até 13/10, datas aproximadas", "sessoes": [
   {"dia": "A", "data": null, "obs": "", "itens": [
     {"ex": "supino", "carga": 22, "series": "8@6 8@6-7 9@6-7"},
     {"ex": "desenvolvimento", "carga": 8, "series": "12@6 12@6-7 12@6-7"},
     {"ex": "peck-deck", "carga": 20, "series": "15@7 12@7"},
     {"ex": "triceps", "carga": 35, "series": "12@7 12@7-8 12@8"},
     {"ex": "face-pull", "carga": 20, "series": "15:15@4 15@5 15@5-6"},
     {"ex": "prancha", "carga": null, "series": "45s 45s 45s"}
   ]},
   {"dia": "B", "data": null, "obs": "", "itens": [
     {"ex": "agachamento", "carga": 20, "series": "9@6 8@6-7 8@7"},
     {"ex": "extensora", "carga": 45, "series": "14@6-7 14@7 13@7"},
     {"ex": "flexora-b", "carga": 40, "series": "12@6 12@7 11@7"},
     {"ex": "step-up", "carga": 0, "series": "8 10", "obs": "Peso do corpo. As 8 reps foram erro de contagem."},
     {"ex": "panturrilha-anilha", "carga": 20, "series": "12@5-6 12@6 12@6"},
     {"ex": "pallof", "carga": 15, "series": "12 12"}
   ]},
   {"dia": "C", "data": null, "obs": "", "itens": [
     {"ex": "puxada", "carga": 45, "series": "10@6-7 10@7 10@7-8"},
     {"ex": "remada-baixa", "carga": 45, "series": "10@7 10@7-8 8@7-8"},
     {"ex": "remada-unilateral", "carga": 16, "series": "10@7-8 8@7-8", "obs": "Mesmo limite nos dois lados."},
     {"ex": "elevacao-lateral", "carga": 5, "series": "15@5 15@6 15@6-7"},
     {"ex": "rosca", "carga": 8, "series": "12@7 10@7-8 7:8@8"},
     {"ex": "caminhada", "carga": 16, "series": "30m 30m 30m"}
   ]},
   {"dia": "D", "data": null, "obs": "", "itens": [
     {"ex": "terra", "carga": 10, "series": "10@5 12@6 10@5-6", "obs": "Com anilhas, uma em cada mão."},
     {"ex": "ponte", "carga": 10, "series": "12@5 12@5-6 12@5-6"},
     {"ex": "flexora-d", "carga": 40, "series": "12@5-6 12@5-6 12@6"},
     {"ex": "abdutora", "carga": 40, "series": "35:15@5-6 15@6-7"},
     {"ex": "panturrilha-anilha", "carga": 20, "series": "12@6 12@6 12@6"},
     {"ex": "prancha-lateral", "carga": null, "series": "25s 25s"}
   ]}
  ]},
  {"n": 4, "periodo": "14/10 a 18/10", "sessoes": [
   {"dia": "A", "data": "2026-10-14", "obs": "", "itens": [
     {"ex": "supino", "carga": 25, "series": "8@6-7 8@7 8@7"},
     {"ex": "desenvolvimento", "carga": 12, "series": "10@6 10@6-7 10@6-7"},
     {"ex": "peck-deck", "carga": 20, "series": "15@6-7 15@7-8"},
     {"ex": "triceps", "carga": 35, "series": "12@6 12@6-7 12@7"},
     {"ex": "face-pull", "carga": 15, "series": "15@5-6 15@5-6 15@6"},
     {"ex": "prancha", "carga": null, "series": "45s 45s 45s"}
   ]},
   {"dia": "B", "data": "2026-10-15", "obs": "", "itens": [
     {"ex": "agachamento", "carga": 23, "series": "8@6-7 8@6-7 8@7"},
     {"ex": "extensora", "carga": 45, "series": "12@5-6 15@7 14@8-9"},
     {"ex": "flexora-b", "carga": 40, "series": "12@6 12@7 12@7-8"},
     {"ex": "step-up", "carga": 5, "series": "12@5 12@5-6"},
     {"ex": "panturrilha-anilha", "carga": 20, "series": "12@6-7 12@6-7 12@6-7"},
     {"ex": "pallof", "carga": 15, "series": "12@6 12@6"}
   ]},
   {"dia": "C", "data": "2026-10-16", "obs": "Terceiro dia seguido de treino.", "itens": [
     {"ex": "remada-unilateral", "carga": 16, "series": "10@6-7E 10@7D 10@7E 10@7-8D", "obs": "Feita primeiro: a puxada estava ocupada."},
     {"ex": "elevacao-lateral", "carga": 5, "series": "15@5-6 15@6 15@6-7"},
     {"ex": "puxada", "carga": 45, "series": "10@6 10@6-7 10@7-8"},
     {"ex": "remada-baixa", "carga": 45, "series": "10@6-7 10@7-8 10@7-8"},
     {"ex": "rosca", "carga": 8, "series": "12@8-9 8@9 6:12@9"},
     {"ex": "caminhada", "carga": 16, "series": "30m 30m 30m"}
   ]},
   {"dia": "D", "data": "2026-10-18", "obs": "Corrida na véspera.", "itens": [
     {"ex": "terra", "carga": 12, "series": "10@7 10@7 10@7-8"},
     {"ex": "ponte", "carga": 15, "series": "12@7-8 12@7-8 12@7-8"},
     {"ex": "flexora-d", "carga": 40, "series": "12@6 12@6-7 12@7"},
     {"ex": "abdutora", "carga": 40, "series": "15@5-6 15@7 15@8"},
     {"ex": "panturrilha-anilha", "carga": 20, "series": "12@6 12@6 12@6"},
     {"ex": "prancha-lateral", "carga": null, "series": "25s 25s"}
   ]}
  ]},
  {"n": 5, "periodo": "20/10 a 26/10", "sessoes": [
   {"dia": "A", "data": "2026-10-20", "obs": "", "itens": [
     {"ex": "supino", "carga": 26, "series": "8@6 8@6 8@6-7"},
     {"ex": "desenvolvimento", "carga": 12, "series": "12@6 12@6-7 12@7"},
     {"ex": "peck-deck", "carga": 20, "series": "15@7 15@7-8"},
     {"ex": "triceps", "carga": 35, "series": "15@6 15@7-8 10@8-9"},
     {"ex": "face-pull", "carga": 15, "series": "15@4-5 15@5-6 15@5-6"},
     {"ex": "prancha", "carga": null, "series": "50s 50s 50s"}
   ]},
   {"dia": "B", "data": "2026-10-21", "obs": "", "itens": [
     {"ex": "agachamento", "carga": 24, "series": "8@7 8@7 8@7-8"},
     {"ex": "extensora", "carga": 45, "series": "15@6 15@7 14@7-8"},
     {"ex": "flexora-b", "carga": 45, "series": "12@6 12@7 12@8"},
     {"ex": "step-up", "carga": 8, "series": "12@6-7 12@7"},
     {"ex": "panturrilha-anilha", "carga": 20, "series": "15@6 15@6-7 15@7"},
     {"ex": "pallof", "carga": 15, "series": "10 10"}
   ]},
   {"dia": "C", "data": "2026-10-22", "obs": "", "itens": [
     {"ex": "puxada", "carga": 45, "series": "10@5-6 10@6 10@7"},
     {"ex": "remada-baixa", "carga": 45, "series": "10@5-6 10@6-7 10@7-8"},
     {"ex": "remada-unilateral", "carga": 16, "series": "10@6-7E 10@7D 10@6-7E 10@7-8D"},
     {"ex": "rosca", "carga": 7, "series": "12@6-7 10@7 6:11@7-8"},
     {"ex": "elevacao-lateral", "carga": 5, "series": "15@6 15@6-7 15@7"},
     {"ex": "caminhada", "carga": null, "series": "", "obs": "Feita, sem carga nem distância anotadas."}
   ]},
   {"dia": "D", "data": "2026-10-26", "obs": "", "itens": [
     {"ex": "terra", "carga": 10, "series": "10@5 10@6 10@6", "obs": "Halteres de 12 estavam ocupados."},
     {"ex": "ponte", "carga": 16, "series": "12@6 12@7 12@7-8"},
     {"ex": "flexora-d", "carga": 40, "series": "12@5 12@5-6 12@6"},
     {"ex": "abdutora", "carga": 40, "series": "15@6 15@6-7 15@7"},
     {"ex": "panturrilha-anilha", "carga": 20, "series": "15@5 15@5-6 15@6-7"},
     {"ex": "prancha-lateral", "carga": null, "series": "30s 30s"}
   ]}
  ]},
  {"n": 6, "periodo": "27/10 a 03/11", "sessoes": [
   {"dia": "A", "data": "2026-10-27", "obs": "", "itens": [
     {"ex": "supino", "carga": 27, "series": "8@7 8@7-8 8@7-8"},
     {"ex": "desenvolvimento", "carga": 12, "series": "12@5-6 12@6-7 12@7"},
     {"ex": "peck-deck", "carga": 20, "series": "15@6-7 15@7"},
     {"ex": "triceps", "carga": 35, "series": "15@6-7 15@7 15@8"},
     {"ex": "face-pull", "carga": 15, "series": "15@5 15@5-6 15@5-6"},
     {"ex": "prancha", "carga": null, "series": "50s 50s 50s"}
   ]},
   {"dia": "B", "data": "2026-10-29", "obs": "", "itens": [
     {"ex": "agachamento", "carga": 24, "series": "8@5-6 8@6 8@6-7"},
     {"ex": "extensora", "carga": 45, "series": "15@6-7 15@7-8 12@8-9"},
     {"ex": "flexora-b", "carga": 45, "series": "12@6-7 12@7 11@8"},
     {"ex": "step-up", "carga": 8, "series": "12@6 12@6 12@6"},
     {"ex": "panturrilha-anilha", "carga": 20, "series": "15@5 15@5-6 15@6"},
     {"ex": "pallof", "carga": 15, "series": "12 12"}
   ]},
   {"dia": "C", "data": "2026-11-01", "obs": "", "itens": [
     {"ex": "puxada", "carga": 50, "series": "10@7 8@7 8@7-8"},
     {"ex": "remada-baixa", "carga": 45, "series": "10@6-7 10@7 10@7-8"},
     {"ex": "remada-unilateral", "carga": 16, "series": "10@8D 10@8E 10@8-9E 10@8D"},
     {"ex": "rosca", "carga": 6, "series": "12@6 12@6-7 12@7"},
     {"ex": "elevacao-lateral", "carga": 5, "series": "15@5-6 15@6 15@6-7"},
     {"ex": "caminhada", "carga": 16, "series": "30m 30m 30m"}
   ]},
   {"dia": "D", "data": "2026-11-03", "obs": "", "itens": [
     {"ex": "terra", "carga": 12, "series": "12@6 10@6 10@6-7"},
     {"ex": "ponte", "carga": 16, "series": "12@6 12@7 12@7"},
     {"ex": "flexora-d", "carga": 40, "series": "12@5-6 12@6-7 12@7"},
     {"ex": "abdutora", "carga": 45, "series": "15@7 15@7 15@7-8"},
     {"ex": "panturrilha-anilha", "carga": 20, "series": "15@4-5 15@5 15@5-6"},
     {"ex": "prancha-lateral", "carga": null, "series": "30s 30s"}
   ]}
  ]},
  {"n": 7, "periodo": "04/11 a 10/11", "sessoes": [
   {"dia": "A", "data": "2026-11-04", "obs": "", "itens": [
     {"ex": "supino", "carga": 27, "series": "8@7 8@7 8@7-8"},
     {"ex": "desenvolvimento", "carga": 14, "series": "10@6-7 10@7 10@7-8"},
     {"ex": "peck-deck", "carga": 20, "series": "15@7-8 11@7"},
     {"ex": "triceps", "carga": 40, "series": "12@5-6 12@7 10@7"},
     {"ex": "face-pull", "carga": 15, "series": "15@<5 15@6 15@5-6"},
     {"ex": "rotacao-externa", "carga": 5, "series": "15@<5 15@4-5 15@6", "obs": "Exercício novo."},
     {"ex": "prancha", "carga": null, "series": "60s 50s 50s"}
   ]},
   {"dia": "B", "data": "2026-11-05", "obs": "", "itens": [
     {"ex": "agachamento", "carga": 35, "series": "25:8@6 8@7 8@7-8", "obs": "Os 35 foram a anilha de quem revezava; o plano era 25."},
     {"ex": "extensora", "carga": 45, "series": "15@6 15@7 15@8"},
     {"ex": "flexora-b", "carga": 45, "series": "12@5-6 12@6-7 12@7-8"},
     {"ex": "step-up", "carga": 10, "series": "12@6-7 12@6-7 12@6-7", "obs": "A pegada cansa antes da perna."},
     {"ex": "panturrilha-anilha", "carga": 20, "series": "20@6 20@6 20@6-7"},
     {"ex": "tibial", "carga": null, "series": "20@<5 20@5 20@5", "obs": "Exercício novo."},
     {"ex": "pallof", "carga": 15, "series": "12 12"}
   ]},
   {"dia": "C", "data": "2026-11-06", "obs": "Sem a folga prevista. Caminhada não feita.", "itens": [
     {"ex": "puxada", "carga": 50, "series": "10@6-7 10@7-8 8@8"},
     {"ex": "remada-baixa", "carga": 45, "series": "10@6-7 10@7 10@7-8"},
     {"ex": "remada-unilateral", "carga": 16, "series": "10@7D 10@7-8E 10@8E 10@7-8D"},
     {"ex": "crucifixo-inverso", "carga": 10, "series": "15@6 15@6-7 14@7", "obs": "Exercício novo."},
     {"ex": "rosca", "carga": 6, "series": "12@5 12@6 12@7"},
     {"ex": "elevacao-lateral", "carga": 5, "series": "15@6 15@7 11@6"}
   ]},
   {"dia": "D", "data": "2026-11-09", "obs": "", "itens": [
     {"ex": "terra", "carga": 12, "series": "10@6 10@7 10@7"},
     {"ex": "ponte", "carga": 16, "series": "12@4 12@5 12@5-6"},
     {"ex": "flexora-d", "carga": 40, "series": "12@6 12@6-7 12@7"},
     {"ex": "abdutora", "carga": 45, "series": "15@5-6 15@6 15@6-7"},
     {"ex": "adutora", "carga": 5, "series": "10@<5 10@<5 10@<5", "obs": "Exercício novo. As séries foram anotadas sem o nome do exercício."},
     {"ex": "panturrilha-anilha", "carga": 20, "series": "20@6-7 20@6-7 20@6-7"},
     {"ex": "prancha-lateral", "carga": null, "series": "30s 30s"}
   ]}
  ]},
  {"n": 8, "periodo": "11/11 a 17/11", "sessoes": [
   {"dia": "A", "data": "2026-11-11", "obs": "", "itens": [
     {"ex": "supino", "carga": 29, "series": "8@7 8@8 8@8"},
     {"ex": "desenvolvimento", "carga": 14, "series": "12@7 10@7 10@7"},
     {"ex": "prancha", "carga": null, "series": "60s 60s 60s"},
     {"ex": "peck-deck", "carga": 20, "series": "15@6-7 15@7"},
     {"ex": "triceps", "carga": 40, "series": "12@5-6 12@7 11@7"},
     {"ex": "face-pull", "carga": 15, "series": "15@5 15@5-6 15@6"},
     {"ex": "rotacao-externa", "carga": 5, "series": "15@5 14@6-7", "obs": "A primeira série foi sem a pausa de 2 s."}
   ]},
   {"dia": "B", "data": "2026-11-13", "obs": "Sessão curta, só os três primeiros.", "itens": [
     {"ex": "agachamento", "carga": 30, "series": "8@7 8@7-8 8@8", "obs": "Foi difícil."},
     {"ex": "extensora", "carga": 50, "series": "15@7-8 13@8 12@8"},
     {"ex": "flexora-b", "carga": 50, "series": "12@6-7 11@8 9@9"}
   ]},
   {"dia": "C", "data": "2026-11-15", "obs": "", "itens": [
     {"ex": "puxada", "carga": 50, "series": "10@6-7 10@8 8@8"},
     {"ex": "remada-baixa", "carga": 50, "series": "10@7-8 10@8 8@8"},
     {"ex": "remada-unilateral", "carga": 16, "series": "10@7-8E 10@8D 10@8-9E 10@9D"},
     {"ex": "crucifixo-inverso", "carga": 10, "series": "15@7 15@7-8 14@7"},
     {"ex": "rosca", "carga": 7, "series": "12@6 12@7 10@8"},
     {"ex": "elevacao-lateral", "carga": 5, "series": "15@5-6 15@5-6 15@5-6"},
     {"ex": "caminhada", "carga": 16, "series": "", "obs": "Feita, sem distância anotada."}
   ]},
   {"dia": "D", "data": "2026-11-17", "obs": "", "itens": [
     {"ex": "terra", "carga": 12, "series": "10@6 10@6-7 10@7"},
     {"ex": "ponte", "carga": 20, "series": "12@6 12@7 12@7-8"},
     {"ex": "flexora-d", "carga": 45, "series": "12@6 12@7 12@8"},
     {"ex": "abdutora", "carga": 50, "series": "15@6 15@7 15@8"},
     {"ex": "adutora", "carga": 5, "series": "15@<5 15@6 15@6-7"},
     {"ex": "panturrilha", "carga": 12, "series": "20@6 20@6-7 20@7"},
     {"ex": "prancha-lateral", "carga": null, "series": "40s 40s"}
   ]}
  ]},
  {"n": 9, "periodo": "19/11 a 24/11", "sessoes": [
   {"dia": "A", "data": "2026-11-19", "obs": "", "itens": [
     {"ex": "supino", "carga": 29, "series": "8@7 8@7 8@7-8"},
     {"ex": "desenvolvimento", "carga": 16, "series": "10@6-7 8@7 7@7-8"},
     {"ex": "prancha", "carga": null, "series": "75s 60s 60s"},
     {"ex": "peck-deck", "carga": 20, "series": "15@7 11@7-8"},
     {"ex": "triceps", "carga": 40, "series": "12@6 12@7 10@7-8"},
     {"ex": "face-pull", "carga": 15, "series": "15@5 15@6"},
     {"ex": "rotacao-externa", "carga": 5, "series": "15@5 15@5"}
   ]},
   {"dia": "B", "data": "2026-11-21", "obs": "", "itens": [
     {"ex": "agachamento", "carga": 30, "series": "8@7 8@7-8 7@8"},
     {"ex": "extensora", "carga": 50, "series": "15@6-7 15@7 15@7-8"},
     {"ex": "flexora-b", "carga": 50, "series": "12@6 12@7 11@7-8"},
     {"ex": "step-up", "carga": 10, "series": "12@5 12@5", "obs": "O antebraço queima antes da perna."},
     {"ex": "pallof", "carga": 15, "series": "12@6 12@6"},
     {"ex": "panturrilha", "carga": 14, "series": "20@<5 20@6 20@6-7"},
     {"ex": "tibial", "carga": null, "series": "", "obs": "Feito, sem reps anotadas."}
   ]},
   {"dia": "C", "data": "2026-11-22", "obs": "Sem folga depois do B.", "itens": [
     {"ex": "puxada", "carga": 50, "series": "10@6-7 10@7-8 8@8"},
     {"ex": "remada-baixa", "carga": 50, "series": "10@7 10@8 9@8"},
     {"ex": "remada-unilateral", "carga": 16, "series": "10@7E 10@7D 10@7-8D 10@7-8E"},
     {"ex": "crucifixo-inverso", "carga": 10, "series": "15@7 15@8 13@8"},
     {"ex": "rosca", "carga": 7, "series": "12@6 12@7-8 10@8"},
     {"ex": "elevacao-lateral", "carga": 5, "series": "15@5 15@6 15@7-8"}
   ]},
   {"dia": "D", "data": "2026-11-23", "obs": "", "itens": [
     {"ex": "terra", "carga": 14, "series": "10@6 10@7 10@7-8"},
     {"ex": "ponte", "carga": 20, "series": "12@5 12@6 12@6-7"},
     {"ex": "flexora-d", "carga": 45, "series": "12@5 12@6-7 12@7-8"},
     {"ex": "abdutora", "carga": 50, "series": "15@6-7 15@7-8 15@8"},
     {"ex": "adutora", "carga": 5, "series": "15@5 15@6 12@6-7"},
     {"ex": "panturrilha", "carga": 14, "series": "20@<5 20@5-6 20@6"},
     {"ex": "prancha-lateral", "carga": null, "series": "40s"}
   ]}
  ]},
  {"n": 10, "periodo": "26/11 a 03/12", "sessoes": [
   {"dia": "A", "data": "2026-11-28", "obs": "", "itens": [
     {"ex": "supino", "carga": 31, "series": "8@6-7 8@7 8@7"},
     {"ex": "desenvolvimento", "carga": 16, "series": "10@7 10@7-8 8@6-7"},
     {"ex": "peck-deck", "carga": 20, "series": "13@7 10@7"},
     {"ex": "triceps", "carga": 40, "series": "12@6 12@7"},
     {"ex": "face-pull", "carga": 15, "series": "15@6 15@6"},
     {"ex": "rotacao-externa", "carga": 5, "series": "15@7D 14@7E 12@7D 10@7E"},
     {"ex": "prancha", "carga": null, "series": "60s 60s 60s"}
   ]},
   {"dia": "B", "data": "2026-11-30", "obs": "Step-up não feito.", "itens": [
     {"ex": "agachamento", "carga": 25, "series": "8@6 8@6-7 8@6-7", "obs": "Reduzido: quadríceps ainda cansado da corrida."},
     {"ex": "extensora", "carga": 55, "series": "15@6 13@8 12@8"},
     {"ex": "flexora-b", "carga": 50, "series": "12@6 11@7-8 10@8"},
     {"ex": "pallof", "carga": 15, "series": "12@5 12@6"},
     {"ex": "panturrilha", "carga": 16, "series": "15@<5 15@5"},
     {"ex": "tibial", "carga": null, "series": "20@5 20@7"}
   ]},
   {"dia": "C", "data": "2026-12-01", "obs": "Sem folga depois do B.", "itens": [
     {"ex": "puxada", "carga": 50, "series": "10@6-7 10@7-8 10@8"},
     {"ex": "remada-baixa", "carga": 50, "series": "10@7-8 9@8 8@8"},
     {"ex": "remada-unilateral", "carga": 16, "series": "9@9E 10@8D 10@9D 8@9-10E"},
     {"ex": "crucifixo-inverso", "carga": 10, "series": "12@6 15@6-7"},
     {"ex": "rosca", "carga": 7, "series": "12@6-7 12@7-8 10@8"},
     {"ex": "elevacao-lateral", "carga": 6, "series": "14@6 12@6-7 12@7"},
     {"ex": "caminhada", "carga": 16, "series": "40m 40m"}
   ]},
   {"dia": "D", "data": "2026-12-03", "obs": "", "itens": [
     {"ex": "terra", "carga": 14, "series": "10@6N 10@6-7N 10@7N"},
     {"ex": "ponte", "carga": 22, "series": "12@6 12@6-7 12@7"},
     {"ex": "flexora-d", "carga": 45, "series": "12@7 12@7-8 12@8"},
     {"ex": "prancha-lateral", "carga": null, "series": "30s 30s"},
     {"ex": "abdutora", "carga": 50, "series": "15@6 15@6-7"},
     {"ex": "adutora", "carga": 5, "series": "15@6 15@6-7"},
     {"ex": "panturrilha", "carga": 16, "series": "15@<5 15@5"}
   ]}
  ]},
  {"n": 11, "periodo": "05/12 a 15/12", "sessoes": [
   {"dia": "A", "data": "2026-12-05", "obs": "Dia mais fraco que o normal.", "itens": [
     {"ex": "supino", "carga": 33, "series": "8@8-9 8@9 7@9"},
     {"ex": "desenvolvimento", "carga": 16, "series": "10@8-9 9@8-9 8@9"},
     {"ex": "peck-deck", "carga": 20, "series": "13@7 8@8"},
     {"ex": "triceps", "carga": 45, "series": "12@7 12@8"},
     {"ex": "face-pull", "carga": 15, "series": "18@6 15@6"},
     {"ex": "rotacao-externa", "carga": 5, "series": "13@8-9E 13@7D 12@8-9E 12@7-8D"},
     {"ex": "prancha", "carga": null, "series": "60s 60s"}
   ]},
   {"dia": "B", "data": "2026-12-07", "obs": "", "itens": [
     {"ex": "agachamento", "carga": 30, "series": "8@6-7 8@7 8@7"},
     {"ex": "extensora", "carga": 55, "series": "15@7-8 13@7-8 13@7-8"},
     {"ex": "flexora-b", "carga": 50, "series": "12@6 12@7 11@7-8"},
     {"ex": "step-up", "carga": 9, "series": "10@5 10@5"},
     {"ex": "panturrilha", "carga": 18, "series": "16:15@<5 15@5"},
     {"ex": "pallof", "carga": 15, "series": "12 12"},
     {"ex": "tibial", "carga": null, "series": "20@<5 20@6"}
   ]},
   {"dia": "C", "data": "2026-12-09", "obs": "Caminhada pulada.", "itens": [
     {"ex": "puxada", "carga": 55, "series": "10@7 8@8 6@8"},
     {"ex": "remada-baixa", "carga": 50, "series": "10@7 10@7 10@8"},
     {"ex": "remada-unilateral", "carga": 16, "series": "10@7-8E 10@7D 10@8E 10@7-8D"},
     {"ex": "rosca", "carga": 7, "series": "12@6 12@7-8 11@8"},
     {"ex": "crucifixo-inverso", "carga": 10, "series": "15@5-6 15@6"},
     {"ex": "elevacao-lateral", "carga": 6, "series": "15@6-7 15@7"}
   ]},
   {"dia": "D", "data": "2026-12-15", "obs": "", "itens": [
     {"ex": "terra", "carga": 16, "series": "10@6-7N 10@7N 10@7-8N"},
     {"ex": "ponte", "carga": 24, "series": "12@5-6 12@6 12@6-7"},
     {"ex": "abdutora", "carga": 55, "series": "15@6 15@7 15@7-8"},
     {"ex": "adutora", "carga": 5, "series": "15@6 15@6 15@6-7"},
     {"ex": "panturrilha", "carga": 18, "series": "15@<5 15@5"},
     {"ex": "flexora-d", "carga": 45, "series": "12@6-7 12@7-8 11@8"},
     {"ex": "prancha-lateral", "carga": null, "series": "30s 30s"}
   ]}
  ]},
  {"n": 12, "periodo": "dezembro, registro parcial", "sessoes": [
   {"dia": "A", "data": null, "obs": "Registro parcial, tirado da análise do ciclo. Falta completar com a anotação original.", "itens": [
     {"ex": "supino", "carga": 33, "series": "8@8 8@8-9 8@9-10", "obs": "Pesado."},
     {"ex": "desenvolvimento", "carga": 16, "series": "10 8 6"},
     {"ex": "prancha", "carga": null, "series": "60s 60s 60s"},
     {"ex": "peck-deck", "carga": 20, "series": "15 9"},
     {"ex": "triceps", "carga": 45, "series": "12 12"},
     {"ex": "face-pull", "carga": 15, "series": "18 18"},
     {"ex": "rotacao-externa", "carga": 5, "series": "15@7E 15@6D", "obs": "Falta a segunda série de cada lado."}
   ]},
   {"dia": "B", "data": null, "obs": "Registro parcial, tirado da análise do ciclo. Falta completar com a anotação original.", "itens": [
     {"ex": "agachamento", "carga": 31, "series": "8 8 8@7-8"},
     {"ex": "extensora", "carga": 55, "series": "15 14 12"},
     {"ex": "flexora-b", "carga": 50, "series": "12 12 10"},
     {"ex": "step-up", "carga": null, "series": "10 10", "obs": "Falta a carga."},
     {"ex": "panturrilha", "carga": 20, "series": "15@5 15@5-6"},
     {"ex": "tibial", "carga": null, "series": "20 20"}
   ]},
   {"dia": "C", "data": null, "obs": "Registro parcial, tirado da análise do ciclo. Falta completar com a anotação original.", "itens": [
     {"ex": "puxada", "carga": 55, "series": "10 8 8@8-9"},
     {"ex": "remada-baixa", "carga": 55, "series": "", "obs": "As três séries em RPE 8-9. Faltam as reps."},
     {"ex": "crucifixo-inverso", "carga": 10, "series": "15 15"},
     {"ex": "rosca", "carga": 7, "series": "12 12", "obs": "Houve uma terceira série, sem as reps aqui."},
     {"ex": "elevacao-lateral", "carga": 6, "series": "12@6-7 12@8", "obs": "O plano era 5 kg."}
   ]},
   {"dia": "D", "data": null, "obs": "Registro parcial, tirado da análise do ciclo. Falta completar com a anotação original.", "itens": [
     {"ex": "terra", "carga": 18, "series": "8 10 8", "obs": "Sem a letra da lombar."},
     {"ex": "ponte", "carga": 24, "series": "12 12 12"},
     {"ex": "flexora-d", "carga": 45, "series": "12 12 12"},
     {"ex": "prancha-lateral", "carga": null, "series": "30s 30s"},
     {"ex": "abdutora", "carga": 55, "series": "15 15", "obs": "O plano era 60 kg."},
     {"ex": "adutora", "carga": 5, "series": "15@5-6 15@6"}
   ]}
  ]}
 ],
 "corridas": [
  {"data": "2026-10-17", "km": 5.02, "tempo": "31:44", "ritmo": "6:19", "fc": 155, "fcMax": 171, "cadencia": 162, "passada": 0.97, "obs": "Ritmo de conversa o trajeto todo. Parciais: 6:25, 6:18, 6:20, 6:20, 6:13."},
  {"data": "2026-11-10", "km": 4.1, "tempo": "34:40", "ritmo": "8:27", "fc": 135, "fcMax": null, "cadencia": null, "passada": null, "obs": "Esteira, por causa da chuva. Caminhada, trote e corrida misturados."},
  {"data": "2026-11-24", "km": 3.01, "tempo": "18:43", "ritmo": "6:13", "fc": 155, "fcMax": 169, "cadencia": 166, "passada": 0.97, "obs": ""},
  {"data": "2026-11-26", "km": 5.01, "tempo": "29:18", "ritmo": "5:51", "fc": 163, "fcMax": 173, "cadencia": 169, "passada": 1.01, "obs": "Forte demais para corrida de base."}
 ]
};
