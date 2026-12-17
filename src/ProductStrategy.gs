/**
 * ==========================================================
 * PesquisaMercadoForms
 * ProductStrategy.gs
 * ----------------------------------------------------------
 * Estratégia de Produto baseada em evidências.
 *
 * Utiliza EntityFactory para padronização das entidades.
 * ==========================================================
 */

var ProductStrategy = {


  /**
   * Cria uma estratégia de produto.
   */
  create: function(data) {

    return EntityFactory.create(
      "PRODUCT_STRATEGY",
      {

        name: data.name || "",

        objective: data.objective || "",

        targetSegment: data.targetSegment || "",

        opportunities: data.opportunities || [],

        initiatives: data.initiatives || [],

        metrics: data.metrics || {},

        source: "PRODUCT_INTELLIGENCE"

      }
    );

  },


  /**
   * Adiciona uma oportunidade.
   */
  addOpportunity: function(strategy, opportunity) {

    strategy.data.opportunities.push(opportunity);

    strategy.updatedAt = new Date();

    return strategy;

  },


  /**
   * Adiciona uma iniciativa.
   */
  addInitiative: function(strategy, initiative) {

    strategy.data.initiatives.push(initiative);

    strategy.updatedAt = new Date();

    return strategy;

  },


  /**
   * Atualiza métricas.
   */
  updateMetrics: function(strategy, metrics) {

    strategy.data.metrics = metrics;

    strategy.updatedAt = new Date();

    return strategy;

  },


  /**
   * Altera status da estratégia.
   */
  setStatus: function(strategy, status) {

    return EntityFactory.setStatus(
      strategy,
      status
    );

  },


  /**
   * Retorna resumo da estratégia.
   */
  summarize: function(strategy) {

    return {

      id: strategy.id,

      type: strategy.type,

      name: strategy.data.name,

      objective: strategy.data.objective,

      opportunities:
        strategy.data.opportunities.length,

      initiatives:
        strategy.data.initiatives.length,

      status: strategy.status,

      version: strategy.version

    };

  }


};

  }

};
