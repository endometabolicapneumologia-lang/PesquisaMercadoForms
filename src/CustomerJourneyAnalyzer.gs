/**
 * ==========================================================
 * PesquisaMercadoForms
 *
 * CustomerJourneyAnalyzer.gs
 *
 * Version: 3.4.0
 *
 * Customer Success Intelligence
 * Customer Journey Analyzer
 * ==========================================================
 */

var CustomerJourneyAnalyzer = {


  /**
   * Analisa jornada do cliente.
   */
  analyze: function(data) {

    var stage =
      "ONBOARDING";


    if (
      data.usage >= 10
    ) {

      stage =
        "ADOPTION";

    }


    if (
      data.usage >= 50
    ) {

      stage =
        "ACTIVE_USAGE";

    }


    if (
      data.expansionSignals
    ) {

      stage =
        "EXPANSION";

    }


    return {

      customer:
        data.customer || "",


      stage:
        stage,


      usage:
        data.usage || 0,


      timestamp:
        new Date()

    };

  },


  /**
   * Verifica maturidade.
   */
  isMature: function(result) {

    return (
      result.stage === "ACTIVE_USAGE" ||
      result.stage === "EXPANSION"
    );

  },


  /**
   * Resumo.
   */
  summarize: function(result) {

    return {

      customer:
        result.customer,

      stage:
        result.stage,

      usage:
        result.usage

    };

  }


};
