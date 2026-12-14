# Prompt Strategy Foundation

## Versão

v1.5.0

---

# Objetivo

Definir a estratégia de criação, organização e evolução dos prompts utilizados pela camada de Inteligência Artificial do PesquisaMercadoForms.

---

# Princípios

Os prompts devem ser:

- claros;
- versionados;
- rastreáveis;
- reutilizáveis;
- orientados a objetivos de negócio.

---

# Arquitetura de prompts

Fluxo:

```
Dados coletados

↓

Contexto do negócio

↓

Prompt Template

↓

Modelo de IA

↓

Resposta estruturada

↓

Insights
```

---

# Tipos de prompts

## 1. Análise de dores

Objetivo:

Identificar problemas recorrentes dos profissionais pesquisados.

Saída esperada:

- dor identificada;
- frequência;
- impacto;
- oportunidade.

---

## 2. Segmentação

Objetivo:

Agrupar respostas por características semelhantes.

Exemplos:

- profissão;
- tamanho da operação;
- região;
- modelo de trabalho.

---

## 3. Priorização

Objetivo:

Avaliar quais problemas possuem maior potencial de solução.

Critérios:

- frequência;
- intensidade;
- disposição para pagar;
- impacto operacional.

---

## 4. Relatório executivo

Objetivo:

Transformar análises técnicas em recomendações de negócio.

Saída:

- resumo executivo;
- principais descobertas;
- recomendações de MVP.

---

# Controle de versão

Cada prompt deve possuir:

- nome;
- objetivo;
- versão;
- entrada esperada;
- saída esperada.

Exemplo:

```
Prompt:
pain-analysis-v1

Entrada:
respostas abertas

Saída:
lista priorizada de dores
```

---

# Segurança e qualidade

A IA deve:

- evitar inventar dados;
- indicar incertezas;
- utilizar somente informações disponíveis;
- preservar anonimato dos participantes.

---

# Status

v1.5.0 em desenvolvimento.
