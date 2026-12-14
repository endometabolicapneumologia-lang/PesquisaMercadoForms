/**
 * ==========================================================
 * PesquisaMercadoForms
 * OpportunityScore.gs
 * ----------------------------------------------------------
 * Cálculo de prioridade das oportunidades de mercado.
 * ==========================================================
 */


var OpportunityScore = {


  /**
   * Calcula score da oportunidade.
   */
  calculate: function(criteria) {


    return (

      (criteria.frequency || 0) * 0.30 +

      (criteria.impact || 0) * 0.25 +

      (criteria.willingnessToPay || 0) * 0.20 +

      (criteria.marketPotential || 0) * 0.15 +

      (criteria.implementationEase || 0) * 0.10

    );


  },


  /**
   * Classifica prioridade.
   */
  classify: function(score) {


    if (score >= 4.5) {

      return "VERY_HIGH";

    }


    if (score >= 3.5) {

      return "HIGH";

    }


    if (score >= 2.5) {

      return "MEDIUM";

    }


    if (score >= 1.5) {

      return "LOW";

    }


    return "VERY_LOW";


  },


  /**
   * Gera oportunidade estruturada.
   */
  create: function(name, criteria) {


    var score =
      this.calculate(criteria);


    return {

      opportunity: name,

      score: score,

      priority:
        this.classify(score),

      criteria: criteria,

      createdAt:
        new Date()

    };


  }


};
