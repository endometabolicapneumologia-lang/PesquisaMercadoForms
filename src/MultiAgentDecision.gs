/**
 * ==========================================================
 * PesquisaMercadoForms
 *
 * MultiAgentDecision.gs
 *
 * Version: 2.8.0
 *
 * Multi-Agent Orchestration
 * Collective Decision Engine
 * ==========================================================
 */

var MultiAgentDecision = {


  /**
   * Cria decisão multi-agente.
   */
  create: function(data) {


    return EntityFactory.create(
      "MULTI_AGENT_DECISION",
      {

        recommendations:
          data.recommendations || [],


        consensus:
          null,


        priority:
          null,


        status:
          "CREATED"

      }
    );


  },


  /**
   * Analisa consenso.
   */
  analyze: function(entity) {


    var total =
      entity.data.recommendations.length;


    entity.data.consensus =
      total > 0
        ? "AGREED"
        : "NO_DATA";


    entity.data.priority =
      total >= 3
        ? "HIGH"
        : "MEDIUM";


    entity.data.status =
      "ANALYZED";


    entity.updatedAt =
      new Date();


    return entity;


  },


  /**
   * Adiciona recomendação.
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


      consensus:
        entity.data.consensus,


      priority:
        entity.data.priority,


      recommendations:
        entity.data.recommendations.length


    };


  }


};
