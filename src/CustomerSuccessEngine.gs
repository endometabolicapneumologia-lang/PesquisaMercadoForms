/**
 * ==========================================================
 * PesquisaMercadoForms
 *
 * CustomerSuccessEngine.gs
 *
 * Version: 3.4.0
 *
 * Customer Success Intelligence
 * Customer Success Engine
 * ==========================================================
 */

var CustomerSuccessEngine = {


  /**
   * Analisa situação do cliente.
   */
  analyze: function(data) {

    var action =
      "CONTINUE_SUCCESS_MONITORING";


    if (
      data.churnRisk === "HIGH_RISK"
    ) {

      action =
        "CUSTOMER_RECOVERY";

    }
    else if (
      data.success === "HIGH_SUCCESS"
    ) {

      action =
        "EXPANSION_OPPORTUNITY";

    }
    else if (
      data.health === "WARNING"
    ) {

      action =
        "CUSTOMER_ASSISTANCE";

    }


    return {

      customer:
        data.customer || "",


      action:
        action,


      priority:
        this.calculatePriority(
          data
        ),


      timestamp:
        new Date()

    };

  },


  /**
   * Calcula prioridade.
   */
  calculatePriority: function(data) {


    if (
      data.churnRisk === "HIGH_RISK"
    ) {

      return "HIGH";

    }


    if (
      data.health === "WARNING"
    ) {

      return "MEDIUM";

    }


    return "LOW";


  },


  /**
   * Verifica necessidade de ação.
   */
  needsAction: function(result) {

    return (
      result.priority !== "LOW"
    );

  },


  /**
   * Resumo.
   */
  summarize: function(result) {

    return {

      customer:
        result.customer,

      action:
        result.action,

      priority:
        result.priority

    };

  }


};
