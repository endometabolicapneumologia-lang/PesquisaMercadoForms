# Validation Rules Foundation

## Versão

v1.4.0

---

# Objetivo

Definir as regras utilizadas para validar e classificar os dados coletados pelo PesquisaMercadoForms.

---

# Categorias de validação

## 1. Campos obrigatórios

Verificar se informações essenciais foram preenchidas.

Exemplos:

- atividade principal;
- modelo de trabalho;
- localização.

Resultado:

```
VALID
ou
INVALID
```

---

# 2. Formato dos dados

Validar padrões esperados.

Exemplos:

- texto vazio;
- caracteres inválidos;
- valores fora das opções permitidas.

---

# 3. Duplicidade

Identificar respostas repetidas.

Critérios iniciais:

- mesmo participante;
- mesmo conjunto de respostas;
- mesmo timestamp aproximado.

---

# 4. Consistência

Verificar relações entre respostas.

Exemplos:

- empresa sem funcionários informando tamanho incompatível;
- categoria profissional inválida.

---

# 5. Classificação da qualidade

Cada resposta receberá uma classificação:

## HIGH QUALITY

Dados completos e consistentes.

## MEDIUM QUALITY

Possui pequenos problemas.

## LOW QUALITY

Dados incompletos ou inválidos.

---

# Estrutura futura

As regras poderão evoluir para:

```
ValidationRules

      ↓

DataQuality Engine

      ↓

Quality Score

      ↓

Analytics / AI
```

---

# Status

# Status

v1.4.0 concluída.
