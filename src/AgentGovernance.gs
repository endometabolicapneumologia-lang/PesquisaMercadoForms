/**
 * ==========================================================
 * PesquisaMercadoForms
 *
 * AgentGovernance.gs
 *
 * Version: 3.0.0
 *
 * Autonomous AI Platform
 * Agent Governance
 * ==========================================================
 */

var AgentGovernance = {

  /**
   * Cria a governança.
   */
  create: function(data) {

    return EntityFactory.create(
      "AGENT_GOVERNANCE",
      {

        rules:
          data.rules || [],

        decisions:
          [],

        status:
          "CREATED"

      }
    );

  },

  /**
   * Adiciona uma regra.
   */
  addRule: function(entity, rule) {

    entity.data.rules.push(rule);

    entity.updatedAt =
      new Date();

    return entity;

  },

  /**
   * Avalia uma decisão.
   */
  evaluate: function(entity, approved, description) {

    entity.data.decisions.push({

      approved:
        approved,

      description:
        description,

      timestamp:
        new Date()

    });

    entity.data.status =
      approved ? "APPROVED" : "REJECTED";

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

      rules:
        entity.data.rules.length,

      decisions:
        entity.data.decisions.length

    };

  }

};
