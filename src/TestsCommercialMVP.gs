/**
 * ==========================================================
 * PesquisaMercadoForms
 *
 * TestsCommercialMVP.gs
 *
 * Version: 3.2.0
 *
 * Commercial MVP Tests
 * ==========================================================
 */

var TestsCommercialMVP = {

  runAll: function() {

    Logger.log("Iniciando Commercial MVP Tests");

    var onboarding = UserOnboarding.start({
      name: "Demo Customer",
      email: "customer@test.com"
    });

    Logger.log(UserOnboarding.summarize(onboarding));

    var profile = CustomerProfile.create({
      user: onboarding.user.id,
      segment: "Prestadores de Serviços"
    });

    profile = CustomerProfile.addGoal(
      profile,
      "Organizar operações"
    );

    profile = CustomerProfile.updateStage(
      profile,
      "ACTIVE"
    );

    Logger.log(CustomerProfile.summarize(profile));

    var plan = PricingEngine.getPlan("PRO");
    Logger.log(plan);

    var usage = UsageLimiter.create("PRO");
    UsageLimiter.registerUse(usage, "analyses");

    Logger.log(UsageLimiter.summarize(usage));

    var subscription = SubscriptionManager.create({
      user: onboarding.user.id,
      plan: "PRO"
    });

    var portal = CustomerPortal.create({
      user: onboarding.user,
      workspace: onboarding.workspace,
      subscription: subscription,
      usage: usage
    });

    Logger.log(CustomerPortal.summarize(portal));

    var dashboard = MVPDashboard.create();

    dashboard = MVPDashboard.updateMetric(
      dashboard,
      "users",
      1
    );

    dashboard = MVPDashboard.updateMetric(
      dashboard,
      "subscriptions",
      1
    );

    Logger.log(MVPDashboard.summarize(dashboard));

    Logger.log("Commercial MVP funcionando");

  }

};
