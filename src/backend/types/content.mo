import Common "common";

module {
  // Article
  public type Article = {
    id : Common.Id;
    title : Text;
    body : Text;
    publishDate : Text;
    createdAt : Common.Timestamp;
  };
  public type ArticleInput = {
    title : Text;
    body : Text;
    publishDate : Text;
  };

  // FAQ
  public type Faq = {
    id : Common.Id;
    question : Text;
    answer : Text;
    createdAt : Common.Timestamp;
  };
  public type FaqInput = {
    question : Text;
    answer : Text;
  };

  // Slider Image
  public type SliderImage = {
    id : Common.Id;
    imageUrl : Text;
    title : Text;
    caption : Text;
    displayOrder : Nat;
    createdAt : Common.Timestamp;
  };
  public type SliderImageInput = {
    imageUrl : Text;
    title : Text;
    caption : Text;
    displayOrder : Nat;
  };

  // Gallery Image
  public type GalleryImage = {
    id : Common.Id;
    imageUrl : Text;
    title : Text;
    description : Text;
    createdAt : Common.Timestamp;
  };
  public type GalleryImageInput = {
    imageUrl : Text;
    title : Text;
    description : Text;
  };

  // Staff Member
  public type StaffMember = {
    id : Common.Id;
    name : Text;
    role : Text;   // e.g. 'সভাপতি', 'পরিচালক'
    title : Text;
    bio : Text;
    photoUrl : Text;
    createdAt : Common.Timestamp;
  };
  public type StaffMemberInput = {
    name : Text;
    role : Text;
    title : Text;
    bio : Text;
    photoUrl : Text;
  };
};
