/**
 * ==========================================================
 * PesquisaMercadoForms
 *
 * MarketSegmentation.gs
 *
 * Version: 2.4.0
 *
 * Strategic Market Intelligence Expansion
 * Market Segmentation
 * ==========================================================
 */

var MarketSegmentation = {


  /**
   * Cria uma segmentação de mercado.
   */
  create: function(data) {


    return EntityFactory.create(
      "MARKET_SEGMENTATION",
      {

        records:
          data.records || [],

        segments:
          [],

        criteria:
          data.criteria || [],

        status:
          "CREATED"

      }
    );


  },


  /**
   * Adiciona um segmento.
   */
  addSegment: function(entity, segment) {


    entity.data.segments.push(
      segment
    );


    entity.updatedAt =
      new Date();


    return entity;


  },


  /**
   * Finaliza a segmentação.
   */
  analyze: function(entity) {


    entity.data.status =
      "ANALYZED";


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

      records:
        entity.data.records.length,

      segments:
        entity.data.segments.length,

      criteria:
        entity.data.criteria.length

    };


  }


};
