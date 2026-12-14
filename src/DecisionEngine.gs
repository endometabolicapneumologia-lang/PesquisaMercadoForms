/**
 * ==========================================================
 * PesquisaMercadoForms
 * DecisionEngine.gs
 * ----------------------------------------------------------
 * Motor de decisão baseado em aprendizados.
 * ==========================================================
 */


var DecisionEngine = {


  /**
   * Cria uma decisão.
   */
  create: function(data) {


    return {

      id:
        Utilities.getUuid(),

      context:
        data.context || "",

      insight:
        data.insight || "",

      options:
        data.options || [],

      criteria:
        data.criteria || [],

      recommendation:
        null,

      createdAt:
        new Date()

    };


  },


  /**
   * Avalia opções.
   */
  evaluate: function(
    decision
  ) {


    var best =
      null;


    decision.options.forEach(function(option) {


      if (
        !best ||
        option.score > best.score
      ) {

        best = option;

      }


    });


    decision.recommendation =
      best;


    return decision;


  },


  /**
   * Retorna recomendação.
   */
  recommend: function(
    decision
  ) {


    return {


      action:
        decision.recommendation
          ? decision.recommendation.name
          : null,


      score:
        decision.recommendation
          ? decision.recommendation.score
          : 0


    };


  }


};
