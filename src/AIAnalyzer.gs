/**
 * ==========================================================
 * PesquisaMercadoForms
 * AIAnalyzer.gs
 * ----------------------------------------------------------
 * Camada inicial de análise utilizando inteligência artificial.
 * ==========================================================
 */


var AIAnalyzer = {


  /**
   * Analisa um conjunto de respostas.
   */
  analyze: function(records) {


    return {

      totalRecords:
        records.length,

      status:
        "READY_FOR_AI",

      createdAt:
        new Date()

    };


  },


  /**
   * Prepara respostas abertas.
   */
  extractTextResponses: function(records) {


    var responses = [];


    records.forEach(function(record) {


      Object.keys(record)
        .forEach(function(field) {


          if (
            typeof record[field] === "string" &&
            record[field].length > 0
          ) {

            responses.push(
              record[field]
            );

          }


        });


    });


    return responses;


  }


};
