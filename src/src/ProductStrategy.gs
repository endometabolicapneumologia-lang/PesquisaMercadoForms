/**
 * ==========================================================
 * PesquisaMercadoForms
 * ProductStrategy.gs
 * ----------------------------------------------------------
 * Estratégia de Produto baseada em evidências.
 * ==========================================================
 */

var ProductStrategy = {

  /**
   * Cria uma estratégia de produto.
   */
  create: function(data) {

    return {

      id: Utilities.getUuid(),

      name: data.name || "",

      objective: data.objective || "",

      targetSegment: data.targetSegment || "",

      opportunities: data.opportunities || [],

      initiatives: data.initiatives || [],

      metrics: data.metrics || {},

      status: data.status || "DRAFT",

      createdAt: new Date(),

      updatedAt: new Date()

    };

  },

  /**
   * Adiciona uma oportunidade.
   */
  addOpportunity: function(strategy, opportunity) {

    strategy.opportunities.push(opportunity);
    strategy.updatedAt = new Date();

    return strategy;

  },

  /**
   * Adiciona uma iniciativa.
   */
  addInitiative: function(strategy, initiative) {

    strategy.initiatives.push(initiative);
    strategy.updatedAt = new Date();

    return strategy;

  },

  /**
   * Atualiza métricas estratégicas.
   */
  updateMetrics: function(strategy, metrics) {

    strategy.metrics = metrics;
    strategy.updatedAt = new Date();

    return strategy;

  },

  /**
   * Altera o status da estratégia.
   */
  setStatus: function(strategy, status) {

    strategy.status = status;
    strategy.updatedAt = new Date();

    return strategy;

  },

  /**
   * Retorna um resumo da estratégia.
   */
  summarize: function(strategy) {

    return {

      id: strategy.id,

      name: strategy.name,

      objective: strategy.objective,

      opportunities: strategy.opportunities.length,

      initiatives: strategy.initiatives.length,

      status: strategy.status

    };

  }

};
