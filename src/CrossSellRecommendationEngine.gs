/**
 * ==========================================================
 * PesquisaMercadoForms
 *
 * CrossSellRecommendationEngine.gs
 *
 * Version: 3.5.0
 *
 * Customer Growth Intelligence
 * Cross Sell Recommendation Engine
 * ==========================================================
 */

var CrossSellRecommendationEngine = {


  /**
   * Gera recomendações cross-sell.
   */
  recommend: function(data) {

    var recommendations =
      [];


    if (
      data.value === "HIGH_VALUE"
    ) {

      recommendations.push(
        "ADVANCED_FEATURES"
      );

    }


    if (
      data.usage >= 50
    ) {

      recommendations.push(
        "AUTOMATION_MODULE"
      );

    }


    if (
      data.growthSignals
    ) {

      recommendations.push(
        "PREMIUM_SERVICES"
      );

    }


    return {

      customer:
        data.customer || "",


      recommendations:
        recommendations,


      count:
        recommendations.length,


      timestamp:
        new Date()

    };

  },


  /**
   * Verifica potencial.
   */
  hasRecommendations: function(result) {

    return (
      result.count > 0
    );

  },


  /**
   * Resumo.
   */
  summarize: function(result) {

    return {

      customer:
        result.customer,

      recommendations:
        result.count

    };

  }


};
