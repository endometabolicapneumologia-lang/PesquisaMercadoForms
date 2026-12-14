/**
 * ==========================================================
 * PesquisaMercadoForms
 * TestsMarketIntelligence.gs
 * ----------------------------------------------------------
 * Testes da Market Intelligence Foundation v1.6.0
 * ==========================================================
 */


function testarSegmentation() {


  var records = [

    {
      profissao:
        "Encanador"
    },

    {
      profissao:
        "Encanador"
    },

    {
      profissao:
        "Eletricista"
    }

  ];


  var groups =
    Segmentation.groupBy(
      records,
      "profissao"
    );


  Logger.log(groups);


}


function testarPainMining() {


  var pains = [

    "Controle financeiro",
    "Agenda",
    "Controle financeiro"

  ];


  var result =
    PainMining.count(
      pains
    );


  Logger.log(result);


}


function testarOpportunityScore() {


  var opportunity =
    OpportunityScore.create(

      "Sistema de gestão",

      {

        frequency: 5,

        impact: 5,

        willingnessToPay: 4,

        marketPotential: 5,

        implementationEase: 4

      }

    );


  Logger.log(opportunity);


}


function testarMarketTrends() {


  var trends =
    MarketTrends.analyzeFrequency({

      "Controle financeiro": 10,

      "Agenda": 5

    });


  Logger.log(trends);


}


function testarExecutiveDashboard() {


  var dashboard =
    ExecutiveDashboard.generate({

      segments:
        [
          "Encanadores autônomos"
        ],

      pains:
        [
          "Controle financeiro"
        ],

      opportunities:
        [
          "Sistema de gestão"
        ],

      trends:
        [
          "Digitalização"
        ]

    });


  Logger.log(dashboard);


}


function executarTestesMarketIntelligence() {


  testarSegmentation();

  testarPainMining();

  testarOpportunityScore();

  testarMarketTrends();

  testarExecutiveDashboard();


  Logger.log(
    "Market Intelligence Foundation funcionando"
  );


}
