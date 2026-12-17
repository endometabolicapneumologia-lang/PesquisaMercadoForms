/**
 * ==========================================================
 * PesquisaMercadoForms
 * InsightEngine.gs
 * ----------------------------------------------------------
 * Transforma padrões de mercado em insights estratégicos.
 *
 * Version: 2.1.0
 * ==========================================================
 */

var InsightEngine = {


  /**
   * Cria um insight.
   */
  create: function(data) {


    return EntityFactory.create(
      "PRODUCT_INSIGHT",
      {

        title:
          data.title || "",

        description:
          data.description || "",

        category:
          data.category || "",

        confidence:
          data.confidence || 0,

        impact:
          data.impact || "MEDIUM",

        opportunity:
          data.opportunity || "",

        evidence:
          data.evidence || [],

        recommendation:
          data.recommendation || "",

        source:
          "INSIGHT_ENGINE"

      }
    );

  },


  /**
   * Gera insight a partir de um padrão.
   */
  generateFromPattern: function(pattern) {


    var data =
      pattern.data;


    var recommendation =
      "";


    switch(data.category) {


      case "ORCAMENTO":

        recommendation =
          "Criar solução para automatização de orçamento.";

        break;


      case "AGENDA":

        recommendation =
          "Criar ferramenta de gestão de agenda.";

        break;


      case "FINANCEIRO":

        recommendation =
          "Avaliar módulo financeiro.";

        break;


      default:

        recommendation =
          "Investigar oportunidade identificada.";

    }


    return this.create({

      title:
        "Insight baseado em " +
        data.category,


      description:
        data.description,


      category:
        data.category,


      confidence:
        data.frequency,


      impact:
        data.impact,


      opportunity:
        "Validar solução para " +
        data.category,


      evidence:
        [
          data.occurrences
        ],


      recommendation:
        recommendation

    });


  },


  /**
   * Gera múltiplos insights.
   */
  generate: function(patterns) {


    var insights = [];


    patterns.forEach(function(pattern){


      insights.push(

        InsightEngine.generateFromPattern(
          pattern
        )

      );


    });


    return insights;

  },


  /**
   * Ordena insights por confiança.
   */
  rank: function(insights) {


    return insights.sort(function(a,b){


      return b.data.confidence -
             a.data.confidence;


    });


  },


  /**
   * Retorna melhor insight.
   */
  best: function(insights) {


    if (!insights ||
        insights.length === 0) {

      return null;

    }


    this.rank(insights);


    return insights[0];

  },


  /**
   * Resumo.
   */
  summarize: function(insight) {


    return {

      id:
        insight.id,

      type:
        insight.type,

      title:
        insight.data.title,

      category:
        insight.data.category,

      confidence:
        insight.data.confidence,

      impact:
        insight.data.impact,

      recommendation:
        insight.data.recommendation,

      status:
        insight.status

    };

  }


};
