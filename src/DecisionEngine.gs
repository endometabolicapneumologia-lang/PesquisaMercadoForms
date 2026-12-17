/**
 * ==========================================================
 * PesquisaMercadoForms
 *
 * DecisionEngine.gs
 *
 * Version: 2.3.0
 *
 * Strategic Product Decision Engine
 * ==========================================================
 */


var DecisionEngine = {


  /**
   * Cria uma decisão.
   */
  create: function(data) {


    return {

      id:
        Utilities.getUuid(),


      context:
        data.context || "",


      insight:
        data.insight || "",


      options:
        data.options || [],


      criteria:
        data.criteria || [],


      strategicContext:
        data.strategicContext || null,


      opportunity:
        data.opportunity || null,


      strategy:
        data.strategy || null,


      roadmapItem:
        data.roadmapItem || null,


      recommendation:
        null,


      strategicDecision:
        "UNDEFINED",


      decisionScore:
        0,


      confidence:
        0,


      createdAt:
        new Date()

    };


  },


  /**
   * Avalia opções existentes.
   */
  evaluate: function(decision) {


    var best =
      null;


    decision.options.forEach(function(option) {


      if (
        !best ||
        option.score > best.score
      ) {

        best = option;

      }


    });


    decision.recommendation =
      best;


    return decision;


  },


  /**
   * Analisa decisão estratégica.
   */
  analyze: function(decision) {


    decision.decisionScore =
      this.calculateScore(
        decision
      );


    decision.strategicDecision =
      this.defineDecision(
        decision.decisionScore
      );


    decision.confidence =
      this.calculateConfidence(
        decision.decisionScore
      );


    return decision;


  },


  /**
   * Calcula score estratégico.
   */
  calculateScore: function(decision) {


    var score =
      0;


    if (decision.opportunity) {

      score +=
        decision.opportunity.score || 0;

    }


    if (decision.strategy) {

      score +=
        decision.strategy.alignmentScore || 0;

    }


    if (
      decision.roadmapItem &&
      decision.roadmapItem.executionStage === "NOW"
    ) {

      score += 100;

    }


    return score / 3;


  },


  /**
   * Define decisão.
   */
  defineDecision: function(score) {


    if (score >= 80) {

      return "BUILD_NOW";

    }


    if (score >= 50) {

      return "VALIDATE_NEXT";

    }


    if (score >= 25) {

      return "MONITOR";

    }


    return "DISCARD";


  },


  /**
   * Calcula confiança.
   */
  calculateConfidence: function(score) {


    return Math.min(
      score / 100,
      1
    );


  },


  /**
   * Retorna recomendação.
   */
  recommend: function(decision) {


    return {


      action:
        decision.recommendation
          ? decision.recommendation.name
          : decision.strategicDecision,


      score:
        decision.recommendation
          ? decision.recommendation.score
          : decision.decisionScore,


      confidence:
        decision.confidence


    };


  }


};
