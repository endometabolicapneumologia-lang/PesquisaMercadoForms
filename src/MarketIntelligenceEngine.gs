/**
 * ==========================================================
 * PesquisaMercadoForms
 *
 * MarketIntelligenceEngine.gs
 *
 * Version: 2.2.0
 *
 * Market Intelligence Automation Core
 * ==========================================================
 */


var MarketIntelligenceEngine = {


  /**
   * Creates a market intelligence analysis
   */
  create: function(data) {


    return EntityFactory.create(
      "MARKET_INTELLIGENCE",
      {

        source:
          data.source || "SURVEY",


        records:
          data.records || [],


        signals:
          [],


        trends:
          [],


        opportunities:
          [],


        recommendations:
          [],


        confidence:
          0,


        status:
          "CREATED"

      }
    );

  },


  /**
   * Collect market signals
   */
  collectSignals: function(intelligence, signals) {


    intelligence.data.signals =
      signals || [];


    intelligence.data.status =
      "SIGNALS_COLLECTED";


    intelligence.updatedAt =
      new Date();


    return intelligence;

  },


  /**
   * Add detected trend
   */
  addTrend: function(intelligence, trend) {


    intelligence.data.trends.push(
      trend
    );


    intelligence.updatedAt =
      new Date();


    return intelligence;

  },


  /**
   * Add opportunity
   */
  addOpportunity: function(
    intelligence,
    opportunity
  ) {


    intelligence.data.opportunities.push(
      opportunity
    );


    intelligence.updatedAt =
      new Date();


    return intelligence;

  },


  /**
   * Add recommendation
   */
  addRecommendation: function(
    intelligence,
    recommendation
  ) {


    intelligence.data.recommendations.push(
      recommendation
    );


    intelligence.updatedAt =
      new Date();


    return intelligence;

  },


  /**
   * Calculate intelligence confidence
   */
  calculateConfidence: function(
    intelligence
  ) {


    var signals =
      intelligence.data.signals.length;


    var trends =
      intelligence.data.trends.length;


    var opportunities =
      intelligence.data.opportunities.length;


    var recommendations =
      intelligence.data.recommendations.length;


    intelligence.data.confidence =
      (
        signals +
        trends +
        opportunities +
        recommendations
      ) / 10;


    intelligence.data.status =
      "COMPLETED";


    return intelligence;

  },


  /**
   * Summary
   */
  summarize: function(
    intelligence
  ) {


    return {


      id:
        intelligence.id,


      type:
        intelligence.type,


      status:
        intelligence.data.status,


      signals:
        intelligence.data.signals.length,


      trends:
        intelligence.data.trends.length,


      opportunities:
        intelligence.data.opportunities.length,


      recommendations:
        intelligence.data.recommendations.length,


      confidence:
        intelligence.data.confidence


    };

  }


};
