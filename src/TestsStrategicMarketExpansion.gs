/**
 * ==========================================================
 * PesquisaMercadoForms
 *
 * TestsStrategicMarketExpansion.gs
 *
 * Version: 2.4.0
 *
 * Strategic Market Intelligence Expansion Tests
 * ==========================================================
 */

var TestsStrategicMarketExpansion = {


  /**
   * Executa todos os testes.
   */
  runAll: function() {


    Logger.log(
      "Iniciando Strategic Market Expansion Tests"
    );


    this.testCompetitiveAnalysis();

    this.testMarketSegmentation();

    this.testIntelligenceFusion();

    this.testStrategicRecommendations();


    Logger.log(
      "Strategic Market Expansion funcionando"
    );


  },


  /**
   * CompetitiveAnalysis
   */
  testCompetitiveAnalysis: function() {


    var entity =
      CompetitiveAnalysis.create({

        market:
          "Serviços Técnicos"

      });


    CompetitiveAnalysis.analyze(
      entity
    );


    Logger.log(
      CompetitiveAnalysis.summarize(
        entity
      )
    );


  },


  /**
   * MarketSegmentation
   */
  testMarketSegmentation: function() {


    var entity =
      MarketSegmentation.create({

        records: [

          { segment: "MEI" },

          { segment: "Empresa" }

        ]

      });


    MarketSegmentation.addSegment(
      entity,
      "MEI"
    );


    MarketSegmentation.analyze(
      entity
    );


    Logger.log(
      MarketSegmentation.summarize(
        entity
      )
    );


  },


  /**
   * IntelligenceFusion
   */
  testIntelligenceFusion: function() {


    var entity =
      IntelligenceFusion.create({

        marketIntelligence: {},

        competitiveAnalysis: {},

        marketSegmentation: {},

        strategicIntelligence: {}

      });


    IntelligenceFusion.analyze(
      entity
    );


    Logger.log(
      IntelligenceFusion.summarize(
        entity
      )
    );


  },


  /**
   * StrategicRecommendations
   */
  testStrategicRecommendations: function() {


    var entity =
      StrategicRecommendations.create({

        intelligence: {}

      });


    StrategicRecommendations.addRecommendation(
      entity,

      {

        title:
          "Criar MVP"

      }

    );


    StrategicRecommendations.analyze(
      entity
    );


    Logger.log(
      StrategicRecommendations.summarize(
        entity
      )
    );


  }


};
