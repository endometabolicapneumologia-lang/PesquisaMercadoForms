/**
 * ==========================================================
 * PesquisaMercadoForms
 * ABTesting.gs
 * ----------------------------------------------------------
 * Gerenciamento de experimentos A/B.
 * ==========================================================
 */


var ABTesting = {


  /**
   * Cria teste A/B.
   */
  create: function(data) {


    return {

      id:
        Utilities.getUuid(),

      experiment:
        data.experiment || "",

      variantA:
        data.variantA || "",

      variantB:
        data.variantB || "",

      metric:
        data.metric || "",

      results:
        [],

      createdAt:
        new Date()

    };


  },


  /**
   * Registra resultado.
   */
  addResult: function(test, result) {


    test.results.push(
      result
    );


    return test;


  },


  /**
   * Calcula vencedor.
   */
  evaluate: function(test) {


    var scoreA = 0;

    var scoreB = 0;


    test.results.forEach(function(item) {


      if (item.variant === "A") {

        scoreA += item.value;

      }


      if (item.variant === "B") {

        scoreB += item.value;

      }


    });


    return {


      winner:

        scoreA > scoreB
          ? "A"
          : "B",


      variantAScore:
        scoreA,


      variantBScore:
        scoreB


    };


  }


};
