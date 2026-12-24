/**
 * ==========================================================
 * PesquisaMercadoForms
 *
 * CustomerPortal.gs
 *
 * Version: 3.2.0
 *
 * Commercial MVP
 * Customer Portal
 * ==========================================================
 */

var CustomerPortal = {

  /**
   * Cria visão do portal do cliente.
   */
  create: function(data) {

    return {

      user: data.user || null,

      workspace: data.workspace || null,

      subscription: data.subscription || null,

      usage: data.usage || null

    };

  },

  /**
   * Obtém resumo do portal.
   */
  summarize: function(portal) {

    return {

      userId:
        portal.user ? portal.user.id : null,

      workspaceId:
        portal.workspace ? portal.workspace.id : null,

      plan:
        portal.subscription ?
          portal.subscription.data.plan :
          null,

      usage:
        portal.usage ?
          portal.usage.usage :
          {}

    };

  }

};
