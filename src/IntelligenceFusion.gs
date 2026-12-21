/**
 * ==========================================================
 * PesquisaMercadoForms
 *
 * IntelligenceFusion.gs
 *
 * Version: 2.4.0
 *
 * Strategic Market Intelligence Expansion
 * Intelligence Fusion
 * ==========================================================
 */

var IntelligenceFusion = {


  /**
   * Cria uma entidade de fusão de inteligência.
   */
  create: function(data) {


    return EntityFactory.create(
      "INTELLIGENCE_FUSION",
      {

        marketIntelligence:
          data.marketIntelligence || null,


        competitiveAnalysis:
          data.competitiveAnalysis || null,


        marketSegmentation:
          data.marketSegmentation || null,


        strategicIntelligence:
          data.strategicIntelligence || null,


        opportunities:
          [],


        recommendations:
          [],


        fusionScore:
          0,


        status:
          "CREATED"

      }
    );


  },


  /**
   * Consolida as inteligências disponíveis.
   */
  analyze: function(entity) {


    var score = 0;


    if (entity.data.marketIntelligence) {
      score += 25;
    }


    if (entity.data.competitiveAnalysis) {
      score += 25;
    }


    if (entity.data.marketSegmentation) {
      score += 25;
    }


    if (entity.data.strategicIntelligence) {
      score += 25;
    }


    entity.data.fusionScore =
      score;


    entity.data.status =
      "ANALYZED";


    entity.updatedAt =
      new Date();


    return entity;


  },


  /**
   * Adiciona uma oportunidade consolidada.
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
   * Adiciona uma recomendação consolidada.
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
   * Retorna um resumo.
   */
  summarize: function(entity) {


    return {

      id:
        entity.id,


      type:
        entity.type,


      status:
        entity.data.status,


      fusionScore:
        entity.data.fusionScore,


      opportunities:
        entity.data.opportunities.length,


      recommendations:
        entity.data.recommendations.length


    };


  }


};
