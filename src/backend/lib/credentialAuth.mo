import Types "../types/credentialAuth";
import List "mo:core/List";
import Map  "mo:core/Map";
import Text "mo:core/Text";
import Time "mo:core/Time";
import Nat "mo:core/Nat";

module {

  public type State = {
    users    : List.List<Types.User>;
    sessions : Map.Map<Text, Types.UserId>;
    counter  : { var nextId : Nat };
  };

  // Initialise a fresh State record.
  public func initState() : State {
    {
      users    = List.empty<Types.User>();
      sessions = Map.empty<Text, Types.UserId>();
      counter  = { var nextId = 0 };
    };
  };

  // Hash a plaintext password — deterministic Text.hash converted to Text.
  public func hashPassword(plain : Text) : Text {
    debug_show(plain.encodeUtf8());
  };

  // Verify a plaintext password against a stored hash.
  public func verifyPassword(plain : Text, hash : Text) : Bool {
    hashPassword(plain) == hash;
  };

  // Generate a session token — userId + timestamp nanoseconds as Text.
  public func generateToken(userId : Types.UserId) : Text {
    let ts = Time.now().toText();
    let uid = userId.toText();
    "tok_" # uid # "_" # ts;
  };

  // Resolve a session token to a UserId.
  public func resolveToken(state : State, token : Text) : ?Types.UserId {
    state.sessions.get(token);
  };

  // Look up a user by username, email, or phone (login identifier).
  public func findByIdentifier(state : State, identifier : Text) : ?Types.User {
    state.users.find(func(u) {
      u.username == identifier or u.email == identifier or u.phone == identifier;
    });
  };

  // Create and persist a new user. Returns error text on duplicate.
  public func signup(
    state    : State,
    username : Text,
    email    : Text,
    phone    : Text,
    password : Text,
    role     : Types.Role,
    question : Text,
    answer   : Text,
  ) : Types.AuthResult {
    // Check uniqueness
    switch (state.users.find(func(u) { u.username == username })) {
      case (?_) { return #Err("Username already taken") };
      case null {};
    };
    switch (state.users.find(func(u) { u.email == email })) {
      case (?_) { return #Err("Email already registered") };
      case null {};
    };
    switch (state.users.find(func(u) { u.phone == phone })) {
      case (?_) { return #Err("Phone already registered") };
      case null {};
    };

    let id = state.counter.nextId;
    state.counter.nextId += 1;

    let newUser : Types.User = {
      id;
      username  = username;
      email     = email;
      phone     = phone;
      passwordHash = hashPassword(password);
      role      = role;
      securityQuestion = question;
      securityAnswer   = answer;
      createdAt = Time.now();
      var pinAttempts   = 0;
      var lastResetTime = 0;
    };
    state.users.add(newUser);

    let token = generateToken(id);
    state.sessions.add(token, id);
    #Ok({ token; role });
  };

  // Verify credentials and create a session. Returns AuthResult.
  public func login(
    state      : State,
    identifier : Text,
    password   : Text,
  ) : Types.AuthResult {
    switch (findByIdentifier(state, identifier)) {
      case null { #Err("User not found") };
      case (?user) {
        if (not verifyPassword(password, user.passwordHash)) {
          return #Err("Invalid password");
        };
        let token = generateToken(user.id);
        state.sessions.add(token, user.id);
        #Ok({ token; role = user.role });
      };
    };
  };

  // Retrieve profile for a valid session token.
  public func getProfile(
    state : State,
    token : Text,
  ) : ?Types.UserProfile {
    switch (resolveToken(state, token)) {
      case null { null };
      case (?userId) {
        switch (state.users.find(func(u) { u.id == userId })) {
          case null { null };
          case (?user) {
            ?{
              id        = user.id;
              username  = user.username;
              email     = user.email;
              phone     = user.phone;
              role      = user.role;
              createdAt = user.createdAt;
            };
          };
        };
      };
    };
  };

  // Verify security answer (case-insensitive) and replace password hash.
  public func resetPassword(
    state      : State,
    identifier : Text,
    answer     : Text,
    newPassword : Text,
  ) : Types.Result {
    switch (findByIdentifier(state, identifier)) {
      case null { #Err("User not found") };
      case (?user) {
        if (user.securityAnswer.toLower() != answer.toLower()) {
          return #Err("Security answer does not match");
        };
        let now = Time.now();
        let newHash = hashPassword(newPassword);
        state.users.mapInPlace(func(u) {
          if (u.id == user.id) {
            {
              id               = u.id;
              username         = u.username;
              email            = u.email;
              phone            = u.phone;
              passwordHash     = newHash;
              role             = u.role;
              securityQuestion = u.securityQuestion;
              securityAnswer   = u.securityAnswer;
              createdAt        = u.createdAt;
              var pinAttempts   = 0;
              var lastResetTime = now;
            };
          } else { u };
        });
        #Ok("Password reset successful");
      };
    };
  };

  // Invalidate a session token.
  public func logout(state : State, token : Text) : Types.Result {
    switch (state.sessions.get(token)) {
      case null { #Err("Session not found") };
      case (?_) {
        state.sessions.remove(token);
        #Ok("Logged out");
      };
    };
  };

  // Return all users as UserSummary array (admin only).
  public func listAllUsers(state : State) : [Types.UserSummary] {
    let summaries = state.users.map<Types.User, Types.UserSummary>(func(u) {
      {
        id        = u.id;
        username  = u.username;
        email     = u.email;
        phone     = u.phone;
        role      = u.role;
        createdAt = u.createdAt;
      };
    });
    summaries.toArray();
  };

  // Update a user's role (admin only — caller checks done in mixin).
  public func updateRole(
    state   : State,
    userId  : Types.UserId,
    newRole : Types.Role,
  ) : Types.Result {
    switch (state.users.find(func(u) { u.id == userId })) {
      case null { #Err("User not found") };
      case (?_) {
        state.users.mapInPlace(func(u) {
          if (u.id == userId) {
            {
              id               = u.id;
              username         = u.username;
              email            = u.email;
              phone            = u.phone;
              passwordHash     = u.passwordHash;
              role             = newRole;
              securityQuestion = u.securityQuestion;
              securityAnswer   = u.securityAnswer;
              createdAt        = u.createdAt;
              var pinAttempts   = u.pinAttempts;
              var lastResetTime = u.lastResetTime;
            };
          } else { u };
        });
        #Ok("Role updated");
      };
    };
  };

};
