/**
 * ==========================================================
 * PesquisaMercadoForms
 *
 * ProductAgent.gs
 *
 * Version: 2.7.0
 *
 * AI Agent Layer
 * Product Agent
 * ==========================================================
 */

var ProductAgent = {


  /**
   * Cria agente de produto.
   */
  create: function(data) {


    return EntityFactory.create(
      "PRODUCT_AGENT",
      {

        role:
          "PRODUCT_STRATEGY",


        opportunities:
          data.opportunities || [],


        recommendations:
          [],


        status:
          "CREATED"

      }
    );


  },


  /**
   * Analisa oportunidades.
   */
  analyze: function(entity) {


    entity.data.recommendations =
      entity.data.opportunities.map(function(opportunity) {

        return {

          type:
            "PRODUCT_RECOMMENDATION",

          action:
            "EVALUATE_FEATURE",

          source:
            opportunity

        };

      });


    entity.data.status =
      "ANALYZED";


    entity.updatedAt =
      new Date();


    return entity;


  },


  /**
   * Adiciona oportunidade.
   */
  addOpportunity: function(entity, opportunity) {


    entity.data.opportunities.push(
      opportunity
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


      recommendations:
        entity.data.recommendations.length


    };


  }


};
