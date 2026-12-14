/**
 * ==========================================================
 * PesquisaMercadoForms
 * TestsAI.gs
 * ----------------------------------------------------------
 * Testes da camada AI Analysis Foundation v1.5.0
 * ==========================================================
 */


function testarAIAnalyzer() {


  var records = [

    {
      profissao: "Encanador",
      problema: "Dificuldade em controlar clientes"
    },

    {
      profissao: "Eletricista",
      problema: "Falta organização financeira"
    }

  ];


  var result =
    AIAnalyzer.analyze(records);


  Logger.log(result);


}


function testarPromptEngine() {


  var prompt =
    PromptEngine.painAnalysis(
      "Pesquisa de profissionais técnicos"
    );


  Logger.log(prompt);


}


function testarInsights() {


  var insight =
    Insights.create({

      category:
        "GESTAO",

      title:
        "Controle financeiro",

      description:
        "Profissionais relatam dificuldade em organizar receitas",

      priority:
        "HIGH"

    });


  Logger.log(insight);


}


function testarAIReports() {


  var report =
    AIReports.generate([

      {

        title:
          "Problema financeiro",

        priority:
          "HIGH"

      }

    ]);


  Logger.log(report);


}


function executarTestesAI() {


  testarAIAnalyzer();

  testarPromptEngine();

  testarInsights();

  testarAIReports();


  Logger.log(
    "AI Analysis Foundation funcionando"
  );


}
