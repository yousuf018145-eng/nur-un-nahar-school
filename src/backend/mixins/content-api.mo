import AccessControl "mo:caffeineai-authorization/access-control";
import Runtime "mo:core/Runtime";
import ContentLib "../lib/content";
import Types "../types/content";

mixin (
  accessControlState : AccessControl.AccessControlState,
  contentState : ContentLib.State,
) {
  // ── Articles (public read) ────────────────────────────────
  public query func listArticles() : async [Types.Article] {
    ContentLib.listArticles(contentState);
  };

  public query func getArticle(id : Nat) : async ?Types.Article {
    ContentLib.getArticle(contentState, id);
  };

  // ── Articles (admin write) ────────────────────────────────
  public shared ({ caller }) func addArticle(input : Types.ArticleInput) : async Types.Article {
    if (not AccessControl.isAdmin(accessControlState, caller)) {
      Runtime.trap("Unauthorized: admins only");
    };
    ContentLib.addArticle(contentState, input);
  };

  public shared ({ caller }) func updateArticle(id : Nat, input : Types.ArticleInput) : async Bool {
    if (not AccessControl.isAdmin(accessControlState, caller)) {
      Runtime.trap("Unauthorized: admins only");
    };
    ContentLib.updateArticle(contentState, id, input);
  };

  public shared ({ caller }) func deleteArticle(id : Nat) : async Bool {
    if (not AccessControl.isAdmin(accessControlState, caller)) {
      Runtime.trap("Unauthorized: admins only");
    };
    ContentLib.deleteArticle(contentState, id);
  };

  // ── FAQs (public read) ────────────────────────────────────
  public query func listFaqs() : async [Types.Faq] {
    ContentLib.listFaqs(contentState);
  };

  // ── FAQs (admin write) ────────────────────────────────────
  public shared ({ caller }) func addFaq(input : Types.FaqInput) : async Types.Faq {
    if (not AccessControl.isAdmin(accessControlState, caller)) {
      Runtime.trap("Unauthorized: admins only");
    };
    ContentLib.addFaq(contentState, input);
  };

  public shared ({ caller }) func updateFaq(id : Nat, input : Types.FaqInput) : async Bool {
    if (not AccessControl.isAdmin(accessControlState, caller)) {
      Runtime.trap("Unauthorized: admins only");
    };
    ContentLib.updateFaq(contentState, id, input);
  };

  public shared ({ caller }) func deleteFaq(id : Nat) : async Bool {
    if (not AccessControl.isAdmin(accessControlState, caller)) {
      Runtime.trap("Unauthorized: admins only");
    };
    ContentLib.deleteFaq(contentState, id);
  };

  // ── Slider Images (public read) ───────────────────────────
  public query func listSliderImages() : async [Types.SliderImage] {
    ContentLib.listSliderImages(contentState);
  };

  // ── Slider Images (admin write) ───────────────────────────
  public shared ({ caller }) func addSliderImage(input : Types.SliderImageInput) : async Types.SliderImage {
    if (not AccessControl.isAdmin(accessControlState, caller)) {
      Runtime.trap("Unauthorized: admins only");
    };
    ContentLib.addSliderImage(contentState, input);
  };

  public shared ({ caller }) func updateSliderImage(id : Nat, input : Types.SliderImageInput) : async Bool {
    if (not AccessControl.isAdmin(accessControlState, caller)) {
      Runtime.trap("Unauthorized: admins only");
    };
    ContentLib.updateSliderImage(contentState, id, input);
  };

  public shared ({ caller }) func deleteSliderImage(id : Nat) : async Bool {
    if (not AccessControl.isAdmin(accessControlState, caller)) {
      Runtime.trap("Unauthorized: admins only");
    };
    ContentLib.deleteSliderImage(contentState, id);
  };

  // ── Gallery Images (public read) ──────────────────────────
  public query func listGalleryImages() : async [Types.GalleryImage] {
    ContentLib.listGalleryImages(contentState);
  };

  // ── Gallery Images (admin write) ──────────────────────────
  public shared ({ caller }) func addGalleryImage(input : Types.GalleryImageInput) : async Types.GalleryImage {
    if (not AccessControl.isAdmin(accessControlState, caller)) {
      Runtime.trap("Unauthorized: admins only");
    };
    ContentLib.addGalleryImage(contentState, input);
  };

  public shared ({ caller }) func updateGalleryImage(id : Nat, input : Types.GalleryImageInput) : async Bool {
    if (not AccessControl.isAdmin(accessControlState, caller)) {
      Runtime.trap("Unauthorized: admins only");
    };
    ContentLib.updateGalleryImage(contentState, id, input);
  };

  public shared ({ caller }) func deleteGalleryImage(id : Nat) : async Bool {
    if (not AccessControl.isAdmin(accessControlState, caller)) {
      Runtime.trap("Unauthorized: admins only");
    };
    ContentLib.deleteGalleryImage(contentState, id);
  };

  // ── Staff Members (public read) ───────────────────────────
  public query func listStaffMembers() : async [Types.StaffMember] {
    ContentLib.listStaffMembers(contentState);
  };

  // ── Staff Members (admin write) ───────────────────────────
  public shared ({ caller }) func addStaffMember(input : Types.StaffMemberInput) : async Types.StaffMember {
    if (not AccessControl.isAdmin(accessControlState, caller)) {
      Runtime.trap("Unauthorized: admins only");
    };
    ContentLib.addStaffMember(contentState, input);
  };

  public shared ({ caller }) func updateStaffMember(id : Nat, input : Types.StaffMemberInput) : async Bool {
    if (not AccessControl.isAdmin(accessControlState, caller)) {
      Runtime.trap("Unauthorized: admins only");
    };
    ContentLib.updateStaffMember(contentState, id, input);
  };

  public shared ({ caller }) func deleteStaffMember(id : Nat) : async Bool {
    if (not AccessControl.isAdmin(accessControlState, caller)) {
      Runtime.trap("Unauthorized: admins only");
    };
    ContentLib.deleteStaffMember(contentState, id);
  };
};
