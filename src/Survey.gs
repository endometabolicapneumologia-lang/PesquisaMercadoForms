/**
 * ==========================================================
 * PesquisaMercadoForms
 * Survey.gs
 * ----------------------------------------------------------
 * Orquestra criação completa da pesquisa.
 * ==========================================================
 */


var Survey = {


  /**
   * Cria uma pesquisa completa.
   */
  create: function() {


    AppLogger.info(
      "Iniciando criação da pesquisa"
    );


    // 1. Criar formulário

    var form =
      FormBuilder.create(
        "Pesquisa de Mercado - Prestadores de Serviços",
        "Pesquisa nacional sobre gestão de empresas de serviços técnicos."
      );


    // 2. Adicionar perguntas

    Questions.addText(
      form,
      "Qual é sua principal atividade?",
      true
    );


    Questions.addText(
      form,
      "Em qual cidade e estado você trabalha?",
      true
    );


    Questions.addMultipleChoice(
      form,
      "Você trabalha como:",
      [
        "Autônomo",
        "MEI",
        "Empresa com funcionários"
      ],
      true
    );


    // 3. Criar planilha

    var spreadsheet =
      SpreadsheetManager.create(
        "Pesquisa Mercado - Respostas"
      );


    // 4. Conectar formulário

    SpreadsheetManager.connectForm(
      form,
      spreadsheet
    );


    AppLogger.info(
      "Pesquisa criada com sucesso",
      {
        formId: form.getId(),
        spreadsheetId: spreadsheet.getId()
      }
    );


    return {

      formId: form.getId(),

      spreadsheetId: spreadsheet.getId()

    };


  }


};
