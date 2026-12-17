/**
 * ==========================================================
 * PesquisaMercadoForms
 *
 * TrendAnalyzer.gs
 *
 * Version: 2.2.0
 *
 * Market Trend Detection Engine
 * ==========================================================
 */


var TrendAnalyzer = {


  /**
   * Analyze market signals
   */
  analyze: function(signals) {


    var trends = [];


    if (!signals || signals.length === 0) {

      return trends;

    }


    signals.forEach(function(signal) {


      var trend =
        this.detectTrend(signal);


      if (trend) {

        trends.push(trend);

      }


    }, this);


    return trends;

  },


  /**
   * Detect individual trend
   */
  detectTrend: function(signal) {


    var frequency =
      signal.frequency || 0;


    var impact =
      signal.impact || "LOW";


    var growth =
      signal.growth || 0;



    var status =
      "STABLE";


    if (growth >= 0.7) {

      status =
        "GROWING";

    }


    if (growth >= 0.9) {

      status =
        "EMERGING";

    }



    return {


      type:
        "MARKET_TREND",


      category:
        signal.category || "UNKNOWN",


      description:
        signal.description || "",


      frequency:
        frequency,


      growth:
        growth,


      impact:
        impact,


      status:
        status,


      confidence:
        this.calculateConfidence(
          frequency,
          growth
        )

    };


  },


  /**
   * Calculate trend confidence
   */
  calculateConfidence: function(
    frequency,
    growth
  ) {


    return (
      frequency +
      growth
    ) / 2;


  },


  /**
   * Rank trends
   */
  rank: function(trends) {


    return trends.sort(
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
  summarize: function(trend) {


    return {


      category:
        trend.category,


      status:
        trend.status,


      impact:
        trend.impact,


      confidence:
        trend.confidence


    };

  }


};
