import { RiDashboardLine } from "react-icons/ri";
import { FaJira, FaUserAlt, FaUsersCog } from "react-icons/fa";
import { BsFillHouseDoorFill, BsFillPersonLinesFill } from "react-icons/bs";

export const getRoutesByRole = (role: string | null) => {
    if (role === "admin") {
        return [
            { name: "Dashboard", href: "/dashboard-admin", icon: RiDashboardLine },
        ];
    }
    if (role === "moderator") {
        return [
            { name: "Dashboard", href: "/dashboard-moderator", icon: RiDashboardLine },
        ];
    }
    return [];
};

export const getIntegrationsByRole = (role: string | null) => {
    if (role === "admin") {
        return [
            { name: "Announcements", scheme: "telegram", icon: BsFillHouseDoorFill }, // Better icon for announcements
            { name: "Moderators", scheme: "telegram", icon: FaUsersCog }, // Admins managing moderators
            { name: "Users", scheme: "telegram", icon: FaUserAlt }, // Admins managing users
        ];
    }
    if (role === "moderator") {
        return [
            { name: "Announcements", scheme: "telegram", icon: BsFillHouseDoorFill }, // Better icon for announcements
        ];
    }
    return [];
};
