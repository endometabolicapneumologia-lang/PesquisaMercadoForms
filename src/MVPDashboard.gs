/**
 * ==========================================================
 * PesquisaMercadoForms
 *
 * MVPDashboard.gs
 *
 * Version: 3.2.0
 *
 * Commercial MVP
 * MVP Dashboard
 * ==========================================================
 */

var MVPDashboard = {

  /**
   * Cria dashboard.
   */
  create: function() {

    return {

      metrics: {

        users: 0,
        workspaces: 0,
        projects: 0,
        reports: 0,
        subscriptions: 0

      }

    };

  },

  /**
   * Atualiza uma métrica.
   */
  updateMetric: function(dashboard, metric, value) {

    if (dashboard.metrics.hasOwnProperty(metric)) {
      dashboard.metrics[metric] = value;
    }

    return dashboard;

  },

  /**
   * Retorna resumo.
   */
  summarize: function(dashboard) {

    return dashboard.metrics;

  }

};
