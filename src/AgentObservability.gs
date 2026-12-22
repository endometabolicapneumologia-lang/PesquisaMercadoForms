/**
 * ==========================================================
 * PesquisaMercadoForms
 *
 * AgentObservability.gs
 *
 * Version: 3.0.0
 *
 * Autonomous AI Platform
 * Agent Observability
 * ==========================================================
 */

var AgentObservability = {

  /**
   * Cria observabilidade.
   */
  create: function(data) {

    return EntityFactory.create(
      "AGENT_OBSERVABILITY",
      {

        events:
          data.events || [],

        metrics:
          [],

        status:
          "CREATED"

      }
    );

  },

  /**
   * Registra evento.
   */
  addEvent: function(entity, event) {

    entity.data.events.push({

      value: event,
      timestamp: new Date()

    });

    entity.updatedAt = new Date();

    return entity;

  },

  /**
   * Registra métrica.
   */
  addMetric: function(entity, metric) {

    entity.data.metrics.push({

      value: metric,
      timestamp: new Date()

    });

    entity.data.status = "MONITORING";

    entity.updatedAt = new Date();

    return entity;

  },

  /**
   * Resumo.
   */
  summarize: function(entity) {

    return {

      id: entity.id,
      type: entity.type,
      status: entity.data.status,
      events: entity.data.events.length,
      metrics: entity.data.metrics.length

    };

  }

};
