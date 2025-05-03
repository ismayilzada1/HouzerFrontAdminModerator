import { Avatar, AvatarBadge } from "@chakra-ui/avatar";
import Icon from "@chakra-ui/icon";
import { HStack } from "@chakra-ui/layout";
import React from "react";
import { IoIosArrowDown } from "react-icons/io";
import useAuthStore from "/lib/store";

const Profile = () => {
    const { user } = useAuthStore();

    const displayName = user?.name || "Unknown";
    const avatarSrc = user?.avatar || "";

    return (
        <HStack alignItems="center">
            <Avatar name={displayName} src={avatarSrc} size="sm">
                <AvatarBadge boxSize="1.25em" bg="green.500" />
            </Avatar>
            {/*<Icon as={IoIosArrowDown} />*/}
        </HStack>
    );
};

export default Profile;
