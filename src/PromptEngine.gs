/**
 * ==========================================================
 * PesquisaMercadoForms
 * PromptEngine.gs
 * ----------------------------------------------------------
 * Gerenciamento de templates de prompts de IA.
 * ==========================================================
 */


var PromptEngine = {


  /**
   * Retorna prompt para análise de dores.
   */
  painAnalysis: function(context) {


    return {

      name:
        "pain-analysis",

      version:
        "v1",

      instruction:
        "Analise as respostas e identifique as principais dores dos profissionais.",

      context:
        context,

      expectedOutput:
        [
          "dor",
          "frequencia",
          "impacto",
          "oportunidade"
        ]

    };


  },


  /**
   * Cria um prompt genérico.
   */
  create: function(name, instruction, context) {


    return {

      name:
        name,

      instruction:
        instruction,

      context:
        context,

      createdAt:
        new Date()

    };


  }


};
