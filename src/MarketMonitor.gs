/**
 * ==========================================================
 * PesquisaMercadoForms
 *
 * MarketMonitor.gs
 *
 * Version: 2.6.0
 *
 * Autonomous Market Intelligence
 * Market Monitor
 * ==========================================================
 */

var MarketMonitor = {


  /**
   * Cria um monitor de mercado.
   */
  create: function(data) {


    return EntityFactory.create(
      "MARKET_MONITOR",
      {

        source:
          data.source || "MARKET_DATA",


        signals:
          [],


        observations:
          data.observations || [],


        status:
          "CREATED"

      }
    );


  },


  /**
   * Analisa observações.
   */
  analyze: function(entity) {


    entity.data.signals =
      entity.data.observations.map(function(item) {

        return {

          type:
            "MARKET_SIGNAL",

          value:
            item

        };

      });


    entity.data.status =
      "MONITORED";


    entity.updatedAt =
      new Date();


    return entity;


  },


  /**
   * Adiciona observação.
   */
  addObservation: function(entity, observation) {


    entity.data.observations.push(
      observation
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


      observations:
        entity.data.observations.length,


      signals:
        entity.data.signals.length


    };


  }


};
