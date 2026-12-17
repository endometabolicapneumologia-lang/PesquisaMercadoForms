/**
 * ==========================================================
 * PesquisaMercadoForms
 * TestsProductIntelligenceExpansion.gs
 * ----------------------------------------------------------
 * Testes da Product Intelligence Expansion v2.1.0
 * ==========================================================
 */

var TestsProductIntelligenceExpansion = {


  runAll: function() {

    Logger.log(
      "Iniciando Product Intelligence Expansion Tests"
    );


    this.testIntelligenceEngine();

    this.testPatternDetector();

    this.testInsightEngine();

    this.testProductScoreV2();


    Logger.log(
      "Product Intelligence Expansion funcionando"
    );

  },


  testIntelligenceEngine: function() {

    var analysis =
      IntelligenceEngine.create({

        source: "SURVEY",

        records: [
          {
            problema:
              "Dificuldade com orçamento"
          }
        ]

      });


    IntelligenceEngine.analyze(
      analysis
    );


    Logger.log(
      IntelligenceEngine.summarize(
        analysis
      )
    );

  },


  testPatternDetector: function() {

    var records = [

      {
        resposta:
          "Tenho dificuldade com orçamento manual"
      },

      {
        resposta:
          "Preciso melhorar minha agenda"
      }

    ];


    var patterns =
      PatternDetector.detect(
        records
      );


    Logger.log(patterns);

  },


  testInsightEngine: function() {


    var pattern =
      PatternDetector.create({

        category:
          "ORCAMENTO",

        description:
          "Problema recorrente",

        occurrences:
          10,

        frequency:
          0.8,

        impact:
          "HIGH"

      });


    var insight =
      InsightEngine.generateFromPattern(
        pattern
      );


    Logger.log(
      InsightEngine.summarize(
        insight
      )
    );

  },


  testProductScoreV2: function() {


    var score =
      ProductScore.create({

        target:
          "Orçamento Inteligente",

        impact:
          5,

        evidence:
          5,

        confidence:
          5,

        strategicAlignment:
          5,

        marketEvidence:
          5,

        customerPain:
          5,

        aiConfidence:
          4,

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
