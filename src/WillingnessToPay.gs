/**
 * ==========================================================
 * PesquisaMercadoForms
 * WillingnessToPay.gs
 * ----------------------------------------------------------
 * Análise de disposição para pagamento.
 * ==========================================================
 */


var WillingnessToPay = {


  /**
   * Calcula score de intenção comercial.
   */
  calculate: function(data) {


    var score = 0;


    score +=
      this.evaluateInterest(
        data.interestedUsers
      );


    score +=
      this.evaluatePrice(
        data.averagePrice
      );


    score +=
      this.evaluateUrgency(
        data.urgency
      );


    return Math.min(
      score,
      5
    );


  },


  /**
   * Avalia interesse.
   */
  evaluateInterest: function(value) {


    if (value >= 70) {

      return 2;

    }


    if (value >= 40) {

      return 1;

    }


    return 0.5;


  },


  /**
   * Avalia preço aceito.
   */
  evaluatePrice: function(value) {


    if (value >= 100) {

      return 2;

    }


    if (value >= 50) {

      return 1;

    }


    return 0.5;


  },


  /**
   * Avalia urgência.
   */
  evaluateUrgency: function(value) {


    return value || 0;


  },


  /**
   * Classifica potencial comercial.
   */
  classify: function(score) {


    if (score >= 4) {

      return "HIGH_INTENT";

    }


    if (score >= 2.5) {

      return "MEDIUM_INTENT";

    }


    return "LOW_INTENT";


  }


};
