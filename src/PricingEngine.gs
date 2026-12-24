/**
 * ==========================================================
 * PesquisaMercadoForms
 *
 * PricingEngine.gs
 *
 * Version: 3.2.0
 *
 * Commercial MVP
 * Pricing Engine
 * ==========================================================
 */

var PricingEngine = {

  /**
   * Retorna os planos disponíveis.
   */
  getPlans: function() {

    return {

      FREE: {
        projects: 3,
        analyses: 10
      },

      PRO: {
        projects: 25,
        analyses: 100
      },

      BUSINESS: {
        projects: -1,
        analyses: -1
      }

    };

  },

  /**
   * Obtém um plano específico.
   */
  getPlan: function(name) {

    return this.getPlans()[name] || null;

  },

  /**
   * Verifica se um plano existe.
   */
  exists: function(name) {

    return this.getPlan(name) !== null;

  }

};
