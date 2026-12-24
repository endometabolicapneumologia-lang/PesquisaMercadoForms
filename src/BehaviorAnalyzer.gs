/**
 * ==========================================================
 * PesquisaMercadoForms
 *
 * BehaviorAnalyzer.gs
 *
 * Version: 3.3.0
 *
 * Customer Intelligence
 * Behavior Analyzer
 * ==========================================================
 */

var BehaviorAnalyzer = {

  /**
   * Analisa comportamento do cliente.
   */
  analyze: function(data) {

    var behavior = "LOW_ACTIVITY";

    if (data.actions >= 10) {

      behavior = "HIGH_ENGAGEMENT";

    } else if (data.actions >= 5) {

      behavior = "ACTIVE";

    }

    return {

      customer:
        data.customer || "",

      actions:
        data.actions || 0,

      behavior:
        behavior,

      timestamp:
        new Date()

    };

  },


  /**
   * Verifica se cliente está engajado.
   */
  isEngaged: function(result) {

    return result.behavior ===
      "HIGH_ENGAGEMENT";

  },


  /**
   * Resumo.
   */
  summarize: function(result) {

    return {

      customer:
        result.customer,

      behavior:
        result.behavior,

      actions:
        result.actions

    };

  }

};
