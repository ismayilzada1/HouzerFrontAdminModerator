import { Flex, Spacer, Stack, Text } from "@chakra-ui/layout";
import React from "react";
import Actions from "./actions";
import Info from "./info";
import NavButton from "./nav-button";
import Search from "./search";
import { useRouter } from "next/router";
import useAuthStore from "/lib/store"; // import auth store to get role
import { getRoutesByRole } from "/lib/routes"; // import the role-based routes generator

const Navbar = () => {
  const router = useRouter();
  const { role } = useAuthStore(); // get the current role from zustand

  const routes = getRoutesByRole(role); // generate routes for the current role

  const getRoute = () => {
    return routes?.find(({ href }) => router.pathname === href)?.name || "Unknown Page";
  };

  return (
      <Flex
          layerStyle="card"
          h="4.5rem"
          roundedBottom={[, , "2xl"]}
          alignItems="center"
          p={5}
      >
        <Stack direction="row" w="full" alignItems="center" spacing={[0, , 8]}>
          <Info display={["none", , "flex"]} />
          <NavButton />

          <Spacer display={{ md: "none" }} />
          <Text
              textStyle="default"
              fontSize="xl"
              fontWeight="semibold"
              fontFamily="cursive"
              display={{ md: "none" }}
          >
            {getRoute()}
          </Text>
          <Search display={["none", , "initial"]} />
          <Spacer />
          <Actions />
        </Stack>
      </Flex>
  );
};

export default Navbar;
