/**
 * ==========================================================
 * PesquisaMercadoForms
 *
 * CapabilityManager.gs
 *
 * Version: 3.0.0
 *
 * Autonomous AI Platform
 * Capability Manager
 * ==========================================================
 */

var CapabilityManager = {

  /**
   * Cria o gerenciador de capacidades.
   */
  create: function(data) {

    return EntityFactory.create(
      "CAPABILITY_MANAGER",
      {

        capabilities:
          data.capabilities || [],

        assignments:
          [],

        status:
          "CREATED"

      }
    );

  },

  /**
   * Registra uma capacidade.
   */
  addCapability: function(entity, capability) {

    entity.data.capabilities.push(capability);

    entity.updatedAt =
      new Date();

    return entity;

  },

  /**
   * Associa uma capacidade a um agente.
   */
  assignCapability: function(entity, agentName, capability) {

    entity.data.assignments.push({

      agent:
        agentName,

      capability:
        capability,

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

      capabilities:
        entity.data.capabilities.length,

      assignments:
        entity.data.assignments.length

    };

  }

};
