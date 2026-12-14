/**
 * ==========================================================
 * PesquisaMercadoForms
 * ExecutiveDashboard.gs
 * ----------------------------------------------------------
 * Consolidação de inteligência de mercado.
 * ==========================================================
 */


var ExecutiveDashboard = {


  /**
   * Gera visão executiva consolidada.
   */
  generate: function(data) {


    return {

      title:
        "Market Intelligence Dashboard",

      segments:
        data.segments || [],

      topPains:
        data.pains || [],

      opportunities:
        data.opportunities || [],

      trends:
        data.trends || [],

      generatedAt:
        new Date(),

      status:
        "GENERATED"

    };


  },


  /**
   * Retorna resumo executivo.
   */
  summary: function(dashboard) {


    return {

      mainSegment:
        dashboard.segments[0] || null,

      mainPain:
        dashboard.topPains[0] || null,

      topOpportunity:
        dashboard.opportunities[0] || null,

      mainTrend:
        dashboard.trends[0] || null

    };


  }


};
