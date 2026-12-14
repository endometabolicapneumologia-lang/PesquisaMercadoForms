/**
 * ==========================================================
 * PesquisaMercadoForms
 * ValidationEngine.gs
 * ----------------------------------------------------------
 * Avaliação de evidências de hipóteses.
 * ==========================================================
 */


var ValidationEngine = {


  /**
   * Calcula score de validação.
   */
  calculateScore: function(data) {


    var score = 0;


    score +=
      this.evaluateEvidence(
        data.evidenceCount
      );


    score +=
      this.evaluateConsistency(
        data.consistency
      );


    score +=
      this.evaluateInterest(
        data.interestLevel
      );


    return Math.min(
      score,
      5
    );


  },


  /**
   * Avalia quantidade de evidências.
   */
  evaluateEvidence: function(value) {


    if (value >= 20) {

      return 2;

    }


    if (value >= 10) {

      return 1.5;

    }


    if (value >= 5) {

      return 1;

    }


    return 0.5;


  },


  /**
   * Avalia consistência.
   */
  evaluateConsistency: function(value) {


    return value || 0;


  },


  /**
   * Avalia interesse.
   */
  evaluateInterest: function(value) {


    return value || 0;


  },


  /**
   * Classifica validação.
   */
  classify: function(score) {


    if (score >= 4) {

      return "VALIDATED";

    }


    if (score >= 2.5) {

      return "PARTIAL";

    }


    return "INSUFFICIENT";


  }


};
