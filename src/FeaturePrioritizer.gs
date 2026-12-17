/**
 * ==========================================================
 * PesquisaMercadoForms
 * FeaturePrioritizer.gs
 * ----------------------------------------------------------
 * Responsável pela priorização de funcionalidades.
 *
 * Utiliza EntityFactory para padronização das entidades.
 * ==========================================================
 */

var FeaturePrioritizer = {


  /**
   * Cria uma funcionalidade.
   */
  create: function(data) {

    return EntityFactory.create(
      "FEATURE",
      {

        name: data.name || "",

        description:
          data.description || "",

        opportunity:
          data.opportunity || null,

        customerValue:
          data.customerValue || 0,

        businessValue:
          data.businessValue || 0,

        strategicAlignment:
          data.strategicAlignment || 0,

        effort:
          data.effort || 1,

        risk:
          data.risk || 0,

        priority: 0,

        source:
          "PRODUCT_INTELLIGENCE"

      }
    );

  },


  /**
   * Calcula prioridade da funcionalidade.
   *
   * Fórmula:
   *
   * (Valor Cliente +
   *  Valor Negócio +
   *  Alinhamento Estratégico)
   * /
   * Esforço
   */
  calculatePriority: function(feature) {

    var data = feature.data;


    if (data.effort <= 0) {

      data.priority = 0;

      return feature;

    }


    var value =
      data.customerValue +
      data.businessValue +
      data.strategicAlignment;


    data.priority =
      value / data.effort;


    feature.updatedAt = new Date();


    return feature;

  },


  /**
   * Ordena funcionalidades por prioridade.
   */
  rank: function(features) {

    return features.sort(function(a, b) {

      return b.data.priority -
             a.data.priority;

    });

  },


  /**
   * Retorna a melhor funcionalidade.
   */
  best: function(features) {

    if (!features ||
        features.length === 0) {

      return null;

    }


    this.rank(features);


    return features[0];

  },


  /**
   * Resume uma funcionalidade.
   */
  summarize: function(feature) {

    return {

      id:
        feature.id,

      type:
        feature.type,

      name:
        feature.data.name,

      priority:
        feature.data.priority,

      customerValue:
        feature.data.customerValue,

      businessValue:
        feature.data.businessValue,

      effort:
        feature.data.effort,

      risk:
        feature.data.risk,

      status:
        feature.status,

      version:
        feature.version

    };

  }


};
