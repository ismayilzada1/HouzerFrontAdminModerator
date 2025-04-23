import { Flex, Stack, StackProps, Text } from "@chakra-ui/layout";
import Logo from "components/logo";
import React from "react";
import useAuthStore from "/lib/store";

const Info = (props: StackProps) => {
    const { user } = useAuthStore();

    const name = user?.name || "No info found";
    const email = user?.email || "Server error or not signed in";

    return (
        <Stack direction="row" alignItems="center" {...props}>
            <Logo />
            <Flex direction="column" lineHeight="5">
                <Text fontSize="lg" fontWeight="semibold" textStyle="default">
                    {name}
                </Text>
                <Text fontSize="sm">{email}</Text>
            </Flex>
        </Stack>
    );
};

export default Info;
