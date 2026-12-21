/**
 * ==========================================================
 * PesquisaMercadoForms
 *
 * CompetitiveAnalysis.gs
 *
 * Version: 2.4.0
 *
 * Strategic Market Intelligence Expansion
 * Competitive Analysis
 * ==========================================================
 */

var CompetitiveAnalysis = {


  /**
   * Cria uma análise competitiva.
   */
  create: function(data) {


    return EntityFactory.create(
      "COMPETITIVE_ANALYSIS",
      {

        market:

          data.market || "",


        competitors:

          data.competitors || [],


        strengths:

          data.strengths || [],


        weaknesses:

          data.weaknesses || [],


        opportunities:

          data.opportunities || [],


        threats:

          data.threats || [],


        competitiveScore:

          0,


        status:

          "CREATED"

      }
    );


  },


  /**
   * Calcula o score competitivo.
   */
  analyze: function(entity) {


    entity.data.competitiveScore =

      (
        entity.data.strengths.length * 2 +

        entity.data.opportunities.length * 2 +

        entity.data.competitors.length

      ) -

      entity.data.threats.length;


    entity.data.status =

      "ANALYZED";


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


      competitors:
        entity.data.competitors.length,


      strengths:
        entity.data.strengths.length,


      weaknesses:
        entity.data.weaknesses.length,


      opportunities:
        entity.data.opportunities.length,


      threats:
        entity.data.threats.length,


      competitiveScore:
        entity.data.competitiveScore


    };


  }


};
