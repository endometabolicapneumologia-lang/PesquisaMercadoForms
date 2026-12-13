/**
 * ==========================================================
 * PesquisaMercadoForms
 * Spreadsheet.gs
 * ----------------------------------------------------------
 * Integração entre Forms e Sheets.
 * ==========================================================
 */


var SpreadsheetManager = {


  /**
   * Cria uma planilha.
   */
  create: function(name) {


    var spreadsheet =
      SpreadsheetApp.create(
        name
      );


    AppLogger.info(
      "Planilha criada",
      {
        id: spreadsheet.getId(),
        name: name
      }
    );


    return spreadsheet;

  },


  /**
   * Vincula respostas do formulário
   * a uma planilha.
   */
  connectForm: function(
    form,
    spreadsheet
  ) {


    form.setDestination(
      FormApp.DestinationType.SPREADSHEET,
      spreadsheet.getId()
    );


    AppLogger.info(
      "Formulário conectado à planilha",
      {
        formId: form.getId(),
        spreadsheetId: spreadsheet.getId()
      }
    );


  }


};
