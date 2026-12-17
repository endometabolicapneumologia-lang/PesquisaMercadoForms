/**
 * ==========================================================
 * PesquisaMercadoForms
 * ProductScore.gs
 * ----------------------------------------------------------
 * Calcula score consolidado de iniciativas de produto.
 *
 * Utiliza entidades padronizadas pelo EntityFactory.
 * ==========================================================
 */

var ProductScore = {


  /**
   * Cria um score de produto.
   */
  create: function(data) {

    return EntityFactory.create(
      "PRODUCT_SCORE",
      {

        target:
          data.target || "",

        impact:
          data.impact || 0,

        evidence:
          data.evidence || 0,

        confidence:
          data.confidence || 0,

        strategicAlignment:
          data.strategicAlignment || 0,

        effort:
          data.effort || 1,

        score:
          0,

        source:
          "PRODUCT_INTELLIGENCE"

      }
    );

  },


  /**
   * Calcula score.
   *
   * Fórmula:
   *
   * (Impacto + Evidência + Confiança + Alinhamento)
   * /
   * Esforço
   */
  calculate: function(productScore) {

    var data = productScore.data;


    if (data.effort <= 0) {

      data.score = 0;

      return productScore;

    }


    var value =
      data.impact +
      data.evidence +
      data.confidence +
      data.strategicAlignment;


    data.score =
      value / data.effort;


    productScore.updatedAt =
      new Date();


    return productScore;

  },


  /**
   * Compara scores.
   */
  rank: function(scores) {

    return scores.sort(function(a, b) {

      return b.data.score -
             a.data.score;

    });

  },


  /**
   * Retorna o melhor score.
   */
  best: function(scores) {

    if (!scores ||
        scores.length === 0) {

      return null;

    }


    this.rank(scores);


    return scores[0];

  },


  /**
   * Resume score.
   */
  summarize: function(productScore) {

    return {

      id:
        productScore.id,

      type:
        productScore.type,

      target:
        productScore.data.target,

      score:
        productScore.data.score,

      status:
        productScore.status,

      version:
        productScore.version

    };

  }


};
