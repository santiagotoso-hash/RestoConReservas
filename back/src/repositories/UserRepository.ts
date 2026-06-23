import { AppDataSource } from "../config/dataSource";
import User from "../entities/User";

const UserRepository = AppDataSource.getRepository(User).extend({
  async findById(id: number) {
    const user = await this.findOneBy({ id });
    return user;
  },
});

export default UserRepository;
