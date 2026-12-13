# Google Forms Foundation

## Versão

v1.2.0

---

# Objetivo

Criar a primeira automação funcional do PesquisaMercadoForms.

O sistema passa a criar uma pesquisa completa automaticamente.

---

# Fluxo

```
Survey.gs

    |
    ↓

FormBuilder.gs

    |
    ↓

Questions.gs

    |
    ↓

Spreadsheet.gs

    |
    ↓

Google Forms + Google Sheets
```

---

# Componentes

## FormBuilder.gs

Responsável pela criação do formulário.

Funções:

- criar formulário;
- definir título;
- definir descrição.

---

## Questions.gs

Responsável pelas perguntas.

Funções:

- adicionar perguntas texto;
- adicionar múltipla escolha.

---

## Spreadsheet.gs

Responsável pela integração com planilhas.

Funções:

- criar planilha;
- conectar respostas.

---

## Survey.gs

Responsável pela execução completa.

Função principal:

```
Survey.create()
```

---

# Status

v1.2.0 em desenvolvimento.
