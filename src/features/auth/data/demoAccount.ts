import { UserProfile } from "../type";

export const DEMO_ACCOUNT: {
    username: string;
    password: string;
    profile: UserProfile;
} = {
    username: "hoangdev15th",
    password: "23110156",
    profile: {
        id: "1",
        userName: "HoangDev15th",
        email: "hoangdev15th@gmail.com",
        phoneNumber: "+84 123 456 789",
        avatarUrl: "./assets/images/avatar.png",
        address: "123 Ly Thai To, xa Dai Phuoc, Thanh Pho Dong Nai",
        role: "Admin"
    }
};