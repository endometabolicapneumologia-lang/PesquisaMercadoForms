/**
 * ==========================================================
 * PesquisaMercadoForms
 *
 * CustomerValueScore.gs
 *
 * Version: 3.5.0
 *
 * Customer Growth Intelligence
 * Customer Value Score
 * ==========================================================
 */

var CustomerValueScore = {


  /**
   * Calcula valor do cliente.
   */
  calculate: function(data) {

    var score = 0;


    score +=
      (data.usage || 0);


    score +=
      (data.engagement || 0);


    score +=
      (data.revenue || 0);


    if (score > 100) {

      score = 100;

    }


    return {

      customer:
        data.customer || "",


      score:
        score,


      value:
        this.classify(score),


      timestamp:
        new Date()

    };

  },


  /**
   * Classifica valor.
   */
  classify: function(score) {


    if (
      score >= 70
    ) {

      return "HIGH_VALUE";

    }


    if (
      score >= 40
    ) {

      return "MEDIUM_VALUE";

    }


    return "LOW_VALUE";


  },


  /**
   * Verifica cliente estratégico.
   */
  isStrategic: function(result) {

    return (
      result.value === "HIGH_VALUE"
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

      value:
        result.value

    };

  }


};
