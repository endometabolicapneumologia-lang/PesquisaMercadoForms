/**
 * ==========================================================
 * PesquisaMercadoForms
 *
 * IntelligenceDashboard.gs
 *
 * Version: 2.2.0
 *
 * Market Intelligence Dashboard
 * ==========================================================
 */

var IntelligenceDashboard = {

  /**
   * Build dashboard summary
   */
  build: function(data) {

    data = data || {};

    return {

      generatedAt: new Date(),

      totalSignals:
        (data.signals || []).length,

      totalTrends:
        (data.trends || []).length,

      totalOpportunities:
        (data.opportunities || []).length,

      totalRecommendations:
        (data.recommendations || []).length,

      topOpportunity:
        this.getTopOpportunity(
          data.opportunities || []
        ),

      topRecommendation:
        this.getTopRecommendation(
          data.recommendations || []
        )

    };

  },

  /**
   * Return highest ranked opportunity
   */
  getTopOpportunity: function(opportunities) {

    if (!opportunities.length) {
      return null;
    }

    return opportunities
      .slice()
      .sort(function(a, b) {
        return b.score - a.score;
      })[0];

  },

  /**
   * Return highest confidence recommendation
   */
  getTopRecommendation: function(recommendations) {

    if (!recommendations.length) {
      return null;
    }

    return recommendations
      .slice()
      .sort(function(a, b) {
        return b.confidence - a.confidence;
      })[0];

  },

  /**
   * Dashboard summary
   */
  summarize: function(dashboard) {

    return {

      signals:
        dashboard.totalSignals,

      trends:
        dashboard.totalTrends,

      opportunities:
        dashboard.totalOpportunities,

      recommendations:
        dashboard.totalRecommendations,

      topOpportunity:
        dashboard.topOpportunity
          ? dashboard.topOpportunity.title
          : null,

      topRecommendation:
        dashboard.topRecommendation
          ? dashboard.topRecommendation.action
          : null

    };

  }

};
