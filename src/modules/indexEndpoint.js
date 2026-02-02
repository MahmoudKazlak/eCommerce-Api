const roles = {
  User: "User",
  Admin: "Admin",
};

export const endpoint = {
  createPost: [roles.Admin, roles.User],
  def: ["User"],
  createCategory: [roles.Admin],
  editCategory: [roles.Admin],
  createBrand: [roles.Admin],
  addProduct: [roles.Admin],
  createOrder: [roles.Admin, roles.User],
  cancelOrder: [roles.Admin, roles.User],
};
