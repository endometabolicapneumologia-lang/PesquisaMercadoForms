/**
 * ==========================================================
 * PesquisaMercadoForms
 *
 * RecommendationEngine.gs
 *
 * Version: 2.2.0
 *
 * Product Recommendation Engine
 * ==========================================================
 */


var RecommendationEngine = {


  /**
   * Generate recommendation
   */
  generate: function(opportunity) {


    var action =
      this.defineAction(
        opportunity
      );


    return {


      type:
        "PRODUCT_RECOMMENDATION",


      id:
        Utilities.getUuid(),


      opportunity:
        opportunity.title,


      category:
        opportunity.category,


      action:
        action,


      priority:
        opportunity.priority,


      confidence:
        this.calculateConfidence(
          opportunity
        ),


      rationale:
        this.generateRationale(
          opportunity
        ),


      status:
        "ACTIVE"


    };


  },


  /**
   * Define strategic action
   */
  defineAction: function(
    opportunity
  ) {


    if (
      opportunity.priority ===
      "CRITICAL"
    ) {

      return "BUILD_NOW";

    }


    if (
      opportunity.priority ===
      "HIGH"
    ) {

      return "VALIDATE_MVP";

    }


    if (
      opportunity.priority ===
      "MEDIUM"
    ) {

      return "RUN_EXPERIMENT";

    }


    return "MONITOR";


  },


  /**
   * Calculate recommendation confidence
   */
  calculateConfidence: function(
    opportunity
  ) {


    var confidence =

      (
        opportunity.score +
        opportunity.confidence

      )
      /
      20;



    return Number(
      confidence.toFixed(2)
    );


  },


  /**
   * Generate explanation
   */
  generateRationale: function(
    opportunity
  ) {


    return (

      "Opportunity '" +
      opportunity.title +
      "' prioritized based on " +

      "market signal, customer pain, " +
      "trend growth and business impact."

    );


  },


  /**
   * Rank recommendations
   */
  rank: function(
    recommendations
  ) {


    return recommendations.sort(
      function(a, b) {


        return (
          b.confidence -
          a.confidence
        );


      }
    );


  },


  /**
   * Summary
   */
  summarize: function(
    recommendation
  ) {


    return {


      opportunity:
        recommendation.opportunity,


      action:
        recommendation.action,


      priority:
        recommendation.priority,


      confidence:
        recommendation.confidence


    };


  }


};
