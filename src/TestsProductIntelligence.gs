/**
 * ==========================================================
 * PesquisaMercadoForms
 * TestsProductIntelligence.gs
 * ----------------------------------------------------------
 * Testes da Product Intelligence Foundation v2.0.0
 * ==========================================================
 */

var TestsProductIntelligence = {


  /**
   * Executa todos os testes.
   */
  runAll: function() {

    Logger.log(
      "Iniciando Product Intelligence Tests"
    );


    this.testEntityFactory();

    this.testProductStrategy();

    this.testOpportunityEngine();

    this.testFeaturePrioritizer();

    this.testRoadmapEngine();

    this.testProductScore();


    Logger.log(
      "Product Intelligence Foundation funcionando"
    );

  },


  /**
   * Testa EntityFactory.
   */
  testEntityFactory: function() {

    var entity =
      EntityFactory.create(
        "TEST_ENTITY",
        {
          name: "Teste"
        }
      );


    Logger.log(entity.type);

    Logger.log(entity.status);

  },


  /**
   * Testa ProductStrategy.
   */
  testProductStrategy: function() {

    var strategy =
      ProductStrategy.create({

        name:
          "Growth 2027",

        objective:
          "Aumentar aquisição"

      });


    ProductStrategy.addOpportunity(
      strategy,
      {
        title:
          "Agenda inteligente"
      }
    );


    Logger.log(
      ProductStrategy.summarize(strategy)
    );

  },


  /**
   * Testa OpportunityEngine.
   */
  testOpportunityEngine: function() {

    var opportunity =
      OpportunityEngine.create({

        title:
          "Automação orçamento",

        impact:
          5,

        confidence:
          5,

        effort:
          2

      });


    OpportunityEngine.calculatePriority(
      opportunity
    );


    Logger.log(
      OpportunityEngine.summarize(
        opportunity
      )
    );

  },


  /**
   * Testa FeaturePrioritizer.
   */
  testFeaturePrioritizer: function() {

    var feature =
      FeaturePrioritizer.create({

        name:
          "Agenda automática",

        customerValue:
          5,

        businessValue:
          5,

        strategicAlignment:
          4,

        effort:
          2

      });


    FeaturePrioritizer.calculatePriority(
      feature
    );


    Logger.log(
      FeaturePrioritizer.summarize(
        feature
      )
    );

  },


  /**
   * Testa RoadmapEngine.
   */
  testRoadmapEngine: function() {

    var feature =
      FeaturePrioritizer.create({

        name:
          "Dashboard",

        customerValue:
          5,

        businessValue:
          5,

        strategicAlignment:
          5,

        effort:
          1

      });


    FeaturePrioritizer.calculatePriority(
      feature
    );


    var roadmap =
      RoadmapEngine.generate([
        feature
      ]);


    Logger.log(
      RoadmapEngine.summarize(
        roadmap
      )
    );

  },


  /**
   * Testa ProductScore.
   */
  testProductScore: function() {

    var score =
      ProductScore.create({

        target:
          "Agenda",

        impact:
          5,

        evidence:
          4,

        confidence:
          5,

        strategicAlignment:
          5,

        effort:
          2

      });


    ProductScore.calculate(
      score
    );


    Logger.log(
      ProductScore.summarize(
        score
      )
    );

  }


};
