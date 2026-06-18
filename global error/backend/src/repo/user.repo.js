import UserModel from "../model/user.model.js";

export class UserRepo {
  create(payload) {
    return UserModel.create(payload);
  }

  findByEmail(email) {
    return UserModel.findOne({ email });
  }

  findById(id) {
    return UserModel.findById(id);
  }
}

export default new UserRepo();
