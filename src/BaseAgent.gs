/**
 * ==========================================================
 * PesquisaMercadoForms
 *
 * BaseAgent.gs
 *
 * Version: 2.7.0
 *
 * AI Agent Layer
 * Base Agent
 * ==========================================================
 */

var BaseAgent = {


  /**
   * Cria um agente.
   */
  create: function(data) {


    return EntityFactory.create(
      "AI_AGENT",
      {

        name:
          data.name || "Unnamed Agent",


        role:
          data.role || "GENERAL",


        inputs:
          data.inputs || [],


        outputs:
          [],


        status:
          "CREATED"

      }
    );


  },


  /**
   * Processa entrada.
   */
  analyze: function(entity) {


    entity.data.outputs =
      entity.data.inputs.map(function(input) {

        return {

          type:
            "AGENT_ANALYSIS",

          result:
            input

        };

      });


    entity.data.status =
      "ANALYZED";


    entity.updatedAt =
      new Date();


    return entity;


  },


  /**
   * Adiciona entrada.
   */
  addInput: function(entity, input) {


    entity.data.inputs.push(
      input
    );


    entity.updatedAt =
      new Date();


    return entity;


  },


  /**
   * Resumo do agente.
   */
  summarize: function(entity) {


    return {

      id:
        entity.id,


      name:
        entity.data.name,


      role:
        entity.data.role,


      status:
        entity.data.status,


      outputs:
        entity.data.outputs.length


    };


  }


};
