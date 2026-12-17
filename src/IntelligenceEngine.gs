/**
 * ==========================================================
 * PesquisaMercadoForms
 * IntelligenceEngine.gs
 * ----------------------------------------------------------
 * Núcleo de inteligência da Product Intelligence Expansion.
 *
 * Responsável por orquestrar análise, padrões e insights.
 *
 * Version: 2.1.0
 * ==========================================================
 */

var IntelligenceEngine = {


  /**
   * Cria uma análise de inteligência.
   */
  create: function(data) {

    return EntityFactory.create(
      "INTELLIGENCE_ANALYSIS",
      {

        source:
          data.source || "SURVEY",

        records:
          data.records || [],

        patterns:
          [],

        insights:
          [],

        recommendations:
          [],

        confidence:
          0,

        status:
          "CREATED"

      }
    );

  },


  /**
   * Executa análise completa.
   */
  analyze: function(analysis) {


    analysis.status =
      "ANALYZING";


    analysis.updatedAt =
      new Date();


    return analysis;

  },


  /**
   * Adiciona padrão identificado.
   */
  addPattern: function(analysis, pattern) {


    analysis.data.patterns.push(
      pattern
    );


    analysis.updatedAt =
      new Date();


    return analysis;

  },


  /**
   * Adiciona insight gerado.
   */
  addInsight: function(analysis, insight) {


    analysis.data.insights.push(
      insight
    );


    analysis.updatedAt =
      new Date();


    return analysis;

  },


  /**
   * Adiciona recomendação.
   */
  addRecommendation: function(
    analysis,
    recommendation
  ) {


    analysis.data.recommendations.push(
      recommendation
    );


    analysis.updatedAt =
      new Date();


    return analysis;

  },


  /**
   * Calcula confiança da análise.
   */
  calculateConfidence: function(analysis) {


    var patterns =
      analysis.data.patterns.length;


    var insights =
      analysis.data.insights.length;


    analysis.data.confidence =
      (
        patterns +
        insights
      ) / 10;


    analysis.status =
      "COMPLETED";


    analysis.updatedAt =
      new Date();


    return analysis;

  },


  /**
   * Retorna resumo.
   */
  summarize: function(analysis) {


    return {

      id:
        analysis.id,

      type:
        analysis.type,

      status:
        analysis.status,

      patterns:
        analysis.data.patterns.length,

      insights:
        analysis.data.insights.length,

      recommendations:
        analysis.data.recommendations.length,

      confidence:
        analysis.data.confidence,

      version:
        analysis.version

    };

  }


};
