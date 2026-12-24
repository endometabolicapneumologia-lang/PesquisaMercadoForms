/**
 * ==========================================================
 * PesquisaMercadoForms
 *
 * EngagementScore.gs
 *
 * Version: 3.3.0
 *
 * Customer Intelligence
 * Engagement Score
 * ==========================================================
 */

var EngagementScore = {

  /**
   * Calcula score de engajamento.
   */
  calculate: function(data) {

    var score = 0;

    score += (data.actions || 0) * 10;

    if (score > 100) {
      score = 100;
    }

    return {

      customer:
        data.customer || "",

      score:
        score,

      level:
        this.classify(score),

      timestamp:
        new Date()

    };

  },


  /**
   * Classifica cliente.
   */
  classify: function(score) {

    if (score >= 90) {
      return "HIGHLY_ENGAGED";
    }

    if (score >= 50) {
      return "ACTIVE";
    }

    return "AT_RISK";

  },


  /**
   * Verifica risco.
   */
  isAtRisk: function(result) {

    return result.level === "AT_RISK";

  },


  /**
   * Resumo.
   */
  summarize: function(result) {

    return {

      customer:
        result.customer,

      score:
        result.score,

      level:
        result.level

    };

  }

};
