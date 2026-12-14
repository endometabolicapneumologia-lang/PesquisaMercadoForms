/**
 * ==========================================================
 * PesquisaMercadoForms
 * AIReports.gs
 * ----------------------------------------------------------
 * Geração de relatórios executivos baseados em insights.
 * ==========================================================
 */


var AIReports = {


  /**
   * Cria relatório executivo.
   */
  generate: function(insights) {


    return {

      title:
        "AI Market Research Report",

      totalInsights:
        insights.length,

      insights:
        insights,

      generatedAt:
        new Date(),

      status:
        "GENERATED"

    };


  },


  /**
   * Cria resumo dos principais insights.
   */
  summary: function(insights) {


    return insights.map(function(insight) {


      return {

        title:
          insight.title,

        priority:
          insight.priority,

        category:
          insight.category

      };


    });


  }


};
