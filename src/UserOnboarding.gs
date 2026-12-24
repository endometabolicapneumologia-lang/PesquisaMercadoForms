/**
 * ==========================================================
 * PesquisaMercadoForms
 *
 * UserOnboarding.gs
 *
 * Version: 3.2.0
 *
 * Commercial MVP
 * User Onboarding
 * ==========================================================
 */

var UserOnboarding = {

  /**
   * Inicia o onboarding de um novo usuário.
   */
  start: function(data) {

    var user = UserAccount.create({
      name: data.name || "",
      email: data.email || ""
    });

    var workspace = WorkspaceManager.create({
      name: (data.name || "Workspace") + " Workspace",
      owner: user.id
    });

    return {
      user: user,
      workspace: workspace,
      status: "COMPLETED"
    };

  },

  /**
   * Resumo do onboarding.
   */
  summarize: function(result) {

    return {
      status: result.status,
      userId: result.user.id,
      workspaceId: result.workspace.id
    };

  }

};
