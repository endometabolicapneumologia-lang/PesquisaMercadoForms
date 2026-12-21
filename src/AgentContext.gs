/**
 * ==========================================================
 * PesquisaMercadoForms
 *
 * AgentContext.gs
 *
 * Version: 2.8.0
 *
 * Multi-Agent Orchestration
 * Shared Agent Context
 * ==========================================================
 */

var AgentContext = {


  /**
   * Cria contexto compartilhado.
   */
  create: function(data) {


    return EntityFactory.create(
      "AGENT_CONTEXT",
      {

        data:
          data.data || {},


        history:
          [],


        status:
          "CREATED"

      }
    );


  },


  /**
   * Atualiza contexto.
   */
  update: function(entity, key, value) {


    entity.data.data[key] =
      value;


    entity.data.history.push({

      key:
        key,

      value:
        value,

      timestamp:
        new Date()

    });


    entity.data.status =
      "UPDATED";


    entity.updatedAt =
      new Date();


    return entity;


  },


  /**
   * Recupera informação.
   */
  get: function(entity, key) {


    return entity.data.data[key];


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


      history:
        entity.data.history.length


    };


  }


};
