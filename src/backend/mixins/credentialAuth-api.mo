import Types "../types/credentialAuth";
import AuthLib "../lib/credentialAuth";

mixin (state : AuthLib.State) {

  // ---------- Public: Signup ----------

  public shared func signup(
    username : Text,
    email    : Text,
    phone    : Text,
    password : Text,
    role     : Types.Role,
    securityQuestion : Text,
    securityAnswer   : Text,
  ) : async Types.AuthResult {
    AuthLib.signup(state, username, email, phone, password, role, securityQuestion, securityAnswer);
  };

  // ---------- Public: Login ----------

  public shared func login(
    identifier : Text,
    password   : Text,
  ) : async Types.AuthResult {
    AuthLib.login(state, identifier, password);
  };

  // ---------- Public: Get Profile ----------

  public shared query func getProfile(
    token : Text,
  ) : async ?Types.UserProfile {
    AuthLib.getProfile(state, token);
  };

  // ---------- Public: Reset Password ----------

  public shared func resetPassword(
    identifier  : Text,
    answer      : Text,
    newPassword : Text,
  ) : async Types.Result {
    AuthLib.resetPassword(state, identifier, answer, newPassword);
  };

  // ---------- Public: Logout ----------

  public shared func logout(token : Text) : async Types.Result {
    AuthLib.logout(state, token);
  };

  // ---------- Admin: List Users ----------

  public shared func listUsers() : async [Types.UserSummary] {
    AuthLib.listAllUsers(state);
  };

  // ---------- Admin: Update User Role ----------

  public shared func updateUserRole(
    userId  : Types.UserId,
    newRole : Types.Role,
  ) : async Types.Result {
    AuthLib.updateRole(state, userId, newRole);
  };

};
