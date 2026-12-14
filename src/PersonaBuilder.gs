/**
 * ==========================================================
 * PesquisaMercadoForms
 * PersonaBuilder.gs
 * ----------------------------------------------------------
 * Construção de personas baseadas em dados.
 * ==========================================================
 */


var PersonaBuilder = {


  /**
   * Cria uma persona.
   */
  create: function(data) {


    return {

      id:
        Utilities.getUuid(),

      name:
        data.name || "Unknown",

      profile:
        data.profile || "",

      characteristics:
        data.characteristics || [],

      pains:
        data.pains || [],

      goals:
        data.goals || [],

      segment:
        data.segment || "",

      createdAt:
        new Date()

    };


  },


  /**
   * Adiciona característica.
   */
  addCharacteristic: function(persona, item) {


    persona.characteristics.push(
      item
    );


    return persona;


  },


  /**
   * Adiciona dor.
   */
  addPain: function(persona, pain) {


    persona.pains.push(
      pain
    );


    return persona;


  }


};
