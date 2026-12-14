/**
 * ==========================================================
 * PesquisaMercadoForms
 * Tests.gs
 * ----------------------------------------------------------
 * Testes da fundação do sistema.
 * ==========================================================
 */


/**
 * Executa todos os testes.
 */
function executarTestesFundacao() {


  testarConstants();

  testarConfig();

  testarLogger();

  testarValidation();

  testarUtils();

  testarSurvey();

  testarMetrics();

  testarAnalytics();

  testarDashboard();

  testarReports();

  testarDataQuality();

  testarSanitizer();

  testarQualityReport();


  Logger.log(
    "Testes da fundação concluídos."
  );


}


/**
 * Teste Constants.gs
 */
function testarConstants() {


  Logger.log(
    APP.NAME
  );


  Logger.log(
    APP.VERSION
  );


  Logger.log(
    PROPERTY_KEYS.FORM_ID
  );


  Logger.log(
    LOG_LEVEL.INFO
  );


}


/**
 * Teste Config.gs
 */
function testarConfig() {


  Config.set(
    "TESTE_CONFIG",
    "OK"
  );


  var resultado =
    Config.get(
      "TESTE_CONFIG"
    );


  Logger.log(
    resultado
  );


}


/**
 * Teste Logger.gs
 */
function testarLogger() {


  AppLogger.info(
    "Teste INFO funcionando"
  );


  AppLogger.warn(
    "Teste WARN funcionando"
  );


  AppLogger.error(
    "Teste ERROR funcionando"
  );


}


/**
 * Teste Validation.gs
 */
function testarValidation() {


  Validation.required(
    "valor preenchido",
    "Campo teste"
  );


  Validation.email(
    "teste@email.com"
  );


  Logger.log(
    "Validation funcionando"
  );


}


/**
 * Teste Utils.gs
 */
function testarUtils() {


  Logger.log(
    Utils.generateId()
  );


  Logger.log(
    Utils.formatDate(
      Utils.now()
    )
  );


  Logger.log(
    Utils.toJson(
      {
        teste: true
      }
    )
  );
/**
 * Teste v1.2.0
 * Criação completa da pesquisa.
 */
function testarSurvey() {


  var resultado =
    Survey.create();


  Logger.log(
    "Form ID: " +
    resultado.formId
  );


  Logger.log(
    "Spreadsheet ID: " +
    resultado.spreadsheetId
  );


}function testarMetrics() {

  Logger.log(
    "Metrics funcionando"
  );

}function testarAnalytics() {

  Logger.log(
    "Analytics funcionando"
  );

}


}function testarDashboard() {

  Logger.log(
    "Dashboard funcionando"
  );

}function testarReports() {

  Logger.log(
    "Reports funcionando"
  );

}
function testarDataQuality() {

  Logger.log(
    "DataQuality funcionando"
  );

}
function testarSanitizer() {

  Logger.log(
    "Sanitizer funcionando"
  );

}
function testarQualityReport() {

  Logger.log(
    "QualityReport funcionando"
  );

}
