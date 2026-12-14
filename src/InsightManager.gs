/**
 * ==========================================================
 * PesquisaMercadoForms
 * InsightManager.gs
 * ----------------------------------------------------------
 * Gerenciamento de insights estratégicos.
 * ==========================================================
 */


var InsightManager = {


  /**
   * Cria insight.
   */
  create: function(data) {


    return {

      id:
        Utilities.getUuid(),

      title:
        data.title || "",

      category:
        data.category || "GENERAL",

      source:
        data.source || "",

      description:
        data.description || "",

      impact:
        data.impact || 0,

      confidence:
        data.confidence || 0,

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
    insight,
    evidence
  ) {


    insight.evidence.push(
      evidence
    );


    return insight;


  },


  /**
   * Classifica impacto.
   */
  classifyImpact: function(
    insight
  ) {


    if (insight.impact >= 4) {

      return "HIGH";

    }


    if (insight.impact >= 2) {

      return "MEDIUM";

    }


    return "LOW";


  }


};
