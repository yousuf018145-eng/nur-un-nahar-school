
module {

  public type UserId = Nat;

  public type Role = {
    #Teacher;
    #Parent;
    #Employee;
    #Admin;
  };

  public type User = {
    id        : UserId;
    username  : Text;
    email     : Text;
    phone     : Text;
    passwordHash : Text;
    role      : Role;
    securityQuestion : Text;
    securityAnswer   : Text;
    createdAt : Int;
    var pinAttempts   : Nat;
    var lastResetTime : Int;
  };

  // Public-facing user record (no password / security fields)
  public type UserProfile = {
    id        : UserId;
    username  : Text;
    email     : Text;
    phone     : Text;
    role      : Role;
    createdAt : Int;
  };

  // Slim user record for admin listing
  public type UserSummary = {
    id        : UserId;
    username  : Text;
    email     : Text;
    phone     : Text;
    role      : Role;
    createdAt : Int;
  };

  public type AuthResult = {
    #Ok  : { token : Text; role : Role };
    #Err : Text;
  };

  public type Result = {
    #Ok  : Text;
    #Err : Text;
  };

};
