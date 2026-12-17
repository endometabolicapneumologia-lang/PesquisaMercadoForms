/**
 * ==========================================================
 * PesquisaMercadoForms
 * OpportunityEngine.gs
 * ----------------------------------------------------------
 * Identifica, avalia e prioriza oportunidades de produto.
 * ==========================================================
 */

var OpportunityEngine = {

  /**
   * Cria uma oportunidade.
   */
  create: function(data) {

    return {

      id: Utilities.getUuid(),

      title: data.title || "",

      description: data.description || "",

      segment: data.segment || "",

      impact: data.impact || 0,

      confidence: data.confidence || 0,

      effort: data.effort || 0,

      priority: 0,

      evidence: data.evidence || [],

      createdAt: new Date(),

      updatedAt: new Date()

    };

  },

  /**
   * Calcula prioridade usando uma fórmula simples.
   */
  calculatePriority: function(opportunity) {

    if (opportunity.effort <= 0) {
      opportunity.priority = 0;
      return opportunity;
    }

    opportunity.priority =
      (opportunity.impact * opportunity.confidence) /
      opportunity.effort;

    opportunity.updatedAt = new Date();

    return opportunity;

  },

  /**
   * Adiciona uma evidência.
   */
  addEvidence: function(opportunity, evidence) {

    opportunity.evidence.push(evidence);
    opportunity.updatedAt = new Date();

    return opportunity;

  },

  /**
   * Ordena oportunidades pela prioridade.
   */
  rank: function(opportunities) {

    return opportunities.sort(function(a, b) {
      return b.priority - a.priority;
    });

  },

  /**
   * Retorna um resumo.
   */
  summarize: function(opportunity) {

    return {

      id: opportunity.id,

      title: opportunity.title,

      priority: opportunity.priority,

      impact: opportunity.impact,

      confidence: opportunity.confidence,

      effort: opportunity.effort

    };

  }

};
