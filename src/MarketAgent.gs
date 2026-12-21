/**
 * ==========================================================
 * PesquisaMercadoForms
 *
 * MarketAgent.gs
 *
 * Version: 2.7.0
 *
 * AI Agent Layer
 * Market Agent
 * ==========================================================
 */

var MarketAgent = {


  /**
   * Cria agente de mercado.
   */
  create: function(data) {


    return EntityFactory.create(
      "MARKET_AGENT",
      {

        role:
          "MARKET_ANALYSIS",


        signals:
          data.signals || [],


        insights:
          [],


        status:
          "CREATED"

      }
    );


  },


  /**
   * Analisa sinais.
   */
  analyze: function(entity) {


    entity.data.insights =
      entity.data.signals.map(function(signal) {

        return {

          type:
            "MARKET_INSIGHT",

          observation:
            signal

        };

      });


    entity.data.status =
      "ANALYZED";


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


      role:
        entity.data.role,


      status:
        entity.data.status,


      insights:
        entity.data.insights.length


    };


  }


};
