/**
 * ==========================================================
 * PesquisaMercadoForms
 * FeaturePrioritizer.gs
 * ----------------------------------------------------------
 * Responsável pela priorização de funcionalidades.
 * ==========================================================
 */

var FeaturePrioritizer = {

  /**
   * Cria uma funcionalidade.
   */
  create: function(data) {

    return {

      id: Utilities.getUuid(),

      name: data.name || "",

      description: data.description || "",

      opportunity: data.opportunity || "",

      customerValue: data.customerValue || 0,

      businessValue: data.businessValue || 0,

      strategicAlignment: data.strategicAlignment || 0,

      effort: data.effort || 1,

      risk: data.risk || 0,

      priority: 0,

      createdAt: new Date(),

      updatedAt: new Date()

    };

  },

  /**
   * Calcula uma prioridade simples.
   */
  calculatePriority: function(feature) {

    var value =
      feature.customerValue +
      feature.businessValue +
      feature.strategicAlignment;

    feature.priority = value / feature.effort;

    feature.updatedAt = new Date();

    return feature;

  },

  /**
   * Ordena funcionalidades por prioridade.
   */
  rank: function(features) {

    return features.sort(function(a, b) {

      return b.priority - a.priority;

    });

  },

  /**
   * Retorna a melhor funcionalidade.
   */
  best: function(features) {

    if (!features || features.length === 0) {
      return null;
    }

    this.rank(features);

    return features[0];

  },

  /**
   * Resume uma funcionalidade.
   */
  summarize: function(feature) {

    return {

      id: feature.id,

      name: feature.name,

      priority: feature.priority,

      customerValue: feature.customerValue,

      businessValue: feature.businessValue,

      effort: feature.effort,

      risk: feature.risk

    };

  }

};
