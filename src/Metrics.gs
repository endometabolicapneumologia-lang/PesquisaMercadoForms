/**
 * ==========================================================
 * PesquisaMercadoForms
 * Metrics.gs
 * ----------------------------------------------------------
 * Camada de métricas básicas da pesquisa.
 * ==========================================================
 */


var Metrics = {


  /**
   * Retorna total de respostas.
   */
  countResponses: function(sheet) {


    var data =
      sheet.getDataRange()
           .getValues();


    if (data.length <= 1) {

      return 0;

    }


    return data.length - 1;

  },


  /**
   * Retorna quantidade agrupada
   * por uma coluna.
   */
  groupBy: function(sheet, columnIndex) {


    var data =
      sheet.getDataRange()
           .getValues();


    var result = {};


    for (
      var i = 1;
      i < data.length;
      i++
    ) {


      var value =
        data[i][columnIndex];


      if (!result[value]) {

        result[value] = 0;

      }


      result[value]++;

    }


    return result;

  }


};
