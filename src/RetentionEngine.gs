/**
 * ==========================================================
 * PesquisaMercadoForms
 *
 * RetentionEngine.gs
 *
 * Version: 3.3.0
 *
 * Customer Intelligence
 * Retention Engine
 * ==========================================================
 */

var RetentionEngine = {

  /**
   * Analisa risco de retenção.
   */
  analyze: function(score) {

    var risk = "LOW";

    var action =
      "CONTINUE_ENGAGEMENT";

    if (score.level === "AT_RISK") {

      risk = "HIGH";

      action =
        "CUSTOMER_REACTIVATION";

    } else if (score.level === "ACTIVE") {

      risk = "MEDIUM";

      action =
        "INCREASE_USAGE";

    }

    return {

      customer:
        score.customer,

      risk:
        risk,

      action:
        action,

      timestamp:
        new Date()

    };

  },


  /**
   * Verifica risco alto.
   */
  needsAttention: function(result) {

    return result.risk === "HIGH";

  },


  /**
   * Resumo.
   */
  summarize: function(result) {

    return {

      customer:
        result.customer,

      risk:
        result.risk,

      action:
        result.action

    };

  }

};
