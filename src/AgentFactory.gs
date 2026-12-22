/**
 * ==========================================================
 * PesquisaMercadoForms
 *
 * AgentFactory.gs
 *
 * Version: 3.0.0
 *
 * Autonomous AI Platform
 * Agent Factory
 * ==========================================================
 */

var AgentFactory = {

  /**
   * Cria um agente.
   */
  createAgent: function(name, type) {

    return EntityFactory.create(
      "AI_AGENT",
      {

        name:
          name,

        agentType:
          type,

        capabilities:
          [],

        status:
          "CREATED"

      }
    );

  },

  /**
   * Adiciona capacidade ao agente.
   */
  addCapability: function(agent, capability) {

    agent.data.capabilities.push(
      capability
    );

    agent.updatedAt =
      new Date();

    return agent;

  },

  /**
   * Ativa o agente.
   */
  activate: function(agent) {

    agent.data.status =
      "ACTIVE";

    agent.updatedAt =
      new Date();

    return agent;

  },

  /**
   * Resumo.
   */
  summarize: function(agent) {

    return {

      id:
        agent.id,

      type:
        agent.type,

      name:
        agent.data.name,

      status:
        agent.data.status,

      capabilities:
        agent.data.capabilities.length

    };

  }

};
