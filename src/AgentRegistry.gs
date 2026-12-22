/**
 * ==========================================================
 * PesquisaMercadoForms
 *
 * AgentRegistry.gs
 *
 * Version: 3.0.0
 *
 * Autonomous AI Platform
 * Agent Registry
 * ==========================================================
 */

var AgentRegistry = {

  /**
   * Cria o registro de agentes.
   */
  create: function(data) {

    return EntityFactory.create(
      "AGENT_REGISTRY",
      {

        agents:
          data.agents || [],

        status:
          "CREATED"

      }
    );

  },

  /**
   * Registra um agente.
   */
  register: function(entity, agent) {

    entity.data.agents.push(agent);

    entity.data.status =
      "REGISTERED";

    entity.updatedAt =
      new Date();

    return entity;

  },

  /**
   * Lista agentes registrados.
   */
  list: function(entity) {

    return entity.data.agents;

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

      agents:
        entity.data.agents.length

    };

  }

};
