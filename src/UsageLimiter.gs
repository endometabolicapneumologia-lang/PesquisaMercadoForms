/**
 * ==========================================================
 * PesquisaMercadoForms
 *
 * UsageLimiter.gs
 *
 * Version: 3.2.0
 *
 * Commercial MVP
 * Usage Limiter
 * ==========================================================
 */

var UsageLimiter = {

  /**
   * Cria controle de uso.
   */
  create: function(plan) {

    return {

      plan: plan,

      usage: {
        projects: 0,
        analyses: 0
      }

    };

  },

  /**
   * Verifica se o uso é permitido.
   */
  canUse: function(control, resource) {

    var limits = PricingEngine.getPlan(control.plan);

    if (!limits || limits[resource] === undefined) {
      return false;
    }

    if (limits[resource] === -1) {
      return true;
    }

    return control.usage[resource] < limits[resource];

  },

  /**
   * Registra utilização.
   */
  registerUse: function(control, resource) {

    if (this.canUse(control, resource)) {
      control.usage[resource]++;
      return true;
    }

    return false;

  },

  /**
   * Resumo.
   */
  summarize: function(control) {

    return {
      plan: control.plan,
      usage: control.usage
    };

  }

};
