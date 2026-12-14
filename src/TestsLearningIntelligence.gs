/**
 * ==========================================================
 * PesquisaMercadoForms
 * TestsLearningIntelligence.gs
 * ----------------------------------------------------------
 * Testes da Learning Intelligence Foundation.
 * ==========================================================
 */


function executarTestesLearningIntelligence() {


  Logger.log(
    "Iniciando Learning Intelligence Tests"
  );


  var learning =
    LearningRepository.create({

      context:
        "Teste de preço da plataforma",

      hypothesis:
        "Prestadores aceitam plano intermediário",

      experiment:
        "PricingExperiment",

      result:
        "Plano R$49 teve maior conversão",

      insight:
        "Preço intermediário possui maior aceitação",

      decision:
        "Criar plano inicial de R$49"

    });


  LearningRepository.addEvidence(
    learning,
    "Pricing Experiment v1.8.0"
  );


  Logger.log(
    LearningRepository.summarize(
      learning
    )
  );


  var insight =
    InsightManager.create({

      title:
        "Plano intermediário validado",

      category:
        "COMMERCIAL",

      source:
        "PricingExperiment",

      description:
        "Plano R$49 apresentou maior interesse",

      impact:
        5,

      confidence:
        4

    });


  InsightManager.addEvidence(
    insight,
    learning.id
  );


  Logger.log(
    InsightManager.classifyImpact(
      insight
    )
  );


  var decision =
    DecisionEngine.create({

      context:
        "Escolha de plano inicial",

      insight:
        insight.title,

      options:
        [
          {
            name:
              "Plano R$29",
            score:
              3
          },
          {
            name:
              "Plano R$49",
            score:
              5
          },
          {
            name:
              "Plano R$99",
            score:
              2
          }
        ]

    });


  DecisionEngine.evaluate(
    decision
  );


  Logger.log(
    DecisionEngine.recommend(
      decision
    )
  );


  var graph =
    KnowledgeGraph.buildPath(
      [
        {
          name:
            "Problema"
        },
        {
          name:
            "Experimento"
        },
        {
          name:
            "Insight"
        },
        {
          name:
            "Decisão"
        }
      ]
    );


  Logger.log(
    graph
  );


  var engine =
    RecommendationEngine.create({

      context:
        "Próximos experimentos",

      knowledge:
        [
          insight
        ]

    });


  RecommendationEngine.add(
    engine,
    {
      action:
        "Testar plano anual",

      score:
        4
    }
  );


  RecommendationEngine.add(
    engine,
    {
      action:
        "Criar integração",

      score:
        5
    }
  );


  Logger.log(
    RecommendationEngine.bestAction(
      engine
    )
  );


  Logger.log(
    "Learning Intelligence Foundation funcionando"
  );


}
