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


}
