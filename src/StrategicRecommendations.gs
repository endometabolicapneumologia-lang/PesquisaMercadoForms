/**
 * ==========================================================
 * PesquisaMercadoForms
 *
 * StrategicRecommendations.gs
 *
 * Version: 2.4.0
 *
 * Strategic Market Intelligence Expansion
 * Strategic Recommendations
 * ==========================================================
 */

var StrategicRecommendations = {


  /**
   * Cria uma entidade de recomendações estratégicas.
   */
  create: function(data) {


    return EntityFactory.create(
      "STRATEGIC_RECOMMENDATIONS",
      {

        intelligence:
          data.intelligence || null,

        recommendations:
          [],

        priority:
          "MEDIUM",

        confidence:
          0,

        status:
          "CREATED"

      }
    );


  },


  /**
   * Adiciona uma recomendação.
   */
  addRecommendation: function(entity, recommendation) {


    entity.data.recommendations.push(
      recommendation
    );


    entity.updatedAt =
      new Date();


    return entity;


  },


  /**
   * Analisa e consolida recomendações.
   */
  analyze: function(entity) {


    entity.data.confidence =
      entity.data.recommendations.length * 10;


    if (entity.data.confidence >= 80) {

      entity.data.priority =
        "VERY_HIGH";

    } else if (entity.data.confidence >= 50) {

      entity.data.priority =
        "HIGH";

    }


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

      priority:
        entity.data.priority,

      confidence:
        entity.data.confidence,

      recommendations:
        entity.data.recommendations.length

    };


  }


};
