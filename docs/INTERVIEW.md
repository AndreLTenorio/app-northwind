# Como explicar o projeto | Interview guide

## O que foi feito e por quê?
PT: Estou desenvolvendo um laboratório de automação em uma loja pública de treinamento. Usei IA como assistente para sugerir cenários, mas as expectativas precisam vir das regras observadas e dos riscos. Comecei por login, busca, paginação, logout e controles de administração para consumidor. O projeto é uma prática pessoal, não experiência do ambiente de produção.

EN: I'm building an automation lab for a public training shop. I use AI to suggest test cases, but I verify the expected behavior against the application and its risks. I started with login, search, pagination, logout and restricted admin controls. This is a personal practice project, not production work.

## O que você verificou na saída da IA?
PT: O exercício tem uma lista de nove sugestões, incluindo exemplos negativos deliberados. Seis passaram por uma regra de revisão e três foram rejeitadas: cupom sem requisito confirmado, alteração destrutiva de dados compartilhados e verificação de toast que não prova a busca. O número 67% é só a proporção aceita nessa lista didática, não a precisão de um modelo.

EN: This exercise has nine suggestions, including intentional negative examples. Six passed the review rules and three were rejected: an unverified coupon, destructive changes to shared data, and a toast that doesn't prove the search result. The 67% is the acceptance rate for this exercise, not model accuracy.

## Como o código evita testes frágeis?
PT: Como o banco é compartilhado, o teste lê um produto visível em vez de fixar um ID. Eu uso data-testid onde foi confirmado, sem espera fixa. Para pesquisar, o teste compara os nomes retornados. O comando expect.poll avalia até a condição ser verdadeira ou atingir o timeout.

EN: The database is shared, so the test reads a visible product instead of using a fixed ID. I use verified test IDs and no fixed sleeps. For search, I compare the returned names. expect.poll checks the condition until it passes or times out.

## Por que não testar tudo?
PT: A aplicação é de treinamento compartilhado. A primeira suíte evita criar pedidos ou apagar registros de outros alunos. As permissões verificadas na interface não garantem segurança na API; para isso seria necessário um teste autorizado separado.

EN: The training application has shared data. The first suite avoids creating orders or deleting other students' records. UI permissions don't prove API security. That needs a separate authorized test.

## Faça você mesmo antes de apresentar
1. Abra o site, observe os controles e execute cada fluxo manualmente.
2. Leia NW-02 e explique a diferença entre a origem dinâmica dos dados e o oráculo.
3. Mude uma expectativa no teste local, rode e encontre a falha no relatório. Reverta a alteração.
4. Acrescente uma sugestão nova no JSON, discuta se é válida e explique a saída do avaliador. Ajuste o teste e suas asserções se expandir a lista.
5. Explique a diferença entre IA que ajuda a escrever testes e testes de um produto que usa IA. Neste projeto a primeira parte está implementada; avaliação real de LLM é uma próxima fase.

Não afirme que implementou tudo sem assistência ou que o sistema de treinamento tem IA. Só descreva o que você tiver revisado, executado e compreendido.
