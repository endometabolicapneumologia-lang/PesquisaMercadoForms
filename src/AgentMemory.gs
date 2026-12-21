/**
 * ==========================================================
 * PesquisaMercadoForms
 *
 * AgentMemory.gs
 *
 * Version: 2.8.0
 *
 * Multi-Agent Orchestration
 * Agent Memory
 * ==========================================================
 */

var AgentMemory = {


  /**
   * Cria memória do sistema.
   */
  create: function(data) {


    return EntityFactory.create(
      "AGENT_MEMORY",
      {

        memories:
          data.memories || [],


        learnings:
          [],


        status:
          "CREATED"

      }
    );


  },


  /**
   * Armazena memória.
   */
  remember: function(entity, memory) {


    entity.data.memories.push({

      value:
        memory,


      timestamp:
        new Date()

    });


    entity.data.status =
      "REMEMBERED";


    entity.updatedAt =
      new Date();


    return entity;


  },


  /**
   * Registra aprendizado.
   */
  learn: function(entity, learning) {


    entity.data.learnings.push({

      value:
        learning,


      timestamp:
        new Date()

    });


    entity.data.status =
      "LEARNED";


    entity.updatedAt =
      new Date();


    return entity;


  },


  /**
   * Recupera memórias.
   */
  recall: function(entity) {


    return entity.data.memories;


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


      memories:
        entity.data.memories.length,


      learnings:
        entity.data.learnings.length


    };


  }


};
