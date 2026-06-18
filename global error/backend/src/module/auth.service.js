import { StatusCodes } from "http-status-codes";

import { NotFoundError } from "../shared/cusztomeErrorClass/notFound.error.js";
import { UserRepo } from "../repo/user.repo.js";
import logger from "../config/logger.js";
import { TokenGenerate } from "../shared/utils/tokenGenerate.js";

export class AuthService {
  constructor() {
    this.userRepo = new UserRepo();
    this.tokenGenerate = new TokenGenerate();
  }

  async createUser(data) {
    let email = data.emails[0].value;
    let photos = data.photos[0].value;

    let isPresentUser = await this.userRepo.findByEmail(email);
    let result = isPresentUser;

    if (!isPresentUser) {
      const newUser = await this.userRepo.create({
        name: data.displayName,
        email: email,
        picture: photos,
      });

      result = newUser;
    }

    const user = {
      _id: result._id,
      name: result.name,
      email: result.email,
      picture: result.picture,
      roles: result.roles,
    };

    const accessToken = this.tokenGenerate.accessTokenGenerate(user);
    const refreshToken = this.tokenGenerate.refReshTokenGenerate(user);

    return {
      accessToken,
      refreshToken,
    };
  }

  async createAccessToke(refreshToken) {
    if (!refreshToken) throw new NotFoundError("refresh token not found");

    const accessToken = this.tokenGenerate.accessTokenGenerate(refreshToken);

    return { accessToken };
  }
}
