/**
 * ==========================================================
 * PesquisaMercadoForms
 *
 * ChurnPredictionEngine.gs
 *
 * Version: 3.4.0
 *
 * Customer Success Intelligence
 * Churn Prediction Engine
 * ==========================================================
 */

var ChurnPredictionEngine = {


  /**
   * Prevê risco de churn.
   */
  predict: function(data) {

    var riskScore = 0;


    if (
      data.health === "CRITICAL"
    ) {

      riskScore += 50;

    }


    if (
      data.stage === "ONBOARDING"
    ) {

      riskScore += 20;

    }


    if (
      data.usage < 5
    ) {

      riskScore += 30;

    }


    if (riskScore > 100) {

      riskScore = 100;

    }


    return {

      customer:
        data.customer || "",


      riskScore:
        riskScore,


      churnRisk:
        this.classify(
          riskScore
        ),


      timestamp:
        new Date()

    };

  },


  /**
   * Classifica risco.
   */
  classify: function(score) {


    if (
      score >= 70
    ) {

      return "HIGH_RISK";

    }


    if (
      score >= 40
    ) {

      return "MEDIUM_RISK";

    }


    return "LOW_RISK";


  },


  /**
   * Verifica risco crítico.
   */
  needsIntervention: function(result) {

    return (
      result.churnRisk === "HIGH_RISK"
    );

  },


  /**
   * Resumo.
   */
  summarize: function(result) {

    return {

      customer:
        result.customer,

      riskScore:
        result.riskScore,

      churnRisk:
        result.churnRisk

    };

  }


};
