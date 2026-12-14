/**
 * ==========================================================
 * PesquisaMercadoForms
 * ResultAnalyzer.gs
 * ----------------------------------------------------------
 * Análise de resultados experimentais.
 * ==========================================================
 */


var ResultAnalyzer = {


  /**
   * Analisa resultados.
   */
  analyze: function(data) {


    var score = 0;


    score +=
      this.evaluateConversion(
        data.conversion
      );


    score +=
      this.evaluateImpact(
        data.impact
      );


    return {

      score:
        Math.min(score, 5),

      classification:
        this.classify(score),

      analyzedAt:
        new Date()

    };


  },


  /**
   * Avalia conversão.
   */
  evaluateConversion: function(value) {


    if (value >= 20) {

      return 2;

    }


    if (value >= 10) {

      return 1;

    }


    return 0.5;


  },


  /**
   * Avalia impacto.
   */
  evaluateImpact: function(value) {


    return value || 0;


  },


  /**
   * Classificação.
   */
  classify: function(score) {


    if (score >= 4) {

      return "SUCCESS";

    }


    if (score >= 2.5) {

      return "ITERATE";

    }


    return "FAILED";

  }


};
