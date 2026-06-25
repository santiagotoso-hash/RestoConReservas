import { AppDataSource } from "../config/dataSource";
import User from "../entities/User";

const UserRepository = AppDataSource.getRepository(User).extend({
  async findById(id: number) {
    console.log("🔥 UserRepository.findById called with id:", id);
    const user = await this.findOne({
      where: { id },
      relations: {
        reservations: true,
      },
    });
    console.log("🔥 User found with reservations:", user);
    return user;
  },
});

export default UserRepository;
