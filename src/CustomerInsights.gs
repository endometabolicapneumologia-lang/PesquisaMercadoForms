/**
 * ==========================================================
 * PesquisaMercadoForms
 *
 * CustomerInsights.gs
 *
 * Version: 3.3.0
 *
 * Customer Intelligence
 * Customer Insights
 * ==========================================================
 */

var CustomerInsights = {

  /**
   * Cria coleção de insights.
   */
  create: function(data) {

    return EntityFactory.create(
      "CUSTOMER_INSIGHTS",
      {

        customer:
          data.customer || "",

        insights:
          [],

        status:
          "ACTIVE"

      }
    );

  },


  /**
   * Adiciona insight.
   */
  addInsight: function(entity, insight) {

    entity.data.insights.push({

      value:
        insight,

      timestamp:
        new Date()

    });

    entity.updatedAt =
      new Date();

    return entity;

  },


  /**
   * Retorna quantidade de insights.
   */
  count: function(entity) {

    return entity.data.insights.length;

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

      customer:
        entity.data.customer,

      insights:
        entity.data.insights.length,

      status:
        entity.data.status

    };

  }

};
