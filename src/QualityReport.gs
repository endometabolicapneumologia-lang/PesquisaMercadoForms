/**
 * ==========================================================
 * PesquisaMercadoForms
 * QualityReport.gs
 * ----------------------------------------------------------
 * Geração de relatórios de qualidade dos dados.
 * ==========================================================
 */


var QualityReport = {


  /**
   * Cria resumo da qualidade.
   */
  generate: function(records) {


    var total =
      records.length;


    var valid = 0;

    var invalid = 0;


    records.forEach(function(record) {


      var result =
        DataQuality.analyzeRecord(
          record
        );


      if (result.quality === "HIGH") {

        valid++;

      } else {

        invalid++;

      }


    });


    return {


      totalRecords: total,


      highQuality:
        valid,


      lowQuality:
        invalid,


      generatedAt:
        new Date()


    };


  }


};
