/**
 * ==========================================================
 * PesquisaMercadoForms
 * FormBuilder.gs
 * ----------------------------------------------------------
 * Serviço responsável pela criação automática de Forms.
 * ==========================================================
 */


var FormBuilder = {


  /**
   * Cria um novo formulário.
   */
  create: function(title, description) {


    var form =
      FormApp.create(title);


    if (description) {

      form.setDescription(
        description
      );

    }


    AppLogger.info(
      "Formulário criado",
      {
        id: form.getId(),
        title: title
      }
    );


    return form;

  }


};
