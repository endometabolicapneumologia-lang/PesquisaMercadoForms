/**
 * ==========================================================
 * PesquisaMercadoForms
 *
 * AdaptiveStrategy.gs
 *
 * Version: 2.9.0
 *
 * Autonomous Agent Learning
 * Adaptive Strategy
 * ==========================================================
 */

var AdaptiveStrategy = {


  /**
   * Cria estratégia adaptativa.
   */
  create: function(data) {


    return EntityFactory.create(
      "ADAPTIVE_STRATEGY",
      {

        strategies:
          data.strategies || [],


        adjustments:
          [],


        status:
          "CREATED"

      }
    );


  },


  /**
   * Adiciona estratégia.
   */
  addStrategy: function(entity, strategy) {


    entity.data.strategies.push({

      value:
        strategy,


      timestamp:
        new Date()

    });


    entity.data.status =
      "STRATEGY_ADDED";


    entity.updatedAt =
      new Date();


    return entity;


  },


  /**
   * Aplica ajuste.
   */
  adjust: function(entity, adjustment) {


    entity.data.adjustments.push({

      value:
        adjustment,


      timestamp:
        new Date()

    });


    entity.data.status =
      "ADJUSTED";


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


      strategies:
        entity.data.strategies.length,


      adjustments:
        entity.data.adjustments.length


    };


  }


};
