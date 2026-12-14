/**
 * ==========================================================
 * PesquisaMercadoForms
 * Reports.gs
 * ----------------------------------------------------------
 * Geração de relatórios consolidados.
 * ==========================================================
 */


var Reports = {


  /**
   * Gera relatório executivo.
   */
  generate: function(sheet) {


    var analysis =
      Analytics.generateReport(
        sheet
      );


    return {

      title:
        "PesquisaMercadoForms Report",


      generatedAt:
        new Date(),


      data:
        analysis

    };

  },


  /**
   * Exporta resumo em formato texto.
   */
  generateSummaryText: function(report) {


    return [

      report.title,

      "",

      "Total de respostas: " +
        report.data.summary.totalResponses,

      "Gerado em: " +
        report.generatedAt

    ].join("\n");


  }


};
