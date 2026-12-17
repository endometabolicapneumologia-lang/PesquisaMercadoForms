/**
 * ==========================================================
 * PesquisaMercadoForms
 *
 * StrategicIntelligenceEngine.gs
 *
 * Version: 2.3.0
 *
 * Strategic Product Intelligence Core
 * ==========================================================
 */

var StrategicIntelligenceEngine = {


  /**
   * Create strategic intelligence entity
   */
  create: function(data) {

    return {

      id: Utilities.getUuid(),

      type: "STRATEGIC_INTELLIGENCE",

      createdAt: new Date(),

      marketSignals:
        data.marketSignals || [],

      opportunities:
        data.opportunities || [],

      recommendations:
        data.recommendations || [],

      strategicScore: 0,

      priority: "UNDEFINED",

      status: "CREATED"

    };

  },


  /**
   * Analyze strategic relevance
   */
  analyze: function(entity) {

    var opportunityScore =
      this.calculateOpportunityScore(
        entity.opportunities
      );


    var recommendationScore =
      this.calculateRecommendationScore(
        entity.recommendations
      );


    entity.strategicScore =
      (
        opportunityScore +
        recommendationScore
      ) / 2;


    entity.priority =
      this.calculatePriority(
        entity.strategicScore
      );


    entity.status =
      "ANALYZED";


    return entity;

  },


  /**
   * Calculate opportunity impact
   */
  calculateOpportunityScore: function(opportunities) {

    if (!opportunities.length) {
      return 0;
    }


    var total = 0;


    opportunities.forEach(function(item){

      total += item.score || 0;

    });


    return total / opportunities.length;

  },


  /**
   * Calculate recommendation strength
   */
  calculateRecommendationScore: function(recommendations) {

    if (!recommendations.length) {
      return 0;
    }


    var total = 0;


    recommendations.forEach(function(item){

      total +=
        (item.confidence || 0) * 100;

    });


    return total / recommendations.length;

  },


  /**
   * Strategic priority classification
   */
  calculatePriority: function(score) {


    if (score >= 80) {

      return "STRATEGIC_PRIORITY";

    }


    if (score >= 50) {

      return "HIGH_PRIORITY";

    }


    if (score >= 25) {

      return "MEDIUM_PRIORITY";

    }


    return "LOW_PRIORITY";

  },


  /**
   * Summary
   */
  summarize: function(entity) {

    return {

      id: entity.id,

      type: entity.type,

      status: entity.status,

      strategicScore:
        entity.strategicScore,

      priority:
        entity.priority,

      opportunities:
        entity.opportunities.length,

      recommendations:
        entity.recommendations.length

    };

  }


};
