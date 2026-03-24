import { userRepository } from "../repositories/userRepository";

export const userService = {
    getUsers: () => userRepository.getAll(),

    createUser: (data: any) => {
        if (!data.name || !data.email) {
            throw new Error("Name & Email required");
        }
        return userRepository.create(data);
    }
};