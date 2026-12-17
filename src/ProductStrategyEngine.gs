/**
 * ==========================================================
 * PesquisaMercadoForms
 *
 * ProductStrategyEngine.gs
 *
 * Version: 2.3.0
 *
 * Strategic Product Strategy Engine
 * ==========================================================
 */

var ProductStrategyEngine = {


  /**
   * Create product strategy entity
   */
  create: function(data) {

    return {

      id: Utilities.getUuid(),

      type: "PRODUCT_STRATEGY",

      createdAt: new Date(),

      objective:
        data.objective || null,

      strategicIntelligence:
        data.strategicIntelligence || null,

      opportunities:
        data.opportunities || [],

      initiatives:
        [],

      alignmentScore:
        0,

      roadmapDirection:
        "UNDEFINED",

      status:
        "CREATED"

    };

  },


  /**
   * Generate product strategy
   */
  generate: function(strategy) {


    strategy.initiatives =
      this.generateInitiatives(
        strategy.opportunities
      );


    strategy.alignmentScore =
      this.calculateAlignment(
        strategy
      );


    strategy.roadmapDirection =
      this.defineRoadmapDirection(
        strategy.alignmentScore
      );


    strategy.status =
      "GENERATED";


    return strategy;

  },


  /**
   * Transform opportunities into initiatives
   */
  generateInitiatives: function(opportunities) {


    var initiatives = [];


    opportunities.forEach(function(item) {


      initiatives.push({

        title:
          item.title,

        category:
          item.category,

        impact:
          item.score >= 80
            ? "HIGH"
            : "MEDIUM",

        priority:
          item.priority || "NORMAL",

        status:
          "PROPOSED"

      });


    });


    return initiatives;

  },


  /**
   * Calculate strategic alignment
   */
  calculateAlignment: function(strategy) {


    if (!strategy.initiatives.length) {

      return 0;

    }


    var total = 0;


    strategy.initiatives.forEach(function(item) {


      total +=
        item.impact === "HIGH"
          ? 100
          : 50;


    });


    return total /
      strategy.initiatives.length;

  },


  /**
   * Define roadmap direction
   */
  defineRoadmapDirection: function(score) {


    if (score >= 80) {

      return "BUILD_NOW";

    }


    if (score >= 50) {

      return "PLAN_NEXT";

    }


    return "VALIDATE";

  },


  /**
   * Summary
   */
  summarize: function(strategy) {

    return {

      type:
        strategy.type,

      status:
        strategy.status,

      alignmentScore:
        strategy.alignmentScore,

      roadmapDirection:
        strategy.roadmapDirection,

      initiatives:
        strategy.initiatives.length

    };

  }


};
