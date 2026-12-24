/**
 * ==========================================================
 * PesquisaMercadoForms
 *
 * UpsellOpportunityEngine.gs
 *
 * Version: 3.5.0
 *
 * Customer Growth Intelligence
 * Upsell Opportunity Engine
 * ==========================================================
 */

var UpsellOpportunityEngine = {


  /**
   * Detecta oportunidade de upsell.
   */
  analyze: function(data) {

    var score =
      0;


    if (
      data.usage >= 50
    ) {

      score += 40;

    }


    if (
      data.value === "HIGH_VALUE"
    ) {

      score += 30;

    }


    if (
      data.expansion
    ) {

      score += 30;

    }


    return {

      customer:
        data.customer || "",


      score:
        score,


      recommendation:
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
      score >= 70
    ) {

      return "UPGRADE_RECOMMENDED";

    }


    if (
      score >= 40
    ) {

      return "UPGRADE_POSSIBLE";

    }


    return "NO_UPSELL";


  },


  /**
   * Verifica recomendação.
   */
  shouldUpsell: function(result) {

    return (
      result.recommendation === "UPGRADE_RECOMMENDED"
    );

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

      recommendation:
        result.recommendation

    };

  }


};
