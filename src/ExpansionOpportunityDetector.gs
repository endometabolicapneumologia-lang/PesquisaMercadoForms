/**
 * ==========================================================
 * PesquisaMercadoForms
 *
 * ExpansionOpportunityDetector.gs
 *
 * Version: 3.5.0
 *
 * Customer Growth Intelligence
 * Expansion Opportunity Detector
 * ==========================================================
 */

var ExpansionOpportunityDetector = {


  /**
   * Detecta oportunidade.
   */
  detect: function(data) {

    var opportunity =
      false;


    var score =
      0;


    if (
      data.value === "HIGH_VALUE"
    ) {

      score += 40;

    }


    if (
      data.usage >= 50
    ) {

      score += 30;

    }


    if (
      data.engagement >= 30
    ) {

      score += 30;

    }


    if (
      score >= 60
    ) {

      opportunity =
        true;

    }


    return {

      customer:
        data.customer || "",


      score:
        score,


      opportunity:
        opportunity,


      type:
        this.classify(score),


      timestamp:
        new Date()

    };

  },


  /**
   * Classifica oportunidade.
   */
  classify: function(score) {


    if (
      score >= 80
    ) {

      return "HIGH_EXPANSION";

    }


    if (
      score >= 50
    ) {

      return "MEDIUM_EXPANSION";

    }


    return "LOW_EXPANSION";


  },


  /**
   * Verifica oportunidade real.
   */
  hasOpportunity: function(result) {

    return result.opportunity;

  },


  /**
   * Resumo.
   */
  summarize: function(result) {

    return {

      customer:
        result.customer,

      score:
        result.score,

      type:
        result.type

    };

  }


};
