/**
 * ==========================================================
 * PesquisaMercadoForms
 *
 * CustomerHealthScore.gs
 *
 * Version: 3.4.0
 *
 * Customer Success Intelligence
 * Customer Health Score
 * ==========================================================
 */

var CustomerHealthScore = {


  /**
   * Calcula saúde do cliente.
   */
  calculate: function(data) {

    var score = 0;


    score +=
      (data.engagement || 0);


    score +=
      (data.usage || 0);


    score +=
      (data.successSignals || 0);


    if (score > 100) {

      score = 100;

    }


    return {

      customer:
        data.customer || "",


      score:
        score,


      health:
        this.classify(score),


      timestamp:
        new Date()

    };

  },


  /**
   * Classifica saúde.
   */
  classify: function(score) {


    if (score >= 70) {

      return "HEALTHY";

    }


    if (score >= 40) {

      return "WARNING";

    }


    return "CRITICAL";


  },


  /**
   * Verifica risco.
   */
  needsAttention: function(result) {

    return result.health !== "HEALTHY";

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

      health:
        result.health

    };

  }


};
