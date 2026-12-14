/**
 * ==========================================================
 * PesquisaMercadoForms
 * PricingExperiment.gs
 * ----------------------------------------------------------
 * Experimentos de preço e monetização.
 * ==========================================================
 */


var PricingExperiment = {


  /**
   * Cria experimento de preço.
   */
  create: function(data) {


    return {

      id:
        Utilities.getUuid(),

      product:
        data.product || "",

      prices:
        data.prices || [],

      audience:
        data.audience || "",

      metric:
        data.metric || "conversion",

      results:
        [],

      createdAt:
        new Date()

    };


  },


  /**
   * Registra resultado de preço.
   */
  addResult: function(experiment, result) {


    experiment.results.push(
      result
    );


    return experiment;


  },


  /**
   * Encontra melhor preço.
   */
  analyze: function(experiment) {


    var best =
      null;


    experiment.results.forEach(function(item) {


      if (
        !best ||
        item.conversion > best.conversion
      ) {

        best = item;

      }


    });


    return {


      recommendedPrice:
        best
          ? best.price
          : null,


      expectedConversion:
        best
          ? best.conversion
          : 0


    };


  }


};
