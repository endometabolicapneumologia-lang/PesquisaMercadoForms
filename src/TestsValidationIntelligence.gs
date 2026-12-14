/**
 * ==========================================================
 * PesquisaMercadoForms
 * TestsValidationIntelligence.gs
 * ----------------------------------------------------------
 * Testes da camada Validation Intelligence.
 * ==========================================================
 */


function executarTestesValidationIntelligence() {


  Logger.log(
    "Iniciando Validation Intelligence Tests"
  );


  var hypothesis =
    HypothesisManager.create({

      problem:
        "Dificuldade em controlar clientes e financeiro",

      audience:
        "Prestadores de serviços autônomos",

      solution:
        "Plataforma simples de gestão",

      segment:
        "Serviços técnicos"

    });


  Logger.log(
    hypothesis
  );


  HypothesisManager.addEvidence(
    hypothesis,
    "20 profissionais relataram o problema"
  );


  Logger.log(
    hypothesis
  );


  var validationScore =
    ValidationEngine.calculateScore({

      evidenceCount:
        25,

      consistency:
        1.5,

      interestLevel:
        1

    });


  Logger.log(
    {
      validationScore:
        validationScore,

      status:
        ValidationEngine.classify(
          validationScore
        )
    }
  );


  var persona =
    PersonaBuilder.create({

      name:
        "Prestador Autônomo",

      segment:
        "Serviços Técnicos",

      characteristics:
        [
          "trabalha sozinho",
          "usa WhatsApp"
        ],

      pains:
        [
          "controle financeiro"
        ]

    });


  Logger.log(
    persona
  );


  var paymentScore =
    WillingnessToPay.calculate({

      interestedUsers:
        80,

      averagePrice:
        150,

      urgency:
        1

    });


  Logger.log(
    {
      willingnessToPay:
        paymentScore,

      classification:
        WillingnessToPay.classify(
          paymentScore
        )
    }
  );


  var marketFit =
    MarketFitScore.report({

      problem:
        5,

      segment:
        4,

      willingnessToPay:
        5,

      urgency:
        4,

      marketPotential:
        5

    });


  Logger.log(
    marketFit
  );


  Logger.log(
    "Validation Intelligence Foundation funcionando"
  );


}
