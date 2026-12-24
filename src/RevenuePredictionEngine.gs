/**
 * ==========================================================
 * PesquisaMercadoForms
 *
 * RevenuePredictionEngine.gs
 *
 * Version: 3.5.0
 *
 * Customer Growth Intelligence
 * Revenue Prediction Engine
 * ==========================================================
 */

var RevenuePredictionEngine = {


  /**
   * Prevê receita potencial.
   */
  predict: function(data) {

    var potential =
      data.currentRevenue || 0;


    if (
      data.upsell === true
    ) {

      potential *= 2;

    }


    if (
      data.crossSell >= 2
    ) {

      potential *= 1.5;

    }


    return {

      customer:
        data.customer || "",


      currentRevenue:
        data.currentRevenue || 0,


      potentialRevenue:
        potential,


      growth:
        this.classify(
          potential
        ),


      timestamp:
        new Date()

    };

  },


  /**
   * Classifica potencial.
   */
  classify: function(value) {


    if (
      value >= 200
    ) {

      return "HIGH_GROWTH";

    }


    if (
      value >= 100
    ) {

      return "MEDIUM_GROWTH";

    }


    return "LOW_GROWTH";


  },


  /**
   * Verifica potencial.
   */
  hasGrowthPotential: function(result) {

    return (
      result.growth !== "LOW_GROWTH"
    );

  },


  /**
   * Resumo.
   */
  summarize: function(result) {

    return {

      customer:
        result.customer,

      potentialRevenue:
        result.potentialRevenue,

      growth:
        result.growth

    };

  }


};
