/**
 * ==========================================================
 * PesquisaMercadoForms
 *
 * OpportunityRanking.gs
 *
 * Version: 2.2.0
 *
 * Market Opportunity Ranking Engine
 * ==========================================================
 */


var OpportunityRanking = {


  /**
   * Create opportunity analysis
   */
  create: function(data) {


    return {


      type:
        "MARKET_OPPORTUNITY",


      id:
        Utilities.getUuid(),


      title:
        data.title || "",


      category:
        data.category || "UNKNOWN",


      marketSignal:
        data.marketSignal || 0,


      customerPain:
        data.customerPain || 0,


      trendGrowth:
        data.trendGrowth || 0,


      businessImpact:
        data.businessImpact || 0,


      confidence:
        data.confidence || 0,


      effort:
        data.effort || 1,


      score:
        0,


      priority:
        "LOW",


      status:
        "ACTIVE"


    };


  },


  /**
   * Calculate opportunity score
   */
  calculate: function(opportunity) {


    var value =

      (
        opportunity.marketSignal +
        opportunity.customerPain +
        opportunity.trendGrowth +
        opportunity.businessImpact +
        opportunity.confidence

      )
      /
      opportunity.effort;



    opportunity.score =
      Number(value.toFixed(2));



    opportunity.priority =
      this.calculatePriority(
        opportunity.score
      );



    return opportunity;

  },


  /**
   * Define priority
   */
  calculatePriority: function(score) {


    if (score >= 15) {

      return "CRITICAL";

    }


    if (score >= 10) {

      return "HIGH";

    }


    if (score >= 5) {

      return "MEDIUM";

    }


    return "LOW";


  },


  /**
   * Rank opportunities
   */
  rank: function(opportunities) {


    return opportunities.sort(
      function(a, b) {


        return (
          b.score -
          a.score
        );


      }
    );


  },


  /**
   * Compare opportunities
   */
  compare: function(a, b) {


    return {


      winner:
        a.score >= b.score
          ? a.title
          : b.title,


      difference:
        Math.abs(
          a.score - b.score
        )


    };


  },


  /**
   * Summary
   */
  summarize: function(opportunity) {


    return {


      title:
        opportunity.title,


      score:
        opportunity.score,


      priority:
        opportunity.priority,


      category:
        opportunity.category


    };


  }


};
