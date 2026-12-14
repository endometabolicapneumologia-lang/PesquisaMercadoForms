/**
 * ==========================================================
 * PesquisaMercadoForms
 * HypothesisManager.gs
 * ----------------------------------------------------------
 * Gerenciamento de hipóteses de negócio.
 * ==========================================================
 */


var HypothesisManager = {


  /**
   * Cria uma nova hipótese.
   */
  create: function(data) {


    return {

      id:
        Utilities.getUuid(),

      problem:
        data.problem || "",

      audience:
        data.audience || "",

      solution:
        data.solution || "",

      segment:
        data.segment || "",

      evidence:
        data.evidence || [],

      status:
        "CREATED",

      createdAt:
        new Date()

    };


  },


  /**
   * Atualiza status da hipótese.
   */
  updateStatus: function(hypothesis, status) {


    hypothesis.status = status;

    hypothesis.updatedAt =
      new Date();


    return hypothesis;


  },


  /**
   * Adiciona evidência.
   */
  addEvidence: function(hypothesis, evidence) {


    hypothesis.evidence.push(
      evidence
    );


    return hypothesis;


  }


};
