import Int "mo:core/Int";
import List "mo:core/List";
import Time "mo:core/Time";
import Types "../types/content";
import Nat "mo:core/Nat";

module {
  public type State = {
    articles      : List.List<Types.Article>;
    faqs          : List.List<Types.Faq>;
    sliderImages  : List.List<Types.SliderImage>;
    galleryImages : List.List<Types.GalleryImage>;
    staffMembers  : List.List<Types.StaffMember>;
    counter       : { var nextId : Nat };
  };

  func nextId(state : State) : Nat {
    let id = state.counter.nextId;
    state.counter.nextId += 1;
    id;
  };

  // ── Articles ─────────────────────────────────────────────
  public func listArticles(state : State) : [Types.Article] {
    state.articles
      .sort(func(a, b) = Int.compare(b.createdAt, a.createdAt))
      .toArray();
  };

  public func getArticle(state : State, id : Nat) : ?Types.Article {
    state.articles.find(func(a) { a.id == id });
  };

  public func addArticle(state : State, input : Types.ArticleInput) : Types.Article {
    let article : Types.Article = {
      id          = nextId(state);
      title       = input.title;
      body        = input.body;
      publishDate = input.publishDate;
      createdAt   = Time.now();
    };
    state.articles.add(article);
    article;
  };

  public func updateArticle(state : State, id : Nat, input : Types.ArticleInput) : Bool {
    switch (state.articles.findIndex(func(a) { a.id == id })) {
      case null { false };
      case (?idx) {
        let existing = state.articles.at(idx);
        state.articles.put(idx, { existing with
          title       = input.title;
          body        = input.body;
          publishDate = input.publishDate;
        });
        true;
      };
    };
  };

  public func deleteArticle(state : State, id : Nat) : Bool {
    switch (state.articles.findIndex(func(a) { a.id == id })) {
      case null { false };
      case (?_) {
        let filtered = state.articles.filter(func(a) { a.id != id });
        state.articles.clear();
        state.articles.append(filtered);
        true;
      };
    };
  };

  // ── FAQs ─────────────────────────────────────────────────
  public func listFaqs(state : State) : [Types.Faq] {
    state.faqs
      .sort(func(a, b) = Int.compare(b.createdAt, a.createdAt))
      .toArray();
  };

  public func addFaq(state : State, input : Types.FaqInput) : Types.Faq {
    let faq : Types.Faq = {
      id        = nextId(state);
      question  = input.question;
      answer    = input.answer;
      createdAt = Time.now();
    };
    state.faqs.add(faq);
    faq;
  };

  public func updateFaq(state : State, id : Nat, input : Types.FaqInput) : Bool {
    switch (state.faqs.findIndex(func(f) { f.id == id })) {
      case null { false };
      case (?idx) {
        let existing = state.faqs.at(idx);
        state.faqs.put(idx, { existing with
          question = input.question;
          answer   = input.answer;
        });
        true;
      };
    };
  };

  public func deleteFaq(state : State, id : Nat) : Bool {
    switch (state.faqs.findIndex(func(f) { f.id == id })) {
      case null { false };
      case (?_) {
        let filtered = state.faqs.filter(func(f) { f.id != id });
        state.faqs.clear();
        state.faqs.append(filtered);
        true;
      };
    };
  };

  // ── Slider Images ─────────────────────────────────────────
  public func listSliderImages(state : State) : [Types.SliderImage] {
    state.sliderImages
      .sort(func(a, b) = Nat.compare(a.displayOrder, b.displayOrder))
      .toArray();
  };

  public func addSliderImage(state : State, input : Types.SliderImageInput) : Types.SliderImage {
    let img : Types.SliderImage = {
      id           = nextId(state);
      imageUrl     = input.imageUrl;
      title        = input.title;
      caption      = input.caption;
      displayOrder = input.displayOrder;
      createdAt    = Time.now();
    };
    state.sliderImages.add(img);
    img;
  };

  public func updateSliderImage(state : State, id : Nat, input : Types.SliderImageInput) : Bool {
    switch (state.sliderImages.findIndex(func(s) { s.id == id })) {
      case null { false };
      case (?idx) {
        let existing = state.sliderImages.at(idx);
        state.sliderImages.put(idx, { existing with
          imageUrl     = input.imageUrl;
          title        = input.title;
          caption      = input.caption;
          displayOrder = input.displayOrder;
        });
        true;
      };
    };
  };

  public func deleteSliderImage(state : State, id : Nat) : Bool {
    switch (state.sliderImages.findIndex(func(s) { s.id == id })) {
      case null { false };
      case (?_) {
        let filtered = state.sliderImages.filter(func(s) { s.id != id });
        state.sliderImages.clear();
        state.sliderImages.append(filtered);
        true;
      };
    };
  };

  // ── Gallery Images ────────────────────────────────────────
  public func listGalleryImages(state : State) : [Types.GalleryImage] {
    state.galleryImages
      .sort(func(a, b) = Int.compare(b.createdAt, a.createdAt))
      .toArray();
  };

  public func addGalleryImage(state : State, input : Types.GalleryImageInput) : Types.GalleryImage {
    let img : Types.GalleryImage = {
      id          = nextId(state);
      imageUrl    = input.imageUrl;
      title       = input.title;
      description = input.description;
      createdAt   = Time.now();
    };
    state.galleryImages.add(img);
    img;
  };

  public func updateGalleryImage(state : State, id : Nat, input : Types.GalleryImageInput) : Bool {
    switch (state.galleryImages.findIndex(func(g) { g.id == id })) {
      case null { false };
      case (?idx) {
        let existing = state.galleryImages.at(idx);
        state.galleryImages.put(idx, { existing with
          imageUrl    = input.imageUrl;
          title       = input.title;
          description = input.description;
        });
        true;
      };
    };
  };

  public func deleteGalleryImage(state : State, id : Nat) : Bool {
    switch (state.galleryImages.findIndex(func(g) { g.id == id })) {
      case null { false };
      case (?_) {
        let filtered = state.galleryImages.filter(func(g) { g.id != id });
        state.galleryImages.clear();
        state.galleryImages.append(filtered);
        true;
      };
    };
  };

  // ── Staff Members ─────────────────────────────────────────
  public func listStaffMembers(state : State) : [Types.StaffMember] {
    state.staffMembers
      .sort(func(a, b) = Int.compare(b.createdAt, a.createdAt))
      .toArray();
  };

  public func addStaffMember(state : State, input : Types.StaffMemberInput) : Types.StaffMember {
    let member : Types.StaffMember = {
      id        = nextId(state);
      name      = input.name;
      role      = input.role;
      title     = input.title;
      bio       = input.bio;
      photoUrl  = input.photoUrl;
      createdAt = Time.now();
    };
    state.staffMembers.add(member);
    member;
  };

  public func updateStaffMember(state : State, id : Nat, input : Types.StaffMemberInput) : Bool {
    switch (state.staffMembers.findIndex(func(m) { m.id == id })) {
      case null { false };
      case (?idx) {
        let existing = state.staffMembers.at(idx);
        state.staffMembers.put(idx, { existing with
          name     = input.name;
          role     = input.role;
          title    = input.title;
          bio      = input.bio;
          photoUrl = input.photoUrl;
        });
        true;
      };
    };
  };

  public func deleteStaffMember(state : State, id : Nat) : Bool {
    switch (state.staffMembers.findIndex(func(m) { m.id == id })) {
      case null { false };
      case (?_) {
        let filtered = state.staffMembers.filter(func(m) { m.id != id });
        state.staffMembers.clear();
        state.staffMembers.append(filtered);
        true;
      };
    };
  };
};
