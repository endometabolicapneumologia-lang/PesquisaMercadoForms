/**
 * ==========================================================
 * PesquisaMercadoForms
 * PatternDetector.gs
 * ----------------------------------------------------------
 * Identifica padrões em dados de pesquisa.
 *
 * Version: 2.1.0
 * ==========================================================
 */

var PatternDetector = {


  /**
   * Cria um padrão.
   */
  create: function(data) {


    return EntityFactory.create(
      "MARKET_PATTERN",
      {

        category:
          data.category || "",

        description:
          data.description || "",

        occurrences:
          data.occurrences || 0,

        frequency:
          data.frequency || 0,

        impact:
          data.impact || "MEDIUM",

        evidence:
          data.evidence || [],

        source:
          "PATTERN_DETECTION"

      }
    );

  },


  /**
   * Detecta padrões simples em respostas.
   */
  detect: function(records) {


    var patterns = [];


    if (!records ||
        records.length === 0) {

      return patterns;

    }


    var counter = {};


    records.forEach(function(record){


      var text =
        JSON.stringify(record)
        .toLowerCase();


      if (
        text.indexOf("orçamento") !== -1 ||
        text.indexOf("orcamento") !== -1
      ) {

        counter.orcamento =
          (counter.orcamento || 0) + 1;

      }


      if (
        text.indexOf("agenda") !== -1
      ) {

        counter.agenda =
          (counter.agenda || 0) + 1;

      }


      if (
        text.indexOf("financeiro") !== -1
      ) {

        counter.financeiro =
          (counter.financeiro || 0) + 1;

      }


    });


    Object.keys(counter)
      .forEach(function(key){


        patterns.push(

          PatternDetector.create({

            category:
              key.toUpperCase(),

            description:
              "Padrão identificado: " + key,

            occurrences:
              counter[key],

            frequency:
              counter[key] /
              records.length,

            impact:
              counter[key] >= 5
                ? "HIGH"
                : "MEDIUM"

          })

        );


      });


    return patterns;

  },


  /**
   * Ordena padrões por impacto.
   */
  rank: function(patterns) {


    return patterns.sort(function(a,b){


      return b.data.frequency -
             a.data.frequency;


    });

  },


  /**
   * Resume padrão.
   */
  summarize: function(pattern) {


    return {

      id:
        pattern.id,

      type:
        pattern.type,

      category:
        pattern.data.category,

      occurrences:
        pattern.data.occurrences,

      frequency:
        pattern.data.frequency,

      impact:
        pattern.data.impact,

      status:
        pattern.status

    };

  }


};
