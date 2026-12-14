/**
 * ==========================================================
 * PesquisaMercadoForms
 * LearningRepository.gs
 * ----------------------------------------------------------
 * Repositório central de aprendizados.
 * ==========================================================
 */


var LearningRepository = {


  /**
   * Cria um aprendizado.
   */
  create: function(data) {


    return {

      id:
        Utilities.getUuid(),

      context:
        data.context || "",

      hypothesis:
        data.hypothesis || "",

      experiment:
        data.experiment || "",

      result:
        data.result || "",

      insight:
        data.insight || "",

      decision:
        data.decision || "",

      evidence:
        data.evidence || [],

      createdAt:
        new Date()

    };


  },


  /**
   * Adiciona evidência.
   */
  addEvidence: function(
    learning,
    evidence
  ) {


    learning.evidence.push(
      evidence
    );


    return learning;


  },


  /**
   * Recupera resumo.
   */
  summarize: function(
    learning
  ) {


    return {


      id:
        learning.id,

      insight:
        learning.insight,

      decision:
        learning.decision,

      evidenceCount:
        learning.evidence.length

    };


  }


};
