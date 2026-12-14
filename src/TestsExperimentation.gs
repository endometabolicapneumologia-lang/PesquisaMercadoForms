/**
 * ==========================================================
 * PesquisaMercadoForms
 * TestsExperimentation.gs
 * ----------------------------------------------------------
 * Testes da camada Experimentation Foundation.
 * ==========================================================
 */


function executarTestesExperimentation() {


  Logger.log(
    "Iniciando Experimentation Tests"
  );


  var experiment =
    ExperimentManager.create({

      name:
        "Teste de preço mensal",

      hypothesis:
        "Prestadores pagariam por uma ferramenta de gestão",

      objective:
        "Validar modelo comercial",

      audience:
        "Encanadores autônomos"

    });


  Logger.log(
    experiment
  );


  ExperimentManager.start(
    experiment
  );


  Logger.log(
    experiment
  );


  var design =
    ExperimentDesign.create({

      hypothesis:
        "Plano mensal possui maior aceitação",

      objective:
        "Validar preço",

      audience:
        "Prestadores de serviços",

      variables:
        [
          "Plano A",
          "Plano B"
        ],

      metrics:
        [
          "Conversão",
          "Interesse"
        ],

      durationDays:
        14

    });


  Logger.log(
    design
  );


  var abTest =
    ABTesting.create({

      experiment:
        "Mensagem comercial",

      variantA:
        "Economize tempo",

      variantB:
        "Ganhe mais clientes",

      metric:
        "Conversão"

    });


  ABTesting.addResult(
    abTest,
    {
      variant:
        "A",
      value:
        75
    }
  );


  ABTesting.addResult(
    abTest,
    {
      variant:
        "B",
      value:
        92
    }
  );


  Logger.log(
    ABTesting.evaluate(
      abTest
    )
  );


  var pricing =
    PricingExperiment.create({

      product:
        "Plataforma de gestão",

      prices:
        [
          29,
          49,
          99
        ],

      audience:
        "Prestadores de serviços"

    });


  PricingExperiment.addResult(
    pricing,
    {
      price:
        29,
      conversion:
        10
    }
  );


  PricingExperiment.addResult(
    pricing,
    {
      price:
        49,
      conversion:
        18
    }
  );


  PricingExperiment.addResult(
    pricing,
    {
      price:
        99,
      conversion:
        8
    }
  );


  Logger.log(
    PricingExperiment.analyze(
      pricing
    )
  );


  var result =
    ResultAnalyzer.analyze({

      conversion:
        25,

      impact:
        2

    });


  Logger.log(
    result
  );


  ExperimentManager.complete(
    experiment
  );


  ExperimentManager.analyze(
    experiment
  );


  Logger.log(
    experiment
  );


  Logger.log(
    "Experimentation Foundation funcionando"
  );


}
