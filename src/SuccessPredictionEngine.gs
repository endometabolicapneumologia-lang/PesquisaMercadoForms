/**
 * ==========================================================
 * PesquisaMercadoForms
 *
 * SuccessPredictionEngine.gs
 *
 * Version: 3.4.0
 *
 * Customer Success Intelligence
 * Success Prediction Engine
 * ==========================================================
 */

var SuccessPredictionEngine = {


  /**
   * Prevê sucesso do cliente.
   */
  predict: function(data) {

    var probability = 0;


    probability +=
      (data.healthScore || 0);


    if (
      data.stage === "ACTIVE_USAGE"
    ) {

      probability += 20;

    }


    if (
      data.stage === "EXPANSION"
    ) {

      probability += 30;

    }


    if (probability > 100) {

      probability = 100;

    }


    return {

      customer:
        data.customer || "",


      probability:
        probability,


      success:
        this.classify(probability),


      timestamp:
        new Date()

    };

  },


  /**
   * Classifica probabilidade.
   */
  classify: function(probability) {


    if (
      probability >= 70
    ) {

      return "HIGH_SUCCESS";

    }


    if (
      probability >= 40
    ) {

      return "MEDIUM_SUCCESS";

    }


    return "LOW_SUCCESS";


  },


  /**
   * Verifica sucesso provável.
   */
  isLikelySuccess: function(result) {

    return (
      result.success === "HIGH_SUCCESS"
    );

  },


  /**
   * Resumo.
   */
  summarize: function(result) {

    return {

      customer:
        result.customer,

      probability:
        result.probability,

      success:
        result.success

    };

  }


};
