/**
 * ==========================================================
 * PesquisaMercadoForms
 * Analytics.gs
 * ----------------------------------------------------------
 * Camada de análise dos dados coletados.
 * ==========================================================
 */


var Analytics = {


  /**
   * Gera resumo geral da pesquisa.
   */
  generateSummary: function(sheet) {

    var total =
      Metrics.countResponses(sheet);


    return {

      totalResponses: total,

      generatedAt:
        new Date()

    };

  },


  /**
   * Analisa distribuição de respostas.
   */
  analyzeQuestion: function(sheet, columnIndex) {

    return {

      distribution:
        Metrics.groupBy(
          sheet,
          columnIndex
        )

    };

  },


  /**
   * Gera relatório inicial.
   */
  generateReport: function(sheet) {

    return {

      summary:
        this.generateSummary(sheet),

      createdAt:
        new Date()

    };

  }


};
