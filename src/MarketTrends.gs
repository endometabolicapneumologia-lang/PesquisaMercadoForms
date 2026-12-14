/**
 * ==========================================================
 * PesquisaMercadoForms
 * MarketTrends.gs
 * ----------------------------------------------------------
 * Análise de tendências de mercado.
 * ==========================================================
 */


var MarketTrends = {


  /**
   * Identifica tendência baseada em frequência.
   */
  analyzeFrequency: function(data) {


    var trends = [];


    Object.keys(data)
      .forEach(function(key) {


        trends.push({

          topic:
            key,

          occurrences:
            data[key],

          relevance:
            MarketTrends.classify(
              data[key]
            )

        });


      });


    return trends;


  },


  /**
   * Classifica relevância da tendência.
   */
  classify: function(value) {


    if (value >= 10) {

      return "HIGH";

    }


    if (value >= 5) {

      return "MEDIUM";

    }


    return "LOW";


  },


  /**
   * Ordena tendências.
   */
  ranking: function(trends) {


    return trends.sort(function(a, b) {

      return b.occurrences - a.occurrences;

    });


  }


};
