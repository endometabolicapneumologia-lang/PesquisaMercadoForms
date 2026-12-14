/**
 * ==========================================================
 * PesquisaMercadoForms
 * MarketFitScore.gs
 * ----------------------------------------------------------
 * Cálculo de aderência de mercado.
 * ==========================================================
 */


var MarketFitScore = {


  /**
   * Calcula Market Fit Score.
   */
  calculate: function(data) {


    var score =

      (data.problem * 0.30) +

      (data.segment * 0.20) +

      (data.willingnessToPay * 0.25) +

      (data.urgency * 0.15) +

      (data.marketPotential * 0.10);


    return Number(
      score.toFixed(2)
    );


  },


  /**
   * Classifica oportunidade.
   */
  classify: function(score) {


    if (score >= 4.5) {

      return "EXCELLENT_OPPORTUNITY";

    }


    if (score >= 3.5) {

      return "GOOD_OPPORTUNITY";

    }


    if (score >= 2.5) {

      return "MODERATE_OPPORTUNITY";

    }


    return "LOW_FIT";


  },


  /**
   * Gera relatório.
   */
  report: function(data) {


    var score =
      this.calculate(data);


    return {

      score:
        score,

      classification:
        this.classify(score),

      generatedAt:
        new Date()

    };


  }


};
