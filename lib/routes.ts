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
            { name: "Announcements", href: "/announcements", scheme: "telegram", icon: BsFillHouseDoorFill },
            { name: "Moderators", href: "/moderators", scheme: "telegram", icon: FaUsersCog },
            { name: "Users", href: "/users", scheme: "telegram", icon: FaUserAlt },
        ];
    }
    if (role === "moderator") {
        return [
            { name: "Announcements", href: "/announcements", scheme: "telegram", icon: BsFillHouseDoorFill },
        ];
    }
    return [];
};
