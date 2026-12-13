/**
 * ==========================================================
 * PesquisaMercadoForms
 * Questions.gs
 * ----------------------------------------------------------
 * Gerenciamento das perguntas do formulário.
 * ==========================================================
 */


var Questions = {


  /**
   * Adiciona pergunta de texto.
   */
  addText: function(form, title, required) {


    var item =
      form.addTextItem();


    item.setTitle(
      title
    );


    item.setRequired(
      required || false
    );


    return item;

  },


  /**
   * Adiciona pergunta de múltipla escolha.
   */
  addMultipleChoice: function(
    form,
    title,
    options,
    required
  ) {


    var item =
      form.addMultipleChoiceItem();


    item.setTitle(
      title
    );


    item.setChoiceValues(
      options
    );


    item.setRequired(
      required || false
    );


    return item;

  }


};
