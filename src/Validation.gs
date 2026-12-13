/**
 * ==========================================================
 * PesquisaMercadoForms
 * Validation.gs
 * ----------------------------------------------------------
 * Serviço de validações reutilizáveis.
 * ==========================================================
 */


var Validation = {


  /**
   * Valida se um campo obrigatório foi preenchido.
   */
  required: function(value, fieldName) {


    if (
      value === null ||
      value === undefined ||
      value === ""
    ) {

      throw new Error(
        (fieldName || "Campo") +
        " é obrigatório."
      );

    }


    return true;

  },


  /**
   * Valida formato de e-mail.
   */
  email: function(value) {


    this.required(
      value,
      "Email"
    );


    var regex =
      /^[^\s@]+@[^\s@]+\.[^\s@]+$/;


    if (!regex.test(value)) {

      throw new Error(
        "Email inválido."
      );

    }


    return true;

  }


};
