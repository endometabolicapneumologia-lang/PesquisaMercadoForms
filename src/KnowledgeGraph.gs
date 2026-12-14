/**
 * ==========================================================
 * PesquisaMercadoForms
 * KnowledgeGraph.gs
 * ----------------------------------------------------------
 * Grafo de conhecimento estratégico.
 * ==========================================================
 */


var KnowledgeGraph = {


  /**
   * Cria entidade.
   */
  createEntity: function(data) {


    return {

      id:
        Utilities.getUuid(),

      type:
        data.type || "",

      name:
        data.name || "",

      attributes:
        data.attributes || {},

      createdAt:
        new Date()

    };


  },


  /**
   * Cria relacionamento.
   */
  createRelation: function(data) {


    return {

      id:
        Utilities.getUuid(),

      from:
        data.from || "",

      relation:
        data.relation || "",

      to:
        data.to || "",

      createdAt:
        new Date()

    };


  },


  /**
   * Monta caminho de conhecimento.
   */
  buildPath: function(nodes) {


    return nodes.map(function(node) {

      return node.name;

    }).join(
      " -> "
    );


  }


};
