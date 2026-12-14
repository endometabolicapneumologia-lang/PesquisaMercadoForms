/**
 * ==========================================================
 * PesquisaMercadoForms
 * RecommendationEngine.gs
 * ----------------------------------------------------------
 * Motor de recomendações baseado em conhecimento.
 * ==========================================================
 */


var RecommendationEngine = {


  /**
   * Cria recomendação.
   */
  create: function(data) {


    return {

      id:
        Utilities.getUuid(),

      context:
        data.context || "",

      knowledge:
        data.knowledge || [],

      recommendations:
        [],

      createdAt:
        new Date()

    };


  },


  /**
   * Adiciona recomendação.
   */
  add: function(
    engine,
    recommendation
  ) {


    engine.recommendations.push(
      recommendation
    );


    return engine;


  },


  /**
   * Prioriza recomendações.
   */
  prioritize: function(
    engine
  ) {


    return engine.recommendations.sort(
      function(a, b) {

        return b.score - a.score;

      }
    );


  },


  /**
   * Retorna melhor ação.
   */
  bestAction: function(
    engine
  ) {


    var list =
      this.prioritize(
        engine
      );


    return list.length
      ? list[0]
      : null;


  }


};
