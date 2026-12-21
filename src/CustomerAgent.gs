/**
 * ==========================================================
 * PesquisaMercadoForms
 *
 * CustomerAgent.gs
 *
 * Version: 2.7.0
 *
 * AI Agent Layer
 * Customer Agent
 * ==========================================================
 */

var CustomerAgent = {


  /**
   * Cria agente de cliente.
   */
  create: function(data) {


    return EntityFactory.create(
      "CUSTOMER_AGENT",
      {

        role:
          "CUSTOMER_INTELLIGENCE",


        pains:
          data.pains || [],


        insights:
          [],


        status:
          "CREATED"

      }
    );


  },


  /**
   * Analisa dores do cliente.
   */
  analyze: function(entity) {


    entity.data.insights =
      entity.data.pains.map(function(pain) {

        return {

          type:
            "CUSTOMER_INSIGHT",

          need:
            pain,

          opportunity:
            "SOLVE_CUSTOMER_PROBLEM"

        };

      });


    entity.data.status =
      "ANALYZED";


    entity.updatedAt =
      new Date();


    return entity;


  },


  /**
   * Adiciona dor.
   */
  addPain: function(entity, pain) {


    entity.data.pains.push(
      pain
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
