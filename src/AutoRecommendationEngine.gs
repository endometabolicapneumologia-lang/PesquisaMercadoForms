/**
 * ==========================================================
 * PesquisaMercadoForms
 *
 * AutoRecommendationEngine.gs
 *
 * Version: 2.6.0
 *
 * Autonomous Market Intelligence
 * Auto Recommendation Engine
 * ==========================================================
 */

var AutoRecommendationEngine = {


  /**
   * Cria motor de recomendação.
   */
  create: function(data) {


    return EntityFactory.create(
      "AUTO_RECOMMENDATION_ENGINE",
      {

        signals:
          data.signals || [],


        recommendations:
          [],


        confidence:
          0,


        status:
          "CREATED"

      }
    );


  },


  /**
   * Analisa sinais e cria recomendações.
   */
  analyze: function(entity) {


    entity.data.recommendations =
      entity.data.signals.map(function(signal) {

        return {

          action:
            "ACTION_REQUIRED",

          source:
            signal

        };

      });


    entity.data.confidence =
      entity.data.recommendations.length * 15;


    entity.data.status =
      "RECOMMENDED";


    entity.updatedAt =
      new Date();


    return entity;


  },


  /**
   * Adiciona sinal.
   */
  addSignal: function(entity, signal) {


    entity.data.signals.push(
      signal
    );


    entity.updatedAt =
      new Date();


    return entity;


  },


  /**
   * Resumo.
   */
  summarize: function(entity) {


    return {


      id:
        entity.id,


      type:
        entity.type,


      status:
        entity.data.status,


      recommendations:
        entity.data.recommendations.length,


      confidence:
        entity.data.confidence


    };


  }


};
