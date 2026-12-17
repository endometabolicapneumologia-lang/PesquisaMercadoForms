/**
 * ==========================================================
 * PesquisaMercadoForms
 * TestsProductIntelligenceExpansion.gs
 * ----------------------------------------------------------
 * Testes da Product Intelligence Expansion v2.1.0
 * ==========================================================
 */

var TestsProductIntelligenceExpansion = {


  /**
   * Executa todos os testes.
   */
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


  /**
   * Testa IntelligenceEngine.
   */
  testIntelligenceEngine: function() {


    var analysis =
      IntelligenceEngine.create({

        source:
          "SURVEY",

        records:
          [
            {
              problema:
                "Dificuldade com orçamento"
            }
          ]

      });


    IntelligenceEngine.analyze(
      analysis
    );


    IntelligenceEngine.addPattern(
      analysis,
      {
        category:
          "ORCAMENTO"
      }
    );


    IntelligenceEngine.addInsight(
      analysis,
      {
        title:
          "Automação de orçamento"
      }
    );


    IntelligenceEngine.calculateConfidence(
      analysis
    );


    Logger.log(

      IntelligenceEngine.summarize(
        analysis
      )

    );

  },


  /**
   * Testa PatternDetector.
   */
  testPatternDetector: function() {


    var records = [

      {
        resposta:
          "Tenho dificuldade com orçamento manual"
      },

      {
        resposta:
          "Preciso melhorar minha agenda"
      },

      {
        resposta:
          "Meu orçamento é muito demorado"
      }

    ];


    var patterns =
      PatternDetector.detect(
        records
      );


    Logger.log(
      patterns.length
    );


    if (patterns.length > 0) {

      Logger.log(

        PatternDetector.summarize(
          patterns[0]
        )

      );

    }

  },


  /**
   * Testa InsightEngine.
   */
  testInsightEngine: function() {


    var pattern =
      PatternDetector.create({

        category:
          "ORCAMENTO",

        description:
          "Problema recorrente de orçamento",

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


  /**
   * Testa ProductScore v2.
   */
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
