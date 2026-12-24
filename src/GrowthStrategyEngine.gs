/**
 * ==========================================================
 * PesquisaMercadoForms
 *
 * GrowthStrategyEngine.gs
 *
 * Version: 3.5.0
 *
 * Customer Growth Intelligence
 * Growth Strategy Engine
 * ==========================================================
 */

var GrowthStrategyEngine = {


  /**
   * Gera estratégia de crescimento.
   */
  analyze: function(data) {

    var strategy =
      "MAINTAIN_RELATIONSHIP";


    var priority =
      "LOW";


    if (
      data.expansion === true
    ) {

      strategy =
        "EXPAND_CUSTOMER";


      priority =
        "HIGH";

    }
    else if (
      data.upsell === true
    ) {

      strategy =
        "UPSELL_CUSTOMER";


      priority =
        "MEDIUM";

    }
    else if (
      data.crossSell > 0
    ) {

      strategy =
        "CROSS_SELL_CUSTOMER";


      priority =
        "MEDIUM";

    }


    return {

      customer:
        data.customer || "",


      strategy:
        strategy,


      priority:
        priority,


      timestamp:
        new Date()

    };

  },


  /**
   * Verifica ação prioritária.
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

      strategy:
        result.strategy,

      priority:
        result.priority

    };

  }


};
