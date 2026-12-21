/**
 * ==========================================================
 * PesquisaMercadoForms
 *
 * StrategyOptimizer.gs
 *
 * Version: 2.6.0
 *
 * Autonomous Market Intelligence
 * Strategy Optimizer
 * ==========================================================
 */

var StrategyOptimizer = {


  /**
   * Cria otimizador estratégico.
   */
  create: function(data) {


    return EntityFactory.create(
      "STRATEGY_OPTIMIZER",
      {

        strategies:
          data.strategies || [],


        improvements:
          [],


        optimizationScore:
          0,


        status:
          "CREATED"

      }
    );


  },


  /**
   * Otimiza estratégias.
   */
  analyze: function(entity) {


    entity.data.improvements =
      entity.data.strategies.map(function(strategy) {

        return {

          action:
            "OPTIMIZE_STRATEGY",

          source:
            strategy

        };

      });


    entity.data.optimizationScore =
      entity.data.improvements.length * 25;


    entity.data.status =
      "OPTIMIZED";


    entity.updatedAt =
      new Date();


    return entity;


  },


  /**
   * Adiciona estratégia.
   */
  addStrategy: function(entity, strategy) {


    entity.data.strategies.push(
      strategy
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


      improvements:
        entity.data.improvements.length,


      optimizationScore:
        entity.data.optimizationScore


    };


  }


};
