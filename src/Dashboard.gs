/**
 * ==========================================================
 * PesquisaMercadoForms
 * Dashboard.gs
 * ----------------------------------------------------------
 * Camada de visualização dos indicadores.
 * ==========================================================
 */


var Dashboard = {


  /**
   * Cria estrutura inicial
   * do dashboard.
   */
  create: function(spreadsheet) {


    var sheet =
      spreadsheet.getSheetByName(
        "Dashboard"
      );


    if (!sheet) {

      sheet =
        spreadsheet.insertSheet(
          "Dashboard"
        );

    }


    sheet.clear();


    sheet.getRange(
      "A1"
    ).setValue(
      "PesquisaMercadoForms Dashboard"
    );


    sheet.getRange(
      "A3"
    ).setValue(
      "Indicador"
    );


    sheet.getRange(
      "B3"
    ).setValue(
      "Valor"
    );


    return sheet;

  },


  /**
   * Adiciona uma métrica.
   */
  addMetric: function(
    sheet,
    name,
    value
  ) {


    var row =
      sheet.getLastRow() + 1;


    sheet.getRange(
      row,
      1
    ).setValue(
      name
    );


    sheet.getRange(
      row,
      2
    ).setValue(
      value
    );


  }


};
