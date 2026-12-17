/**
 * ==========================================================
 * PesquisaMercadoForms
 * ProductScore.gs
 * ----------------------------------------------------------
 * Product scoring com sinais de mercado.
 *
 * Version: 2.1.0
 * ==========================================================
 */

var ProductScore = {


  /**
   * Cria score de produto.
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


        marketEvidence:
          data.marketEvidence || 0,


        customerPain:
          data.customerPain || 0,


        aiConfidence:
          data.aiConfidence || 0,


        effort:
          data.effort || 1,


        score:
          0,


        source:
          "PRODUCT_INTELLIGENCE_V2"

      }
    );

  },


  /**
   * Calcula score considerando sinais de mercado.
   */
  calculate: function(productScore) {


    var data =
      productScore.data;


    if (data.effort <= 0) {


      data.score = 0;


      return productScore;

    }


    var value =

      data.impact +

      data.evidence +

      data.confidence +

      data.strategicAlignment +

      data.marketEvidence +

      data.customerPain +

      data.aiConfidence;



    data.score =
      value / data.effort;



    productScore.updatedAt =
      new Date();


    return productScore;

  },


  /**
   * Ordena produtos por score.
   */
  rank: function(scores) {


    return scores.sort(function(a,b){


      return b.data.score -
             a.data.score;


    });

  },


  /**
   * Melhor oportunidade.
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
   * Resumo.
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


      marketEvidence:
        productScore.data.marketEvidence,


      customerPain:
        productScore.data.customerPain,


      aiConfidence:
        productScore.data.aiConfidence,


      status:
        productScore.status,


      version:
        productScore.version


    };

  }


};
