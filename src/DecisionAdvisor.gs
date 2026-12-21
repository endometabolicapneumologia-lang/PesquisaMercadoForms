/**
 * ==========================================================
 * PesquisaMercadoForms
 *
 * DecisionAdvisor.gs
 *
 * Version: 2.5.0
 *
 * AI Strategic Decision Intelligence
 * Decision Advisor
 * ==========================================================
 */

var DecisionAdvisor = {


  /**
   * Cria uma análise de decisão.
   */
  create: function(data) {


    return EntityFactory.create(
      "DECISION_ADVISOR",
      {

        insight:
          data.insight || null,


        options:
          [],


        recommendation:
          null,


        impactScore:
          0,


        status:
          "CREATED"

      }
    );


  },


  /**
   * Adiciona uma opção de decisão.
   */
  addOption: function(entity, option) {


    entity.data.options.push(
      option
    );


    entity.updatedAt =
      new Date();


    return entity;


  },


  /**
   * Analisa opções e recomenda uma decisão.
   */
  analyze: function(entity) {


    if (entity.data.options.length > 0) {


      entity.data.recommendation =
        entity.data.options[0];


      entity.data.impactScore =
        entity.data.options.length * 20;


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


      options:
        entity.data.options.length,


      recommendation:
        entity.data.recommendation,


      impactScore:
        entity.data.impactScore


    };


  }


};
