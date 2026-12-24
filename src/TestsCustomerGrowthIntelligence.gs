/**
 * ==========================================================
 * PesquisaMercadoForms
 *
 * TestsCustomerGrowthIntelligence.gs
 *
 * Version: 3.5.0
 *
 * Customer Growth Intelligence Tests
 * ==========================================================
 */

var TestsCustomerGrowthIntelligence = {


  runAll: function() {


    Logger.log(
      "Iniciando Customer Growth Intelligence Tests"
    );


    var value =
      CustomerValueScore.calculate({

        customer:
          "CUSTOMER_001",

        usage:
          40,

        engagement:
          30,

        revenue:
          50

      });


    Logger.log(
      CustomerValueScore.summarize(
        value
      )
    );


    var expansion =
      ExpansionOpportunityDetector.detect({

        customer:
          value.customer,

        value:
          value.value,

        usage:
          60,

        engagement:
          40

      });


    Logger.log(
      ExpansionOpportunityDetector.summarize(
        expansion
      )
    );


    var upsell =
      UpsellOpportunityEngine.analyze({

        customer:
          value.customer,

        value:
          value.value,

        usage:
          60,

        expansion:
          expansion.opportunity

      });


    Logger.log(
      UpsellOpportunityEngine.summarize(
        upsell
      )
    );


    var crossSell =
      CrossSellRecommendationEngine.recommend({

        customer:
          value.customer,

        value:
          value.value,

        usage:
          60,

        growthSignals:
          true

      });


    Logger.log(
      CrossSellRecommendationEngine.summarize(
        crossSell
      )
    );


    var revenue =
      RevenuePredictionEngine.predict({

        customer:
          value.customer,

        currentRevenue:
          100,

        upsell:
          true,

        crossSell:
          crossSell.count

      });


    Logger.log(
      RevenuePredictionEngine.summarize(
        revenue
      )
    );


    var strategy =
      GrowthStrategyEngine.analyze({

        customer:
          value.customer,

        expansion:
          expansion.opportunity,

        upsell:
          upsell.recommendation === "UPGRADE_RECOMMENDED",

        crossSell:
          crossSell.count

      });


    Logger.log(
      GrowthStrategyEngine.summarize(
        strategy
      )
    );


    var dashboard =
      CustomerGrowthDashboard.create();


    dashboard =
      CustomerGrowthDashboard.updateMetric(
        dashboard,
        "customers",
        1
      );


    dashboard =
      CustomerGrowthDashboard.updateMetric(
        dashboard,
        "highValueCustomers",
        value.value === "HIGH_VALUE" ? 1 : 0
      );


    dashboard =
      CustomerGrowthDashboard.updateMetric(
        dashboard,
        "expansionOpportunities",
        expansion.opportunity ? 1 : 0
      );


    dashboard =
      CustomerGrowthDashboard.updateMetric(
        dashboard,
        "upsellOpportunities",
        upsell.recommendation === "UPGRADE_RECOMMENDED" ? 1 : 0
      );


    dashboard =
      CustomerGrowthDashboard.updateMetric(
        dashboard,
        "crossSellRecommendations",
        crossSell.count
      );


    dashboard =
      CustomerGrowthDashboard.updateMetric(
        dashboard,
        "revenuePotential",
        revenue.potentialRevenue
      );


    Logger.log(
      CustomerGrowthDashboard.summarize(
        dashboard
      )
    );


    Logger.log(
      "Customer Growth Intelligence funcionando"
    );


  }


};
